import { Link } from 'react-router-dom';
import { Handshake, Mail } from 'lucide-react';
import { EventBar, Meta, PageHero } from './hackathon/Layout';
import { ambassadors, clubs, communities, imageOf, mediaPartners, partners, universities, visible } from './hackathon/people';
import { Avatar, ComingSoon, EventFooter, LogoTile, SectionHead, ShareKit, VisitLink } from './hackathon/PeopleUi';

const PATH = '/hackathon/partners';
const PROSPECTUS = 'mailto:nahid@fundexglobal.vc?subject=Beyond%20the%20Prompt%202027%20sponsorship';

const benefits = [
  'Introduce your tools to builders during the 48-hour hackathon',
  'Back practical AI that works for a real user',
  'Meet builders worldwide, with opt-in talent interest only',
  'Recognition on this page and a co-branded announcement',
];

const steps = [
  ['Discuss', 'A 15-minute call about your goals: brand, hiring, product adoption or community.'],
  ['Scope', 'We agree what you provide (cash, credits, a prize or mentors) and what you get.'],
  ['Confirm in writing', 'Nothing is announced until you approve the wording and your logo use.'],
];

export default function HackathonPartners() {
  const sponsorRows = visible(partners);
  const media = visible(mediaPartners);
  const network = [...visible(clubs), ...visible(communities), ...visible(universities)];
  const wall = visible(ambassadors);

  return (
    <div className="pt-16 sm:pt-20">
      <Meta path={PATH} />
      <EventBar />
      <PageHero
        crumb="Sponsors & Partners"
        eyebrow="Segment 05 · Sponsors & Partners"
        title={<>Partners powering the build.</>}
        intro={<p>Every partner here gave their written OK to be listed. Tool partners give builders real software for the 48 hours, and clubs and ambassadors bring their campuses with them.</p>}
      >
        <div className="mt-10 grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-teal-300/25 bg-teal-300/25 sm:grid-cols-3">
          {[
            ['01 //', 'Official partners', sponsorRows.map((p) => p.name).join(' · ')],
            ['02 //', 'Club partners', 'New clubs added as confirmed'],
            ['03 //', 'Sponsorship open', 'Cash, credits or a prize'],
          ].map(([n, v, l]) => (
            <div key={n} className="bg-[#03121a] px-5 py-5">
              <p className="font-mono text-xs text-teal-200">{n}</p>
              <p className="mt-2 font-display text-xl font-black text-white">{v}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-slate-300">{l}</p>
            </div>
          ))}
        </div>
      </PageHero>

      {/* 01 Official partners */}
      <section className="hk-paper px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="sponsors-title">
        <div className="mx-auto max-w-6xl">
          <SectionHead id="sponsors-title" n="01" kicker="Official partners" title="The builder stack" intro="Teams get these tools during the hackathon. Each partner chose its own title." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {sponsorRows.map((p) => (
              <article key={p.slug} id={p.slug} className="flex h-full scroll-mt-40 flex-col rounded-3xl border-2 border-slate-900 bg-white p-6 shadow-[5px_5px_0_#020617]">
                  <LogoTile src={imageOf(p)} alt={p.alt} tile={p.tile} name={p.name} />
                  <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">{p.title}</p>
                  <h3 className="mt-1 font-display text-2xl font-black text-slate-900">{p.name}</h3>
                  <dl className="mt-3 flex-1 space-y-2 text-slate-700">
                    <div>
                      <dt className="inline font-semibold text-slate-900">What it does: </dt>
                      <dd className="inline">{p.does}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-900">What builders get: </dt>
                      <dd className="inline">{p.gives}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-900">How to get it: </dt>
                      <dd className="inline">{p.access}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 flex flex-col gap-4 border-t border-slate-200 pt-4">
                    {p.link && <VisitLink href={p.link}>Visit {p.name}</VisitLink>}
                    <ShareKit
                      path={PATH}
                      slug={p.slug}
                      name={p.name}
                      graphic={p.graphic}
                      post={`Proud to be the ${p.title} of Beyond the Prompt 2027, a free AI & automation conference and 48-hour online hackathon, 23–25 January 2027. Builders get ${p.gives.charAt(0).toLowerCase()}${p.gives.slice(1)} #BeyondThePrompt`}
                    />
                  </div>
              </article>
            ))}
          </div>

          {media.length > 0 && (
            <div className="mt-14">
              <h3 className="font-display text-2xl font-black uppercase text-slate-900">Media partners</h3>
              <p className="mt-2 text-slate-700">Publications sharing Beyond the Prompt with their readers.</p>
              <ul className="mt-6 grid gap-6 md:grid-cols-2">
                {media.map((m) => (
                  <li key={m.slug} id={m.slug} className="flex scroll-mt-40 flex-col rounded-3xl border-2 border-slate-900 bg-white p-6 shadow-[5px_5px_0_#020617]">
                    <LogoTile src={imageOf(m)} alt={m.alt} tile={m.tile} name={m.name} />
                    <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">Media Partner</p>
                    <h4 className="mt-1 font-display text-2xl font-black text-slate-900">{m.name}</h4>
                    <p className="mt-3 text-slate-700">{m.blurb}</p>
                    {m.link && (
                      <div className="mt-5 border-t border-slate-200 pt-4">
                        <VisitLink href={m.link}>Visit {m.name}</VisitLink>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="rounded-3xl border-2 border-slate-900 bg-teal-400 p-7 shadow-[5px_5px_0_#020617] sm:p-9">
              <Handshake className="text-slate-950" size={28} aria-hidden="true" />
              <h3 className="mt-4 font-display text-3xl font-black uppercase leading-none text-slate-950">Sponsor Beyond the Prompt</h3>
              <ul className="mt-4 space-y-2 text-slate-950">
                {benefits.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden="true">→</span>
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-900">Packages cover cash prizes, credits, workshops and hiring. Sponsors never get participant data without opt-in, and they don&rsquo;t influence judging.</p>
              <a
                href={PROSPECTUS}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl border-2 border-slate-950 bg-slate-950 px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_#f0fdfa] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#f0fdfa]"
              >
                <Mail size={15} aria-hidden="true" /> Request the prospectus
              </a>
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-slate-900">We reply within two business days</p>
            </div>
            <ol className="grid gap-4">
              {steps.map(([t, d], i) => (
                <li key={t} className="rounded-3xl border-2 border-slate-900 bg-white p-5">
                  <p className="font-mono text-xs font-bold text-teal-800">0{i + 1} //</p>
                  <p className="mt-1 font-display text-lg font-black text-slate-900">{t}</p>
                  <p className="mt-1 text-slate-700">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 02 Club, community and university partners */}
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="clubs-title">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            id="clubs-title"
            n="02"
            kicker="Official Club Partners"
            title="Clubs bringing their campus"
            intro="Student clubs and communities that share Beyond the Prompt with their members. Listed only after they say yes."
          />
          <ol className="mt-12 divide-y-2 divide-slate-200 border-y-2 border-slate-200">
            {network.map((c, i) => (
              <li key={c.slug} id={c.slug} className="grid scroll-mt-40 grid-cols-[auto_1fr] items-center gap-5 py-6 sm:grid-cols-[3rem_9rem_1fr] sm:gap-8">
                <p className="hidden font-mono text-sm font-bold text-teal-800 sm:block">{String(i + 1).padStart(2, '0')} //</p>
                <div className="w-24 sm:w-36">
                  <LogoTile src={imageOf(c)} alt={c.alt} tile={c.tile} name={c.name} />
                </div>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">Official Club Partner</p>
                  <h3 className="mt-1 font-display text-2xl font-black text-slate-900">{c.name}</h3>
                  <p className="text-slate-700">
                    {c.institution} · {c.country}
                  </p>
                  {c.blurb && <p className="mt-2 max-w-2xl text-slate-600">{c.blurb}</p>}
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    {c.link && <VisitLink href={c.link}>Visit club</VisitLink>}
                    <ShareKit
                      path={PATH}
                      slug={c.slug}
                      name={c.name}
                      graphic={c.graphic}
                      post={`${c.name} is an Official Club Partner of Beyond the Prompt 2027: a free AI & automation conference and 48-hour online hackathon, 23–25 January 2027. Open to builders 18+ anywhere. #BeyondThePrompt`}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ComingSoon
              when="Open now · listed within a week of saying yes"
              title="Is your club, society or community in?"
              cta={{ to: '/hackathon/apply/club', label: 'Become a Club Partner' }}
            >
              Share Beyond the Prompt with your members once and you get: a listing here with your logo and link, a co-branded announcement graphic, and a
              post from Fund&rsquo;ex tagging your club. University teams and communities can apply on the{' '}
              <Link to="/hackathon/contribute" className="font-semibold text-teal-800 underline underline-offset-4">
                Get involved
              </Link>{' '}
              page.
            </ComingSoon>
          </div>
        </div>
      </section>

      {/* 03 Campus Ambassador wall */}
      <section className="hk-paper px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="wall-title">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            id="wall-title"
            n="03"
            kicker="Campus Ambassadors"
            title="The ambassador wall"
            intro="Students and staff bringing their campus into the build, shown with their permission. Photos appear with each ambassador’s approval."
          />
          <div className={`mt-12 grid gap-6 ${wall.length === 1 ? 'lg:grid-cols-[1.1fr_1fr]' : ''}`}>
            <ul className={`grid gap-6 ${wall.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-3' : ''}`}>
              {wall.map((a) => (
                <li key={a.slug} id={a.slug} className="flex scroll-mt-40 flex-col gap-5 rounded-3xl border-2 border-slate-900 bg-white p-6 shadow-[5px_5px_0_#020617] sm:flex-row sm:items-center">
                  <Avatar name={a.name} src={imageOf(a)} alt={a.alt} />
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">Campus Ambassador</p>
                    <h3 className="mt-1 font-display text-2xl font-black text-slate-900">{a.name}</h3>
                    <p className="text-slate-700">
                      {a.institution} · {a.country}
                    </p>
                    <p className="mt-2 text-slate-600">Bringing Beyond the Prompt to students at {a.institution}.</p>
                    <div className="mt-4">
                      <ShareKit
                        path={PATH}
                        slug={a.slug}
                        name={a.name}
                        post={`I'm a Campus Ambassador for Beyond the Prompt 2027: a free AI & automation conference and 48-hour online hackathon, 23–25 January 2027. Join me and build something that works for one real user. #BeyondThePrompt`}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <ComingSoon when="Applications reviewed weekly" title="Bring your campus" cta={{ to: '/hackathon/ambassadors#apply', label: 'Become an ambassador' }}>
              <p>Any university or college, any country, 18+. Ambassadors get:</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>A verified Fund&rsquo;ex Campus Ambassador certificate</li>
                <li>A place on this wall, with photo if you like</li>
                <li>A public thank-you from Fund&rsquo;ex on LinkedIn</li>
                <li>Top Ambassador recognition for the biggest verified impact</li>
              </ul>
              <p className="mt-3 text-sm">Impact is counted from unique, valid registrations that name you in the &ldquo;who told you&rdquo; box on the registration form. Duplicates and self-referrals don&rsquo;t count.</p>
            </ComingSoon>
          </div>
        </div>
      </section>

      <EventFooter />
    </div>
  );
}
