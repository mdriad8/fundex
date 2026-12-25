import type { ReactNode } from 'react';
import Seo from '../../seo/Seo';
import { Link, NavLink } from 'react-router-dom';
import { Stars } from '../../components/hackathon/Sky';

/** While true, hackathon pages are noindex (see src/pages/Hackathon.tsx). */
export const PREVIEW = false;

const links = [
  { to: '/hackathon', label: 'Overview', end: true },
  { to: '/hackathon/speakers', label: 'Speakers' },
  { to: '/hackathon#schedule', label: 'Schedule' },
  { to: '/hackathon/partners', label: 'Partners' },
  { to: '/hackathon/team', label: 'Team' },
  { to: '/hackathon/contribute', label: 'Get involved' },
  { to: '/hackathon/rules', label: 'Rules' },
];

/** Sticky event bar shared by every Beyond the Prompt page (dates + section links). */
export function EventBar({ landing = false }: { landing?: boolean }) {
  return (
    <div className={`sticky z-30 border-b border-teal-300/25 bg-[#03121a]/95 backdrop-blur ${landing ? 'top-0' : 'top-16 sm:top-20'}`}>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-2.5 sm:px-8 lg:min-h-[56px]">
        {landing && (
          <Link to="/" aria-label="Fund’ex home" className="shrink-0">
            <img src="/logo.webp" alt="Fund’ex" width={96} height={32} className="h-7 w-auto sm:h-8" />
          </Link>
        )}
        <Link to="/hackathon" className={`hidden shrink-0 flex-col leading-tight ${landing ? 'min-[1560px]:flex' : 'xl:flex'}`}>
          <span className="font-display text-sm font-black uppercase tracking-wide text-white">Beyond the Prompt 2027</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-teal-200">Hackathon starts Sat 23 Jan · 00:00 UTC (11:00 AEDT)</span>
        </Link>
        {landing && (
          <p className="min-w-0 flex-1 font-mono text-[10px] font-bold uppercase leading-snug tracking-[0.08em] text-teal-100 min-[400px]:text-[11px] md:hidden">
            23–25 Jan · Free · Online
          </p>
        )}
        <nav aria-label="Beyond the Prompt" className={`-mx-2 min-w-0 flex-1 items-center overflow-x-auto xl:justify-end ${landing ? 'hidden md:flex' : 'flex'}`}>
          {links.map((l) =>
            l.to.includes('#') ? (
              <Link
                key={l.to}
                to={l.to}
                className="whitespace-nowrap border-b-2 border-transparent px-2 py-1.5 font-mono text-[13px] uppercase tracking-wider text-slate-300 transition-colors hover:text-teal-200"
              >
                {l.label}
              </Link>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `whitespace-nowrap border-b-2 px-2 py-1.5 font-mono text-[13px] uppercase tracking-wider transition-colors ${isActive ? 'border-teal-300 text-white' : 'border-transparent text-slate-300 hover:text-teal-200'}`
                }
              >
                {l.label}
              </NavLink>
            ),
          )}
        </nav>
        <Link
          to="/hackathon/register"
          className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-lg bg-teal-400 px-4 font-mono text-[13px] font-bold uppercase tracking-wider text-slate-950 hover:bg-teal-300"
        >
          Register free
        </Link>
      </div>
    </div>
  );
}

export function Tag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] ${dark ? 'text-teal-300' : 'text-teal-700'}`}>
      <span className={`h-2.5 w-2.5 ${dark ? 'bg-teal-300' : 'bg-teal-600'}`} aria-hidden="true" />
      {children}
    </p>
  );
}

type HeroProps = {
  crumb: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  children?: ReactNode;
};

/** Dark page header with breadcrumb and numbered eyebrow. */
export function PageHero({ crumb, eyebrow, title, intro, children }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#03121a] px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20">
      <Stars count={60} seed={7} />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(45,212,191,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,0.06)_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,#000_30%,transparent_80%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-slate-400">
          <Link to="/" className="hover:text-teal-200">Fund’ex</Link> <span className="text-slate-600">/</span>{' '}
          <Link to="/hackathon" className="hover:text-teal-200">Beyond the Prompt 2027</Link> <span className="text-slate-600">/</span>{' '}
          <span className="text-slate-200" aria-current="page">{crumb}</span>
        </nav>
        <p className="mt-10 font-mono text-xs uppercase tracking-[0.3em] text-teal-300">{eyebrow}</p>
        <h1 className="hk-flat mt-4 max-w-4xl font-display text-5xl font-black uppercase leading-[0.92] tracking-[-0.02em] sm:text-7xl">{title}</h1>
        <div className="mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl">{intro}</div>
        {children}
      </div>
    </section>
  );
}

/**
 * Page metadata for hackathon pages. Titles, descriptions, breadcrumbs and structured data live in
 * src/seo/routes.ts (one place for the whole site, also used for the sitemap and prerendering).
 * `title` and `description` are only a fallback for a path that is not registered there.
 */
export function Meta({ title, description, path }: { title?: string; description?: string; path: string }) {
  return <Seo path={path} title={title} description={description} noindex={PREVIEW} />;
}

/** HI Cyber Con-style status badge: Open / By conversation / etc. */
export function Status({ children, tone = 'open' }: { children: ReactNode; tone?: 'open' | 'talk' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${tone === 'open' ? 'border-teal-700 bg-teal-50 text-teal-800' : 'border-slate-400 bg-white text-slate-600'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${tone === 'open' ? 'bg-teal-600 animate-pulse' : 'bg-slate-400'}`} aria-hidden="true" />
      {children}
    </span>
  );
}
