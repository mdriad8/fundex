import { Link } from 'react-router-dom';
import { EventBar, Meta, PageHero } from './hackathon/Layout';
import { Bullets, LegalDoc, type LegalSection } from './hackathon/LegalDoc';

const EMAIL = 'nahid@fundexglobal.vc';
const mail = (subject: string) => (
  <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`} className="font-semibold text-teal-800 underline">{EMAIL}</a>
);

const RULES_VERSION = 'Version 1.0 · 1 December 2026';

const sections: LegalSection[] = [
  {
    id: 'eligibility',
    title: '1. Eligibility',
    clauses: [
      ['1.1', 'Participants must be at least 18 years old at the start of the competition (23 January 2027, 00:00 UTC) and legally able to enter under the laws that apply to them. The competition is not open to anyone under 18.'],
      ['1.2', 'Participation is open to people of any educational or professional background, including students, developers, designers, researchers, professionals, entrepreneurs and self-taught beginners. No enrolment or qualification is required.'],
      ['1.3', 'Registration is open online to anyone aged 18 or over, wherever they live. Registrants provide their country and city.'],
      ['1.4', 'Australian team member requirement (Competition entries). Each team competing for prizes must include at least one member who ordinarily lives in Australia and can receive an Australian domestic bank transfer (the “Australian representative”). The Australian representative must be a genuine, contributing team member, not a nominal prize recipient. Solo Competition entries are therefore open to Australian residents only. Fund’ex runs team-matching rounds to help international participants join teams with Australian members.'],
      ['1.5', 'Showcase entries. Teams without an Australian member may still take part and submit as Showcase entries. Showcase entries receive judge feedback and Participation, Completion and Showcase certificates, but are not eligible for cash prizes or prize placings.'],
      ['1.6', 'The competition is void where prohibited by local law. You are responsible for checking that you may take part under the laws that apply to you. Persons or entities listed on the Australian Sanctions Consolidated List, or anyone acting for them or for their benefit, may not take part or receive prizes.'],
      ['1.7', 'The following people may not compete for prizes: (a) employees and contractors of the organiser; (b) judges and people directly administering judging; and (c) the immediate family and household members of anyone in (a) or (b). People in (c) may take part as Showcase entries.'],
      ['1.8', 'No identity documents are collected at registration. Prize winners will be asked for their legal name, country of residence and payment details, and will be screened against the Consolidated List before payment (see section 10).'],
    ],
  },
  {
    id: 'teams',
    title: '2. Teams',
    clauses: [
      ['2.1', 'Teams have one to four eligible participants. Every team member registers individually and accepts these rules.'],
      ['2.2', 'Solo participation is allowed. Solo Competition entries must be Australian residents (see 1.4).'],
      ['2.3', 'Each participant may join only one team and appear in only one submitted project.'],
      ['2.4', 'Participants may register individually and ask for optional team matching. Matching rounds run on 4, 11 and 18 January 2027.'],
      ['2.5', 'Team-matching requests close on Sunday 17 January 2027 at 23:59 UTC. Registration closes and team member lists are locked on Wednesday 20 January 2027 at 12:00 UTC, except for exceptional changes approved by the organiser.'],
      ['2.6', 'Each team appoints one primary contact.'],
      ['2.7', 'Team members are responsible for agreeing their own contribution and project-ownership arrangements (see 11.8).'],
    ],
  },
  {
    id: 'period',
    title: '3. Competition period',
    clauses: [
      ['3.1', 'The official build period starts at 00:00 UTC on Saturday 23 January 2027 (11:00 AEDT, Melbourne) and ends at 00:00 UTC on Monday 25 January 2027 (11:00 AEDT).'],
      ['3.2', 'All official deadlines are in UTC. Local-time conversions are provided for convenience only.'],
      ['3.3', 'Participation is asynchronous. Teams don’t need to work continuously or attend live sessions.'],
      ['3.4', 'Before the start, teams may prepare their development environment, research, write design notes and organise their workflow.'],
      ['3.5', 'Any material project-specific implementation created before the start must be disclosed. Judges assess the substantive work demonstrably completed during the competition.'],
      ['3.6', 'Teams may use generic templates, libraries, foundation models, reusable tools and earlier components, provided their sources and pre-existing status are declared.'],
      ['3.7', 'If an outage within the organiser’s control materially affects teams, any deadline extension will be documented, communicated to all affected teams and applied fairly.'],
    ],
  },
  {
    id: 'technology',
    title: '4. Permitted technology',
    clauses: [
      ['4.1', 'Any lawful AI model, programming language, framework, automation platform, low-code or no-code system may be used.'],
      ['4.2', 'No specific commercial AI vendor is required.'],
      ['4.3', 'Teams must be able to create an eligible submission without buying a subscription, paid API access or proprietary software.'],
      ['4.4', 'Participants may use paid tools at their own expense. Paid access gives no judging advantage by itself.'],
      ['4.5', 'AI-assisted coding, research, design, debugging and testing are allowed.'],
      ['4.6', 'Teams are responsible for the quality, legality, safety and originality of their submitted work.'],
      ['4.7', 'Material use of AI models and tools must be disclosed.'],
    ],
  },
  {
    id: 'help',
    title: '5. External help and attribution',
    clauses: [
      ['5.1', 'Participants may use publicly available documentation, tutorials, libraries, models, datasets and community resources under their own terms.'],
      ['5.2', 'Mentors appointed by the organiser may give advice, explanations, feedback and debugging guidance.'],
      ['5.3', 'People outside the team must not do substantial project-specific implementation for a team.'],
      ['5.4', 'All material open-source code, pre-built components, datasets, templates and third-party services must be identified and attributed as appropriate.'],
      ['5.5', 'Submissions must respect applicable intellectual property rights, licences and platform terms.'],
    ],
  },
  {
    id: 'integrity',
    title: '6. Originality and integrity',
    clauses: [
      ['6.1', 'Projects must address a genuine problem and show meaningful technical, design or automation work.'],
      ['6.2', 'A generic prompt interface without substantial problem-specific functionality does not meet the working-implementation standard.'],
      ['6.3', 'Teams must not submit someone else’s work as their own, present pre-existing work as new, or fabricate outputs, tests, users or capabilities.'],
      ['6.4', 'Simulations, synthetic data and mock integrations are allowed if clearly labelled.'],
      ['6.5', 'Unauthorised system access, credential misuse, harmful automation, plagiarism, harassment, discrimination and deliberate interference with other teams are prohibited.'],
      ['6.6', 'Where there is a genuine integrity concern, the organiser may ask for clarification, testing evidence or a short technical verification interview. Such requests are proportionate and applied consistently.'],
    ],
  },
  {
    id: 'submission',
    title: '7. Submission requirements',
    clauses: [
      ['7.1', 'Each team completes the official submission form before the deadline in 3.1.'],
      ['7.2', 'A submission contains:'],
      <Bullets
        key="b"
        items={[
          'Project title, team and problem statement.',
          'The intended user, a 150-word big vision, and a description of the exact working slice built during the event.',
          'Source code, or an inspectable equivalent for no-code work.',
          'A README with setup or reproduction instructions.',
          'A 90-second to 3-minute demonstration video.',
          'At least three documented tests and their results.',
          'Disclosures of material AI, third-party and pre-existing components.',
          'A summary of the work completed during the competition.',
          'Known limitations and safety considerations.',
        ]}
      />,
      ['7.3', 'Public repositories are not required.'],
      ['7.4', 'Private repositories or other restricted-access materials are accepted if the designated judges can inspect and reproduce the submission free of charge.'],
      ['7.5', 'Never give judges production passwords or secret API credentials. Use sandbox configurations and clearly documented test data.'],
      ['7.6', 'Keep judge access in place until at least 3 February 2027, or until any pending integrity review is complete, whichever is later.'],
      ['7.7', 'Demonstration videos may be unlisted or shared through another reasonably accessible service.'],
      ['7.8', 'If a participant’s country, accessibility needs or service restrictions prevent use of a particular platform, the organiser may agree a comparable alternative.'],
    ],
  },
  {
    id: 'judging',
    title: '8. Judging',
    clauses: [
      ['8.1', 'Human judges evaluate eligible submissions. Automated tools never decide winners.'],
      ['8.2', 'The criteria are: working implementation and evidence 30%; problem understanding 15%; ambition and original contribution 15%; appropriate AI or automation use 15%; reliability, testing and responsible data handling 15%; usability and accessibility 5%; demonstration clarity 5%.'],
      ['8.3', 'At least two independent judges review each eligible submission. A third review may be used for large scoring differences, close results or conflicts of interest.'],
      ['8.4', 'Judging is based on the submitted evidence. Judges may ask for technical clarification where necessary.'],
      ['8.5', 'Optional live participation earns no extra points.'],
      ['8.6', 'If final scores are equal, ties are broken by, in order: the higher working implementation and evidence score; the higher reliability and responsible data handling score; the higher ambition and original contribution score; an additional independent judge assessment; and finally a documented decision of the non-conflicted judging panel, with reasons. The organiser does not choose winners on its own.'],
    ],
  },
  {
    id: 'awards',
    title: '9. Awards',
    clauses: [
      ['9.1', 'The cash prizes include, at minimum, three team awards: 1st place, 2nd place (Runner-up) and Best Beginner-Led Team. Prize amounts, and any additional categories offered by partners, are published on the event page before the competition opens at 00:00 UTC on 23 January 2027. Once published, prize amounts and categories will not be reduced.'],
      ['9.2', 'Cash awards are team prizes, not per-person prizes. A solo entrant counts as a team.'],
      ['9.3', 'Best Beginner-Led Team: at least half of the team’s members declared no more than 12 months of hands-on software or automation building experience at registration. A materially false declaration may remove eligibility for this award.'],
      ['9.4', 'Each team may receive at most one cash award from 1st place, 2nd place and Best Beginner-Led Team, in that order of priority.'],
      ['9.5', 'Individual awards are non-cash: Community Champion certificates (nominated by participants and confirmed by the organiser). Judges’ Commendations are team-level, non-cash certificates.'],
      ['9.6', 'Certificates: Participation (every registered member of a team that submitted by the deadline and stayed in good standing); Completion (members of teams with a valid submission meeting every requirement in 7.2); Finalist (the top 25% of eligible submissions by final score, rounded up, to a maximum of six teams); Winner or Award (prize and award recipients).'],
      ['9.7', 'Partner prizes are added only after the partner confirms in writing, and are judged by the same independent panel. Sponsors have no say in who wins.'],
      ['9.8', 'If no eligible submission meets the minimum requirements in section 7 and the integrity standards in section 6 for a particular award, the organiser may withhold that award. This happens only after review by at least two independent judges, and the decision is documented.'],
      ['9.9', 'The optional fields of interest (Health & Wellbeing; Learning, Work & Opportunity; Climate, Energy & Resilience; Trust, Safety & Information; Communities, Access & Inclusion; Other / Open Innovation) are for orientation and team matching only. There are no separate field prizes.'],
    ],
  },
  {
    id: 'payment',
    title: '10. Prize payment',
    clauses: [
      ['10.1', 'Cash prizes are paid in Australian dollars by domestic bank transfer (for example PayID/Osko or BSB transfer) to the winning team’s verified Australian representative.'],
      ['10.2', 'The team decides how to share a prize among its members. Any onward sharing is the team’s responsibility and must comply with applicable law, including Australian sanctions law. The organiser is not responsible for how a team shares its prize.'],
      ['10.3', 'Before payment, the organiser screens all members of a winning team against the Australian Sanctions Consolidated List and may ask the Australian representative for reasonable identity details (for example legal name and proof of Australian residence), and for the names and countries of the other team members. The organiser will not make a payment that would make an asset available, directly or indirectly, to or for the benefit of a designated person.'],
      ['10.4', 'Prize recipients are responsible for any tax that applies to them. The organiser does not give tax advice and makes no promise about tax treatment.'],
      ['10.5', 'Winners are contacted within seven calendar days of the provisional results. Payment is started within 30 calendar days of receiving valid payee details and completing screening. Any delay will be communicated.'],
      ['10.6', 'No purchase, paid subscription, investment, employment commitment or transfer of project ownership is required to receive an award.'],
    ],
  },
  {
    id: 'ip',
    title: '11. Intellectual property and ownership',
    clauses: [
      ['11.1', 'Participants keep ownership of their original contributions and projects, subject to any existing third-party, institutional, employer, collaborator or licensing obligations.'],
      ['11.2', 'This competition does not require anyone to assign intellectual property, equity or ownership to Fund’ex, sponsors or judges.'],
      ['11.3', 'Participants give Fund’ex a limited, non-exclusive, royalty-free permission to access, copy internally as reasonably necessary, and evaluate submitted materials, solely for competition administration, judging, integrity checks and prize processing.'],
      ['11.4', 'This permission gives Fund’ex no ongoing commercial right to use a participant’s project.'],
      ['11.5', 'Public showcasing, or publishing submitted videos or identifiable team media, needs a separate optional permission. Declining does not affect judging or prize eligibility.'],
      ['11.6', 'Any separately approved showcase permission is non-exclusive, limited to the approved materials, and lasts up to 12 months from the results announcement. You can ask us to stop future displays at any time.'],
      ['11.7', 'Existing third-party licences continue to apply.'],
      ['11.8', 'Ownership between team members is for the team to agree; the organiser does not decide ownership disputes between team members. Nothing in these rules transfers anyone’s copyright or waives anyone’s moral rights. If a submission includes other people’s work, the team must have the right to use it.'],
    ],
  },
  {
    id: 'privacy',
    title: '12. Privacy and communications',
    clauses: [
      ['12.1', <>Personal information is handled under the event <Link to="/hackathon/privacy" className="font-semibold text-teal-800 underline">Privacy Notice</Link>.</>],
      ['12.2', 'Registration information is used for event administration, eligibility checks, team matching, judging, awards and relevant event communications.'],
      ['12.3', 'Participant contact details are never sold or given to sponsors.'],
      ['12.4', 'Optional marketing emails and identifiable public showcase use each need separate consent.'],
      ['12.5', 'Taking part does not create an employment, contractor, internship or commercial relationship with Fund’ex.'],
    ],
  },
  {
    id: 'disqualification',
    title: '13. Disqualification',
    clauses: [
      ['13.1', 'Material breaches of these rules or the Code of Conduct may lead to a warning, a correction request, a score adjustment, removal of award eligibility or disqualification, depending on severity.'],
      ['13.2', 'Grounds include fraud, plagiarism, serious misconduct, prohibited system access, material misrepresentation and failure to establish eligibility.'],
      ['13.3', 'Before an adverse decision, the affected team is told the concern, given a chance to respond and receives an impartial review, except where immediate protective action is needed.'],
      ['13.4', 'Any decision that changes eligibility or results is documented.'],
    ],
  },
  {
    id: 'appeals',
    title: '14. Results, complaints and appeals',
    clauses: [
      ['14.1', 'Provisional results are scheduled for Thursday 28 January 2027.'],
      ['14.2', <>Appeals must be emailed to {mail('Beyond the Prompt appeal')} within 48 hours of the provisional results being published.</>],
      ['14.3', 'Appeals may concern procedural errors, conflict-of-interest handling, eligibility or a material misapplication of these rules.'],
      ['14.4', 'Disagreement with subjective judging scores alone is not a ground for appeal.'],
      ['14.5', 'Appeals are reviewed by at least two people who were not responsible for the contested decision, wherever practicable.'],
      ['14.6', 'A reasoned outcome is normally given within seven calendar days of receiving the appeal.'],
      ['14.7', 'Awards become final after the appeal period and any pending reviews end.'],
    ],
  },
  {
    id: 'changes',
    title: '15. Changes, cancellation and governing law',
    clauses: [
      ['15.1', 'The organiser may make reasonable changes required by law, safety, technical failure or circumstances outside its reasonable control. Affected participants will be told promptly and treated fairly.'],
      ['15.2', 'Changes to eligibility, scoring, prizes or deadlines will not be applied retrospectively to disadvantage entrants.'],
      ['15.3', 'If the competition cannot reasonably go ahead because of circumstances outside the organiser’s reasonable control (for example a legal requirement, a safety concern or a major platform failure), the organiser may postpone or cancel it. Registrants will be told promptly by email and on the event page.'],
      ['15.4', 'These rules are governed by the laws of Victoria, Australia.'],
      ['15.5', <>If you have a complaint or dispute, please contact us first at {mail('Beyond the Prompt complaint')} so we can try to resolve it.</>],
      ['15.6', 'Nothing in these rules excludes, restricts or modifies any right or remedy that cannot lawfully be excluded, including under the Australian Consumer Law.'],
    ],
  },
  {
    id: 'conduct',
    title: '16. Code of Conduct',
    clauses: [
      'This Code applies to everyone involved in Beyond the Prompt (participants, mentors, judges, speakers, partners and organisers) in every event space: online channels, video calls, submissions and the in-person Melbourne afternoon.',
      ['16.1', 'Be respectful and inclusive. Harassment, discrimination, hate speech, bullying, threats, sexual content, and sharing someone’s private information without consent are not allowed.'],
      ['16.2', 'Respect your real users. Get their consent before testing with them, don’t collect sensitive information you don’t need, and don’t misrepresent what your build does.'],
      ['16.3', 'Build safely. No unauthorised access, malware, spam, scraping that breaks a site’s terms, or attacks on any system you don’t own or have written permission to test.'],
      ['16.4', 'Mentors guide; they don’t build. Mentors and judges don’t ask participants for personal information, private messages on personal platforms, or commercial commitments.'],
      ['16.5', <>Report concerns to {mail('Beyond the Prompt conduct report')}. Reports are handled confidentially and promptly. If someone is in immediate danger, contact local emergency services first.</>],
      ['16.6', 'Breaches are handled under section 13 and may lead to removal from event spaces.'],
    ],
  },
  {
    id: 'contact',
    title: '17. Organiser and contact',
    clauses: [
      'Fundex Global Pty Ltd (Fund’ex), Melbourne, Victoria, Australia.',
      <>Event questions, privacy requests, conduct reports and appeals: {mail('Beyond the Prompt')}. Please put “Privacy”, “Conduct report” or “Appeal” in the subject line where relevant.</>,
    ],
  },
];

export default function HackathonRules() {
  return (
    <div className="pt-16 sm:pt-20">
      <Meta title="Official Rules | Beyond the Prompt 2027" description="Official Rules, prize terms and Code of Conduct for Beyond the Prompt 2027, a free online 48-hour AI & automation hackathon by Fund’ex." path="/hackathon/rules" />
      <EventBar />
      <PageHero crumb="Official Rules" eyebrow={`Rules · ${RULES_VERSION}`} title="Official Rules" intro={<p>Eligibility, judging, prizes, ownership and the Code of Conduct for Beyond the Prompt 2027.</p>} />
      <LegalDoc
        version={RULES_VERSION}
        summary={
          <dl className="grid gap-3 sm:grid-cols-2">
            {[
              ['Organiser', 'Fundex Global Pty Ltd (Fund’ex), Melbourne, Australia'],
              ['Event', 'Beyond the Prompt 2027: a free, online, international, skill-judged AI & automation hackathon. There is no element of chance.'],
              ['Competition period', '23 Jan 2027 00:00 UTC to 25 Jan 2027 00:00 UTC (11:00 AEDT Sat 23 Jan to 11:00 AEDT Mon 25 Jan)'],
              ['Judging and results', 'Judging 25–27 Jan 2027 · provisional results 28 Jan 2027'],
              ['Entry fee', 'Free'],
              ['Contact', EMAIL],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-teal-700">{k}</dt>
                <dd className="mt-1 text-slate-800">{v}</dd>
              </div>
            ))}
          </dl>
        }
        sections={sections}
      />
    </div>
  );
}
