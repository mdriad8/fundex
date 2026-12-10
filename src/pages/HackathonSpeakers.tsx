import { Link } from 'react-router-dom';
import { ArrowRight, Gavel, Mic } from 'lucide-react';
import { EventBar, Meta, PageHero } from './hackathon/Layout';
import { imageOf, judges, speakers, visible } from './hackathon/people';
import { Avatar, ComingSoon, EventFooter, RegisterCta, SectionHead, ShareKit, VisitLink } from './hackathon/PeopleUi';

const PATH = '/hackathon/speakers';

const themes = ['AI agents that work', 'No-code automation', 'Finding your one real user', 'Shipping in 48 hours', 'Responsible AI'];

const judging = [
  ['Two stages', 'A first-round reviewer pool scores every project against the published rubric, two reviewers each. A smaller final panel scores the shortlist.'],
  ['Independent', 'Reviewers never score projects linked to their employer, colleagues or friends, and sponsors don’t influence judging.'],
  ['Calibrated', 'Every judge joins a 60-minute calibration session in the week of 18 January, so scores mean the same thing.'],
];

export default function HackathonSpeakers() {
  const talks = visible(speakers);
  const panel = visible(judges);

  return (
    <div className="pt-16 sm:pt-20">
      <Meta path={PATH} />
      <EventBar />
      <PageHero
        crumb="Speakers & Judges"
        eyebrow="Segment 02 · Speakers & Judges"
        title={<>People behind the build.</>}
        intro={
          <p>
            Practical, beginner-friendly talks from people who ship AI and automation for real users, at the online conference on Saturday 23 January, and at a proposed
            Melbourne afternoon on Sunday 24 January (to be confirmed). Projects are scored by an independent two-stage panel.
          </p>
        }
      />

      {/* 01 Speakers */}
      <section className="hk-paper px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="speakers-title">
        <div className="mx-auto max-w-6xl">
          <SectionHead id="speakers-title" n="01" kicker="Speakers" title="Learn from the builders" intro="Each talk is 10–15 minutes with a takeaway you can use in the hackathon the same weekend." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border-2 border-slate-900 bg-white p-6 shadow-[5px_5px_0_#020617]">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">Sat 23 Jan · Online · free</p>
              <h3 className="mt-2 font-display text-2xl font-black text-slate-900">The conference</h3>
              <p className="mt-2 text-slate-600">Short talks and demos streamed worldwide before the build starts, with live Q&amp;A. Sessions are recorded for builders who can&rsquo;t join live.</p>
            </div>
            <div className="rounded-3xl border-2 border-slate-900 bg-white p-6 shadow-[5px_5px_0_#020617]">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">Sun 24 Jan · Melbourne · proposed · details by Fri 18 Dec</p>
              <h3 className="mt-2 font-display text-2xl font-black text-slate-900">The in-person afternoon</h3>
              <p className="mt-2 text-slate-600">A planned panel and meet-up for builders in Melbourne, halfway through the hackathon. Free with registration; places will be limited. Attending is optional and not needed to take part or to win a prize.{' '}
                <Link to="/hackathon/rules" className="font-semibold text-teal-800 underline underline-offset-4">
                  Standard prize eligibility rules apply.
                </Link>
              </p>
            </div>
          </div>
          <p className="mt-8 font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-600">Talk themes</p>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2" aria-label="Talk themes">
            {themes.map((t) => (
              <li key={t} className="font-mono text-sm font-bold uppercase tracking-wider text-slate-700">
                # {t}
              </li>
            ))}
          </ul>
          {talks.length > 0 && (
            <ol className="mt-12 divide-y-2 divide-slate-200 border-y-2 border-slate-200">
              {talks.map((s, i) => (
                <li key={s.slug} id={s.slug} className="grid scroll-mt-40 gap-8 py-10 md:grid-cols-[11rem_1fr_1.4fr]">
                  <Avatar name={s.name} src={imageOf(s)} alt={s.alt} size="lg" />
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">{String(i + 1).padStart(2, '0')} // Speaker</p>
                    <h3 className="mt-2 font-display text-3xl font-black leading-tight text-slate-900">{s.name}</h3>
                    <p className="mt-2 font-semibold text-slate-700">{s.role}</p>
                    <p className="font-mono text-xs text-slate-500">{s.org}</p>
                  </div>
                  <div>
                    {s.when && <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">{s.when}</p>}
                    {s.session && <h4 className="mt-2 font-display text-2xl font-black leading-tight text-slate-900">{s.session}</h4>}
                    {s.overview && <p className="mt-3 text-slate-600">{s.overview}</p>}
                    <div className="mt-4 flex flex-wrap gap-5">
                      {s.link && <VisitLink href={s.link}>View profile</VisitLink>}
                    </div>
                    <div className="mt-4">
                      <ShareKit path={PATH} slug={s.slug} name={s.name} post={`I'm speaking at Beyond the Prompt 2027${s.session ? `: "${s.session}"` : ''}. A free AI & automation conference and 48-hour hackathon, 23–25 January 2027. #BeyondThePrompt`} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}
          <div className="mt-10">
            <ComingSoon
              when={talks.length ? 'More speakers announced weekly' : 'Speaker announcements planned from mid-December'}
              title={talks.length ? 'Want to speak too?' : 'Practical sessions, from idea to working build'}
              cta={{ to: '/hackathon/apply/speaker', label: 'Apply to speak' }}
            >
              <p>
                Every talk is chosen to help you go from an idea to something that works for a real user during the same weekend. Speakers appear here once they&rsquo;ve
                approved their profile.
              </p>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-slate-900">Who should apply</dt>
                  <dd>Engineers, founders, researchers and educators who ship AI or automation for real users.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Format</dt>
                  <dd>10–15 minutes, live or pre-recorded, online on Sat 23 Jan or in person in Melbourne on Sun 24 Jan.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Topics</dt>
                  <dd>Agents that work, no-code automation, user testing in 48 hours, responsible AI.</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">After you apply</dt>
                  <dd>Applications are reviewed weekly, and we reply to every one by email.</dd>
                </div>
              </dl>
            </ComingSoon>
          </div>
        </div>
      </section>

      {/* 02 Judges */}
      <section className="bg-slate-950 px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="judges-title">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            id="judges-title"
            n="02"
            kicker="Judges"
            dark
            title="An independent panel"
            intro="Judges come from industry, research and startups worldwide. The full panel is announced by Fri 18 December, once every judge has confirmed their details and conflicts."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {judging.map(([t, d], i) => (
              <div key={t} className="h-full rounded-3xl border border-teal-300/30 bg-white/[0.05] p-6">
                  <p className="font-mono text-xs font-bold text-teal-300">0{i + 1} //</p>
                  <Gavel className="mt-4 text-teal-300" size={24} aria-hidden="true" />
                  <h3 className="mt-3 font-display text-xl font-bold text-white">{t}</h3>
                  <p className="mt-2 text-slate-200">{d}</p>
                </div>
            ))}
          </div>
          {panel.length > 0 ? (
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {panel.map((j) => (
                <li key={j.slug} id={j.slug} className="flex scroll-mt-40 items-center gap-5 rounded-3xl bg-white p-5">
                  <Avatar name={j.name} src={imageOf(j)} alt={j.alt} />
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">Judge</p>
                    <h3 className="font-display text-lg font-black text-slate-900">{j.name}</h3>
                    <p className="text-sm text-slate-600">
                      {j.org ? `${j.role} · ${j.org}` : j.role}
                    </p>
                    <div className="mt-3">
                      <ShareKit path={PATH} slug={j.slug} name={j.name} post="I'm on the judging panel for Beyond the Prompt 2027, a free AI & automation conference and 48-hour hackathon, 23–25 January 2027. #BeyondThePrompt" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 flex items-center gap-3 font-mono text-sm uppercase tracking-[0.2em] text-teal-200">
              <Mic size={16} aria-hidden="true" /> Judging panel announced by Fri 18 December
            </p>
          )}
          {panel.length > 0 && (
            <p className="mt-6 max-w-3xl text-sm text-slate-300">
              Judges take part in a personal capacity. Their employers are not sponsors of the event, and no judge scores a team they have a connection to.
            </p>
          )}
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {[
              ['/hackathon#judging', 'View the judging criteria'],
              ['/hackathon/rules', 'Read the submission rules'],
              ['/hackathon/rules', 'Conflict-of-interest rules'],
            ].map(([to, label]) => (
              <Link key={label} to={to} className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white underline underline-offset-4 hover:text-teal-200">
                {label} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-5 border-t border-white/10 pt-10">
            <RegisterCta />
            <Link to="/hackathon/contribute" className="font-mono text-xs font-bold uppercase tracking-wider text-teal-200 underline underline-offset-4">
              Apply to mentor or review
            </Link>
          </div>
        </div>
      </section>

      <EventFooter />
    </div>
  );
}
