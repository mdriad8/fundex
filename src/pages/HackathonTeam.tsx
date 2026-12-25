import { Mail } from 'lucide-react';
import { EventBar, Meta, PageHero } from './hackathon/Layout';
import { imageOf, team, visible } from './hackathon/people';
import { Avatar, ComingSoon, EventFooter, SectionHead, ShareKit, VisitLink } from './hackathon/PeopleUi';

const PATH = '/hackathon/team';

const roles = [
  ['Mentors', 'Remote office hours for teams on 23–24 January, 2–3 hours in your time zone, or written Q&A.'],
  ['First-round reviewers', 'Score 4–6 projects against the published rubric between 25 and 27 January, after a 60-minute calibration session.'],
];

export default function HackathonTeam() {
  const people = visible(team);
  const single = people.length === 1;

  return (
    <div className="pt-16 sm:pt-20">
      <Meta
        title="Team | Beyond the Prompt 2027"
        description="Meet the people organising Beyond the Prompt 2027, the free AI & automation conference and 48-hour hackathon run by Fund’ex in Melbourne."
        path={PATH}
      />
      <EventBar />
      <PageHero
        crumb="Team"
        eyebrow="Segment 06 · Team"
        title={<>Meet the people behind the event.</>}
        intro={
          <p>
            Beyond the Prompt is organised by Fund&rsquo;ex (Fundex Global Pty Ltd), Melbourne, Australia. Organisers and volunteers appear here once they&rsquo;ve
            approved their profile.
          </p>
        }
      >
        <a
          href="mailto:nahid@fundexglobal.vc?subject=Beyond%20the%20Prompt%202027"
          className="mt-10 inline-flex items-center gap-2 rounded-2xl border-2 border-teal-300 px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-teal-100 hover:bg-teal-300/10"
        >
          <Mail size={15} aria-hidden="true" /> Contact the team
        </a>
      </PageHero>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24" aria-labelledby="why-title">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <SectionHead id="why-title" n="01" kicker="Why we're building it" title="AI that works for real people" />
          <p className="text-xl leading-relaxed text-slate-700">
            We&rsquo;re bringing curious builders from around the world together to turn AI and automation into things that work for real people. That&rsquo;s why
            there&rsquo;s one rule: show your build working for one real user. It&rsquo;s free, beginner-friendly and built around practical learning.
          </p>
        </div>
      </section>

      <section className="hk-paper px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="team-title">
        <div className="mx-auto max-w-6xl">
          <SectionHead id="team-title" n="02" kicker="Organisers" title="The organising team" />
          <ul className={`mt-12 grid gap-6 ${single ? '' : 'md:grid-cols-2'}`}>
            {people.map((p) => (
              <li
                key={p.slug}
                id={p.slug}
                className={`grid scroll-mt-40 gap-8 rounded-3xl border-2 border-slate-900 bg-white p-6 shadow-[5px_5px_0_#020617] sm:p-8 ${single ? 'md:grid-cols-[auto_1fr_1fr] md:items-center' : ''}`}
              >
                <Avatar name={p.name} src={imageOf(p)} alt={p.alt} size="lg" />
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal-800">Event organiser</p>
                  <h3 className="mt-1 font-display text-3xl font-black text-slate-900">{p.name}</h3>
                  <p className="mt-1 font-semibold text-slate-800">{p.role}</p>
                  {p.location && <p className="font-mono text-xs uppercase tracking-wider text-slate-600">{p.location}</p>}
                  {p.bio && <p className="mt-3 text-slate-700">{p.bio}</p>}
                  {p.titles && (
                    <ul className="mt-4 space-y-1 text-sm text-slate-700">
                      {p.titles.map((t) => (
                        <li key={t.title + t.org}>
                          <span className="font-semibold text-slate-900">{t.title}</span>, {t.org}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div>
                  {p.owns && (
                    <>
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-600">Talk to {p.name.split(' ')[0]} about</p>
                      <ul className="mt-2 space-y-1 text-slate-800">
                        {p.owns.map((o) => (
                          <li key={o}>→ {o}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  <div className="mt-5 flex flex-col gap-3">
                    {p.link && <VisitLink href={p.link}>{p.link.startsWith('mailto:') ? 'Email ' + p.name.split(' ')[0] : 'Profile'}</VisitLink>}
                    <ShareKit
                      path={PATH}
                      slug={p.slug}
                      name={p.name}
                      post="I'm organising Beyond the Prompt 2027: a free AI & automation conference and 48-hour online hackathon, 23–25 January 2027. Open to builders 18+ anywhere. #BeyondThePrompt"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="vol-title">
        <div className="mx-auto max-w-6xl">
          <SectionHead id="vol-title" n="03" kicker="Volunteer" dark title="Help run the weekend" intro="Volunteers are listed on this page once they approve their profile, and receive a certificate." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {roles.map(([t, d], i) => (
              <div key={t} className="rounded-3xl border border-teal-300/30 bg-white/[0.04] p-6">
                <p className="font-mono text-xs font-bold text-teal-200">0{i + 1} //</p>
                <h3 className="mt-2 font-display text-2xl font-black text-white">{t}</h3>
                <p className="mt-2 text-slate-300">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <ComingSoon when="Applications open · reviewed weekly" title="Want to help?" cta={{ to: '/hackathon/contribute', label: 'Get involved' }}>
              Choose a role on the Get involved page. We reply to every application by email.
            </ComingSoon>
          </div>
        </div>
      </section>

      <EventFooter />
    </div>
  );
}
