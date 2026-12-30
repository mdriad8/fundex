import {
  GOOGLE_FORM,
  forms,
  makeReference,
  toGoogleFormData,
  validate,
  type FormKind,
} from '../../src/pages/hackathon/applications.js';
import { getClientIp, readBody, type Deps } from './handler.js';
import { checkRate, hashKey, memoryStore, storeFromEnv, type RateRule, type RateStore } from './rateLimit.js';
import { MIN_FILL_MS, checkSpam } from './spam.js';

/**
 * Hackathon forms (registration and applications). The browser posts here instead of straight to Google.
 * Entries that look automated are still saved, marked "-CHECK" in the reference column, so a real person
 * is never lost. Only clear floods and bad input are refused.
 */

/** Above these, an entry is saved but marked for checking (a class on one campus network may share an address). */
export const FLAG_RULES: RateRule[] = [
  { name: 'apply-flag-burst', limit: 5, windowSec: 10 * 60 },
  { name: 'apply-flag-day', limit: 15, windowSec: 24 * 60 * 60 },
];
/** Above these, the entry is refused with a polite message. */
export const BLOCK_RULES: RateRule[] = [
  { name: 'apply-block-burst', limit: 20, windowSec: 10 * 60 },
  { name: 'apply-block-day', limit: 60, windowSec: 24 * 60 * 60 },
];
export const REPEAT_EMAIL_RULE: RateRule = { name: 'apply-email-hour', limit: 3, windowSec: 60 * 60 };

const HELP = 'email nahid@fundexglobal.vc';

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/**
 * Bulk-made mailboxes seen on 29-30 December 2026: two capitalised names run together, then digits, at a free
 * Microsoft mail domain, with a typed name that has nothing to do with the address.
 */
export function looksBulkMade(email: string, fullName: string): boolean {
  const m = /^([^@]+)@(outlook|hotmail|live)\.com$/i.exec(email.trim());
  if (!m) return false;
  const local = m[1]!;
  if (!/^[A-Z][a-z]+[A-Z][A-Za-z0-9]*\d[A-Za-z0-9]*$/.test(local)) return false;
  const address = fold(local);
  const words = fold(fullName).split(/[^a-z]+/).filter((w) => w.length >= 3);
  return !words.some((w) => address.includes(w));
}

type Reply = { status: number; body: Record<string, unknown>; retryAfterSec?: number };
const refuse = (status: number, code: string, message: string, extra: Record<string, unknown> = {}): Reply => ({
  status,
  body: { ok: false, code, message, ...extra },
});

export async function processApply(request: Request, deps: Deps): Promise<Reply> {
  const log = deps.log ?? (() => {});
  const doFetch = deps.fetchImpl ?? fetch;
  const raw = await readBody(request);
  if (typeof raw === 'string') return refuse(400, 'bad-request', `Something went wrong reading your form. Please try again, or ${HELP}.`);

  const kind = String(raw.kind ?? '');
  if (!Object.hasOwn(forms, kind)) return refuse(400, 'bad-request', `Something went wrong reading your form. Please try again, or ${HELP}.`);
  const def = forms[kind as FormKind];
  const values = (raw.values && typeof raw.values === 'object' && !Array.isArray(raw.values) ? raw.values : {}) as Record<string, unknown>;

  if (checkSpam({ website: raw.website }, '').spam) {
    log('apply.spam', { reason: 'honeypot' });
    return refuse(400, 'rejected', `We could not accept this form. If you are a person, please ${HELP}.`);
  }
  // Time spent on the form, not a clock time, so a phone with the wrong clock is never refused.
  const timed = typeof raw.filledInMs === 'number' && Number.isFinite(raw.filledInMs) && raw.filledInMs >= 0;
  if (timed && (raw.filledInMs as number) < MIN_FILL_MS) {
    return refuse(400, 'too-fast', 'That was very quick. Please wait a few seconds and press the button again.');
  }

  const errors = validate(def, values);
  if (Object.keys(errors).length) return refuse(422, 'invalid', 'Please check the highlighted fields and try again.', { errors });

  const ip = getClientIp(request, deps.clientAddress);
  const salt = deps.env.RATE_LIMIT_SALT ?? 'fundex';
  const store = deps.store ?? storeFromEnv(deps.env);
  const rate = async (id: string, rules: RateRule[]) => {
    const key = await hashKey(id, salt);
    const run = (s: RateStore) => checkRate(s, key, rules);
    try {
      return await run(store);
    } catch (e) {
      log('apply.rate_store_error', { error: String(e).slice(0, 200) });
      return run(memoryStore());
    }
  };

  const reasons: string[] = [];
  if (!timed) reasons.push('not sent from our page');
  const email = String(values.email).trim();
  const tooMany = (sec: number): Reply => ({
    ...refuse(429, 'rate-limited', `Too many forms have come from this connection. Please try again later, or ${HELP}.`),
    retryAfterSec: sec,
  });
  if (ip) {
    const block = await rate(ip, BLOCK_RULES);
    if (!block.allowed) {
      log('apply.rate_limited', { rule: block.rule });
      return tooMany(block.retryAfterSec);
    }
    if (!(await rate(ip, FLAG_RULES)).allowed) reasons.push('many forms from one connection');
  }
  const repeat = await rate(email.toLowerCase(), [REPEAT_EMAIL_RULE]);
  if (!repeat.allowed) return tooMany(repeat.retryAfterSec);
  if (looksBulkMade(email, String(values.fullName))) reasons.push('address looks bulk-made and does not match the name');

  const reference = makeReference(def.kind);
  const data = toGoogleFormData(def, values, reasons.length ? `${reference}-CHECK` : reference);
  const answers = GOOGLE_FORM.entries.answers;
  data.set(answers, [`Website check: ${reasons.length ? reasons.join('; ') : 'passed'}`, data.get(answers)].join('\n'));

  try {
    const res = await doFetch(GOOGLE_FORM.action, { method: 'POST', body: data, signal: AbortSignal.timeout(8_000) });
    if (!res.ok) throw new Error(`status ${res.status}`);
  } catch (e) {
    log('apply.save_failed', { error: String(e).slice(0, 200) });
    return refuse(502, 'not-saved', `We couldn’t confirm that your form was saved. Please ${HELP} before sending it again.`);
  }
  log('apply.saved', { kind, flagged: reasons.length > 0 });
  return { status: 200, body: { ok: true, reference } };
}

export async function handleApply(request: Request, deps: Deps): Promise<Response> {
  const r = await processApply(request, deps);
  const headers: Record<string, string> = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
  if (r.retryAfterSec) headers['Retry-After'] = String(r.retryAfterSec);
  return new Response(JSON.stringify(r.body), { status: r.status, headers });
}
