import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

/** One numbered clause: [number, text]. A clause without a number is an unnumbered paragraph. */
export type Clause = [string, ReactNode] | ReactNode;

export type LegalSection = { id: string; title: string; clauses: Clause[] };

function isNumbered(c: Clause): c is [string, ReactNode] {
  return Array.isArray(c) && c.length === 2 && typeof c[0] === 'string';
}

/** Long-form legal document in the hackathon paper style, with a table of contents. */
export function LegalDoc({ version, summary, sections }: { version: string; summary: ReactNode; sections: LegalSection[] }) {
  return (
    <section className="hk-paper px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="Contents" className="lg:sticky lg:top-40 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal-700">Contents</p>
          <ol className="mt-4 space-y-2 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-slate-600 hover:text-teal-800 hover:underline">{s.title}</a>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-slate-500">{version}</p>
        </nav>
        <article className="min-w-0">
          <div className="rounded-3xl border-2 border-slate-900 bg-white p-6 text-slate-700 shadow-[8px_8px_0_#14b8a6] sm:p-8">{summary}</div>
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-40 pt-12" aria-labelledby={`${s.id}-t`}>
              <h2 id={`${s.id}-t`} className="font-display text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl">{s.title}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700">
                {s.clauses.map((c, i) =>
                  isNumbered(c) ? (
                    <p key={i} className="grid grid-cols-[3.25rem_1fr] gap-2">
                      <span className="font-mono text-sm font-bold text-teal-800">{c[0]}</span>
                      <span>{c[1]}</span>
                    </p>
                  ) : (
                    <div key={i}>{c}</div>
                  ),
                )}
              </div>
            </section>
          ))}
          <p className="mt-16 border-t-2 border-dashed border-slate-200 pt-6 text-sm text-slate-500">
            Questions? Email <a href="mailto:nahid@fundexglobal.vc" className="font-semibold text-teal-800 underline">nahid@fundexglobal.vc</a>.{' '}
            <Link to="/hackathon" className="font-semibold text-teal-800 underline">Back to Beyond the Prompt</Link>
          </p>
        </article>
      </div>
    </section>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="ml-[3.75rem] list-disc space-y-1.5 pl-5 marker:text-teal-600">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}
