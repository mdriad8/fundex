import { Link } from 'react-router-dom';
import { EventBar, Meta, PageHero } from './hackathon/Layout';
import { Bullets, LegalDoc, type LegalSection } from './hackathon/LegalDoc';

const EMAIL = 'nahid@fundexglobal.vc';
const VERSION = 'Version 1.2 · 31 December 2026';
const linkCls = 'font-semibold text-teal-800 underline';

const sections: LegalSection[] = [
  {
    id: 'who',
    title: '1. Who collects your information',
    clauses: [
      'Fundex Global Pty Ltd (Fund’ex), Melbourne, Victoria, Australia, organises Beyond the Prompt 2027. We collect limited information to run the event, communicate with participants, arrange teams, review projects and administer awards.',
      <>This notice covers the hackathon. Our general <Link to="/privacy" className={linkCls}>Fund’ex Privacy Policy</Link> covers everything else we do. We handle personal information consistently with the Australian Privacy Principles.</>,
    ],
  },
  {
    id: 'what',
    title: '2. What we collect',
    clauses: [
      'Depending on how you take part, we may collect:',
      <Bullets
        key="what"
        items={[
          'Your name and email address.',
          'Your country, city, time zone and whether you live in Australia (for scheduling, team matching and prize eligibility).',
          'Your background and self-declared building experience.',
          'Confirmation that you are at least 18.',
          'Your skills, interests, team preferences and optional team-matching details.',
          'Your team name and project submission.',
          'Optional profile links (for example GitHub or LinkedIn) and event usernames.',
          'Event messages, feedback and support requests.',
          'If you win: limited identity and payment details needed to verify eligibility and pay a prize.',
        ]}
      />,
      'If you ask for accessibility support, we collect information about the adjustments you need. Please don’t send medical diagnoses unless we ask for them through a private channel.',
      'We do not ask for a passport, government ID, date of birth, home address or payment details at registration.',
    ],
  },
  {
    id: 'why',
    title: '3. Why we collect it',
    clauses: [
      <Bullets
        key="why"
        items={[
          'To process registrations and confirm eligibility.',
          'To send the schedule, rules and event updates.',
          'To help participants find teams, where requested.',
          'To arrange optional mentoring and community activities.',
          'To receive, inspect and judge submissions.',
          'To investigate reported conduct or rule issues.',
          'To verify winners and pay prizes.',
          'To issue certificates and requested feedback.',
          'To produce aggregate, non-identifying event statistics (for example, registrations by country, or by the club that referred you).',
          'To measure our own advertising, only if you allow it.',
        ]}
      />,
      'We do not use your information for unrelated marketing unless you separately opt in.',
    ],
  },
  {
    id: 'required',
    title: '4. What is required',
    clauses: [
      'Fields marked as required on the registration form are needed to register you. Everything else is optional. If you don’t provide essential eligibility or contact details, we may not be able to register you or pay an award.',
    ],
  },
  {
    id: 'matching',
    title: '5. Team matching',
    clauses: [
      'Team matching is optional. If you opt in, we may share your preferred name, skills, time zone and interests with potential teammates. Your email or chosen contact handle is shared only for a team introduction you have agreed to.',
    ],
  },
  {
    id: 'services',
    title: '6. Services we use and overseas storage',
    clauses: [
      'We use Google Workspace (Google Forms, Sheets, Drive and Gmail) to manage registrations, submissions and email. The event website is hosted on Vercel. We may also use video-hosting, video-call and community-chat services for the event, and participants may choose their own tools for their projects. These services have their own terms and privacy policies.',
      'These providers may store or process information outside Australia, including in the United States and other countries where they operate. We choose established providers and limit who can access event records.',
      'To stop automated sign-ups, our website checks how many forms arrive from the same internet connection and whether an entry looks automated. For this it briefly uses your IP address in scrambled (hashed) form; we do not save the address with your registration. An entry that looks automated is marked for a person to check. The check never rejects an entry for how it looks.',
      'If you choose “Allow” on the registration page, we use the Meta Pixel, with cookies, to measure whether our Facebook and Instagram ads lead to registrations. Meta receives technical details such as your IP address, browser and the page visited, and the fact that a registration was completed. We do not send Meta your name, email or form answers. If you choose “No thanks”, the Pixel does not load. To change your choice, clear this site’s data in your browser.',
    ],
  },
  {
    id: 'access',
    title: '7. Who can see your information',
    clauses: [
      'Authorised Fund’ex organisers can access registration and administrative records as needed. Judges receive submitted project materials and the minimum team information needed to evaluate entries. Mentors receive only what they need for the sessions or questions they support.',
      'We never sell participant information, and we never give a participant mailing list to sponsors. Sponsors and partners receive aggregate numbers only.',
    ],
  },
  {
    id: 'publicity',
    title: '8. Marketing and publicity',
    clauses: [
      'Registering does not subscribe you to Fund’ex marketing. Optional email updates use a separate, unticked consent. Public use of your photo, identifiable recordings, interviews or project showcase needs an additional optional permission. Declining marketing or showcase permission never affects eligibility or judging.',
    ],
  },
  {
    id: 'ai',
    title: '9. AI use and automated decisions',
    clauses: [
      'Awards are decided by human judges. Automated tools may help with routine administration, but they never decide winners. We do not submit participant registration records, private source code or personal communications to public generative AI tools for model training.',
    ],
  },
  {
    id: 'retention',
    title: '10. Security and retention',
    clauses: [
      'We restrict access to administrative records, use reasonable account protections, and don’t publish private participant information.',
      'Ordinary registration, matching and administrative records are reviewed and deleted or de-identified by 12 May 2027, unless we need to keep them longer for a dispute, a legal obligation or another permitted purpose. Prize-payment and financial records may be kept longer where accounting or legal obligations require it. Showcase materials follow the separately agreed showcase terms.',
    ],
  },
  {
    id: 'rights',
    title: '11. Your choices and rights',
    clauses: [
      <>You can ask to access, correct or delete the information we hold about you, and withdraw optional marketing, team-matching or showcase consent at any time, by emailing <a href={`mailto:${EMAIL}?subject=Privacy`} className={linkCls}>{EMAIL}</a> with “Privacy” in the subject. Withdrawing information essential to running the competition may affect your participation.</>,
      <>If you’re not satisfied with our response, you can contact the Office of the Australian Information Commissioner (<a href="https://www.oaic.gov.au" className={linkCls} target="_blank" rel="noreferrer">oaic.gov.au</a>). Your rights may also depend on the law where you live.</>,
    ],
  },
  {
    id: 'children',
    title: '12. Under 18s',
    clauses: ['Beyond the Prompt is only for people aged 18 or older. We do not knowingly accept registrations from anyone under 18.'],
  },
  {
    id: 'contact',
    title: '13. Contact',
    clauses: [<>Fundex Global Pty Ltd, Melbourne, Victoria, Australia · <a href={`mailto:${EMAIL}?subject=Privacy`} className={linkCls}>{EMAIL}</a></>],
  },
];

export default function HackathonPrivacy() {
  return (
    <div className="pt-16 sm:pt-20">
      <Meta path="/hackathon/privacy" />
      <EventBar />
      <PageHero crumb="Privacy Notice" eyebrow={`Privacy · ${VERSION}`} title="Privacy Notice" intro={<p>What we collect when you register for Beyond the Prompt 2027, why, and who can see it.</p>} />
      <LegalDoc
        version={VERSION}
        summary={
          <p className="text-lg">
            <span className="font-semibold text-slate-900">In short:</span> we collect only what we need to run the event, we never ask for ID at registration, we never sell or hand your details to sponsors, and marketing and showcase use are always separate opt-ins. Read the full <Link to="/hackathon/rules" className={linkCls}>Official Rules</Link> too.
          </p>
        }
        sections={sections}
      />
    </div>
  );
}
