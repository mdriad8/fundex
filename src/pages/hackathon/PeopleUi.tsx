import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Download, Link as LinkIcon, Linkedin } from 'lucide-react';
import { initials, shareUrl } from './people';

/** Photo or initials disc. Initials are used when no photo is approved yet (never a stock/placeholder face). */
export function Avatar({ name, src, alt, size = 'md' }: { name: string; src?: string; alt?: string; size?: 'md' | 'lg' }) {
  const dim = size === 'lg' ? 'h-36 w-32' : 'h-20 w-20';
  if (src) return <img src={src} alt={alt ?? name} loading="lazy" className={`${dim} shrink-0 rounded-2xl border-2 border-slate-900 object-cover`} />;
  return (
    <div
      className={`${dim} grid shrink-0 place-items-center rounded-2xl border-2 border-slate-900 bg-teal-100 font-display text-xl font-black text-teal-900`}
      role="img"
      aria-label={`${name} (photo coming soon)`}
    >
      {initials(name)}
    </div>
  );
}

/** Logo tile: white logos sit on a dark tile, dark logos on a light tile. */
export function LogoTile({ src, alt, tile, name }: { src?: string; alt?: string; tile: 'dark' | 'light'; name: string }) {
  return (
    <div className={`grid h-24 w-full place-items-center rounded-2xl border-2 border-slate-900 px-6 ${tile === 'dark' ? 'bg-[#03121a]' : 'bg-white'}`}>
      {src ? (
        <img src={src} alt={alt ?? `${name} logo`} loading="lazy" className="max-h-12 max-w-full object-contain" />
      ) : (
        <span className={`font-display text-xl font-black ${tile === 'dark' ? 'text-white' : 'text-slate-900'}`}>{name}</span>
      )}
    </div>
  );
}

/** "Share on LinkedIn" link for someone's own card, so partners can reshare in one click. */
export function ShareLink({ path, slug, label = 'Share' }: { path: string; slug: string; label?: string }) {
  return (
    <a
      href={shareUrl(path, slug)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 underline-offset-4 hover:text-teal-800 hover:underline"
    >
      <Linkedin size={13} aria-hidden="true" /> {label}
      <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
    </a>
  );
}

const kitBtn =
  'inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border-2 border-slate-900 bg-white px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900 transition-colors hover:bg-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600';

/**
 * One-tap share kit for a partner, club, ambassador, speaker or organiser:
 * LinkedIn share, copy link, copy a ready-made post, and (when approved) download their announcement graphic.
 */
export function ShareKit({ path, slug, post, graphic, name }: { path: string; slug: string; post: string; graphic?: string; name: string }) {
  const [copied, setCopied] = useState<'link' | 'post' | null>(null);
  const url = `https://www.fundexglobal.vc${path}#${slug}`;
  const copy = async (what: 'link' | 'post') => {
    try {
      await navigator.clipboard.writeText(what === 'link' ? url : `${post}\n\n${url}`);
      setCopied(what);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label={`Share ${name}`}>
      <a href={shareUrl(path, slug)} target="_blank" rel="noopener noreferrer" className={kitBtn}>
        <Linkedin size={13} aria-hidden="true" /> Share<span className="sr-only"> {name} on LinkedIn (opens in a new tab)</span>
      </a>
      <button type="button" onClick={() => copy('post')} className={kitBtn}>
        {copied === 'post' ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />} {copied === 'post' ? 'Post copied' : 'Copy post'}
      </button>
      <button type="button" onClick={() => copy('link')} className={kitBtn}>
        {copied === 'link' ? <Check size={13} aria-hidden="true" /> : <LinkIcon size={13} aria-hidden="true" />} {copied === 'link' ? 'Link copied' : 'Copy link'}
      </button>
      {graphic && (
        <a href={graphic} download className={kitBtn}>
          <Download size={13} aria-hidden="true" /> Graphic<span className="sr-only"> for {name} (download)</span>
        </a>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? `${copied === 'post' ? 'Post' : 'Link'} copied to clipboard` : ''}
      </span>
    </div>
  );
}

const footerLinks: [string, string][] = [
  ['/hackathon', 'Overview'],
  ['/hackathon/speakers', 'Speakers & Judges'],
  ['/hackathon/partners', 'Sponsors & Partners'],
  ['/hackathon/team', 'Team'],
  ['/hackathon/contribute', 'Get involved'],
  ['/hackathon/ambassadors', 'Campus Ambassadors'],
  ['/hackathon/rules', 'Official Rules & Code of Conduct'],
  ['/hackathon/privacy', 'Privacy Notice'],
];

/** Event footer: every event page, the organiser identity and one more Register. */
export function EventFooter() {
  return (
    <footer className="border-t border-teal-300/20 bg-[#03121a] px-5 py-14 sm:px-8" aria-label="Beyond the Prompt">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-black uppercase text-white">Beyond the Prompt 2027</p>
          <p className="mt-2 text-slate-300">Free AI &amp; automation conference and 48-hour hackathon. 23–25 January 2027, online, with a planned Melbourne afternoon (details updated by Fri 18 December).</p>
          <p className="mt-4 text-sm text-slate-400">
            Organised by Fund&rsquo;ex (Fundex Global Pty Ltd), Melbourne, Australia.{' '}
            <a href="mailto:nahid@fundexglobal.vc" className="text-teal-200 underline underline-offset-4">
              nahid@fundexglobal.vc
            </a>
          </p>
          <div className="mt-6">
            <RegisterCta />
          </div>
        </div>
        <nav aria-label="Event pages" className="md:col-span-2">
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {footerLinks.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-slate-200 underline-offset-4 hover:text-teal-200 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export function VisitLink({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900 underline-offset-4 hover:text-teal-800 hover:underline"
    >
      {children} <ArrowUpRight size={13} aria-hidden="true" />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Honest "not yet" panel: what's coming, by when, and what you can do now. Never an empty grid. */
export function ComingSoon({ title, when, children, cta }: { title: string; when: string; children: ReactNode; cta?: { to: string; label: string } }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-slate-500 bg-white p-7 sm:p-9">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">{when}</p>
      <h3 className="mt-3 font-display text-2xl font-black text-slate-900 sm:text-3xl">{title}</h3>
      <div className="mt-3 max-w-2xl text-slate-600">{children}</div>
      {cta && (
        <Link
          to={cta.to}
          className="mt-6 inline-flex items-center gap-2 rounded-2xl border-2 border-slate-950 bg-teal-400 px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 shadow-[4px_4px_0_#020617] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#020617]"
        >
          {cta.label}
        </Link>
      )}
    </div>
  );
}

/** Numbered section heading in the HI Cyber Con "01 //" style. */
export function SectionHead({ n, kicker, title, intro, id, dark = false }: { n: string; kicker: string; title: ReactNode; intro?: ReactNode; id: string; dark?: boolean }) {
  return (
    <div>
      <p className={`font-mono text-xs font-bold uppercase tracking-[0.25em] ${dark ? 'text-teal-300' : 'text-teal-800'}`}>
        {n} // {kicker}
      </p>
      <h2 id={id} className={`mt-3 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl ${dark ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      {intro && <div className={`mt-4 max-w-2xl text-lg ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{intro}</div>}
    </div>
  );
}

export function RegisterCta({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/hackathon/register"
      className={`inline-flex items-center gap-2 rounded-2xl border-2 border-slate-950 px-7 py-4 font-mono text-sm font-bold uppercase tracking-wider transition-all hover:translate-x-[3px] hover:translate-y-[3px] ${
        light ? 'bg-slate-950 text-white shadow-[6px_6px_0_#2dd4bf] hover:shadow-[3px_3px_0_#2dd4bf]' : 'bg-teal-400 text-slate-950 shadow-[6px_6px_0_#f0fdfa] hover:shadow-[3px_3px_0_#f0fdfa]'
      }`}
    >
      Register free
    </Link>
  );
}
