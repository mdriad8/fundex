import { describe, expect, it } from 'vitest';
import { looksBulkMade, processApply } from '../api/_lib/apply';
import { MemoryStore } from '../api/_lib/rateLimit';
import { GOOGLE_FORM } from '../src/pages/hackathon/applications';

const NOW = 1_800_000_000_000;
const values = {
  fullName: 'Ada Example', email: 'ada@example.edu', country: 'Australia', city: 'Melbourne', livesInAustralia: 'Yes',
  background: ['Student'], experience: '0–3 months', teamStatus: 'Please match me with a team', heardFrom: 'Other', adult: true, acceptRules: true,
};

function setup(status = 200) {
  const saved: URLSearchParams[] = [];
  const store = new MemoryStore(() => NOW);
  const fetchImpl = (async (url: string, init: RequestInit) => {
    expect(url).toBe(GOOGLE_FORM.action);
    saved.push(init.body as URLSearchParams);
    return new Response('', { status });
  }) as unknown as typeof fetch;
  const send = (over: Record<string, unknown> = {}, v: Record<string, unknown> = {}, ip = '203.0.113.5') =>
    processApply(
      new Request('https://example.test/api/apply', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ kind: 'registration', values: { ...values, ...v }, website: '', filledInMs: 60_000, ...over }),
      }),
      { env: {}, store, clientAddress: ip, fetchImpl, now: () => NOW },
    );
  const col = (i: number, k: keyof typeof GOOGLE_FORM.entries) => saved[i]!.get(GOOGLE_FORM.entries[k])!;
  return { saved, send, col };
}

describe('hackathon form endpoint', () => {
  it('saves a normal person and returns the saved reference', async () => {
    const t = setup();
    const r = await t.send();
    expect(r.status).toBe(200);
    expect(t.col(0, 'reference')).toBe(r.body.reference);
    expect(t.col(0, 'reference')).toMatch(/^BTP-REG-[A-Z2-9]{6}$/);
    expect(t.col(0, 'answers')).toContain('Website check: passed');
  });

  it('saves but marks a bulk-made address, without telling the sender', async () => {
    const t = setup();
    const r = await t.send({}, { email: 'MadeupSurname4821@outlook.com', fullName: 'test person' });
    expect(r.body).toEqual({ ok: true, reference: expect.stringMatching(/^BTP-REG-[A-Z2-9]{6}$/) });
    expect(t.col(0, 'reference')).toBe(`${r.body.reference}-CHECK`);
  });

  it('marks many forms from one connection, then refuses a flood', async () => {
    const t = setup();
    const out = [];
    for (let i = 0; i < 25; i++) out.push(await t.send({}, { email: `p${i}@example.edu` }));
    expect(t.saved).toHaveLength(20);
    expect([...Array(20).keys()].filter((i) => t.col(i, 'reference').endsWith('-CHECK'))).toHaveLength(15);
    expect(out[20]!.status).toBe(429);
    expect((await t.send({}, { email: 'other@example.edu' }, '203.0.113.99')).status).toBe(200);
  });

  it('refuses the hidden field, instant forms, bad input and unknown kinds without saving', async () => {
    const t = setup();
    expect((await t.send({ website: 'x' })).status).toBe(400);
    expect((await t.send({ filledInMs: 500 })).status).toBe(400);
    expect((await t.send({}, { acceptRules: false })).status).toBe(422);
    expect((await t.send({ kind: 'constructor' })).status).toBe(400);
    expect(t.saved).toHaveLength(0);
  });

  it('accepts a tab left open for two days', async () => {
    expect((await setup().send({ filledInMs: 2 * 86_400_000 })).status).toBe(200);
  });

  it('marks an entry that did not come from our page', async () => {
    const t = setup();
    await t.send({ filledInMs: undefined });
    expect(t.col(0, 'reference')).toMatch(/-CHECK$/);
  });

  it('never says saved when Google did not save it', async () => {
    const r = await setup(400).send();
    expect(r.status).toBe(502);
    expect(r.body.ok).toBe(false);
  });
});

describe('looksBulkMade', () => {
  it.each([
    ['ada.lovelace@outlook.com', 'Ada Lovelace'],
    ['AdaLovelace1990@outlook.com', 'Ada Lovelace'],
    ['ZoeBrown12@hotmail.com', 'Zoë Brown'],
    ['MadeupSurname4821@gmail.com', 'test person'],
  ])('leaves %s alone', (email, name) => expect(looksBulkMade(email, name)).toBe(false));
});
