/** POST /api/apply (Vercel Function): checks a hackathon form, then saves it to the private Google Form. */
import { handleApply } from './_lib/apply.js';
import { sameOrigin } from './_lib/origin.js';

const json = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };

export async function POST(request: Request): Promise<Response> {
  if (!sameOrigin(request)) return new Response(JSON.stringify({ ok: false, code: 'forbidden' }), { status: 403, headers: json });
  return handleApply(request, {
    env: process.env as Record<string, string | undefined>,
    clientAddress: request.headers.get('x-real-ip') ?? undefined,
    log: (event, detail) => console.info(JSON.stringify({ event, ...detail })),
  });
}

export function GET(): Response {
  return new Response(JSON.stringify({ ok: false, code: 'method-not-allowed' }), { status: 405, headers: { ...json, Allow: 'POST' } });
}
