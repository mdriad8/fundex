import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AdMeasurementChoice from './hackathon/AdMeasurementChoice';
import ApplicationForm from './hackathon/ApplicationForm';
import { EventBar, Meta, PageHero, Tag } from './hackathon/Layout';
import { CONTACT_EMAIL, forms } from './hackathon/applications';
import { trackRegistration } from './hackathon/metaPixel';

const linkCls = 'font-semibold text-teal-800 underline';

const facts = [
  ['When', '23–25 Jan 2027 · 48 hours'],
  ['Where', 'Online, from anywhere'],
  ['Entry', 'Free · 18+'],
  ['Teams', '1–4 people'],
];

function Done({ reference }: { reference: string }) {
  return (
    <>
      <h3 className="mt-4 font-display text-3xl font-black uppercase tracking-tight text-slate-900">You’re registered</h3>
      <p className="mt-3 text-lg text-slate-700">
        Your reference is <span className="font-mono font-bold text-slate-900">{reference}</span>. Please keep it: we don’t send an automatic confirmation email yet, and we’ll use this reference if you contact us.
      </p>
      <ol className="mt-6 list-decimal space-y-2 pl-6 text-slate-700">
        <li>Team matching rounds run on 4, 11 and 18 January. If you asked for matching, we’ll email you then.</li>
        <li>Registration closes and teams lock on Wednesday 20 January (12:00 UTC). Every teammate registers individually.</li>
        <li>Hacking starts on Saturday 23 January at 00:00 UTC (11:00 AEDT in Melbourne). Submissions close 48 hours later.</li>
      </ol>
      <p className="mt-6 text-slate-700">
        Questions? Email <a href={`mailto:${CONTACT_EMAIL}`} className={linkCls}>{CONTACT_EMAIL}</a>.
      </p>
      <Link to="/hackathon/rules" className="mt-6 mr-6 inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wider text-teal-700 hover:text-teal-900">
        Read the rules <ArrowRight size={16} />
      </Link>
    </>
  );
}

export default function HackathonRegister() {
  const def = forms.registration;
  return (
    <div className="pt-16 sm:pt-20">
      <Meta path="/hackathon/register" />
      <EventBar />
      <PageHero crumb="Register" eyebrow="Registration is open" title="Register free" intro={<p>{def.short} Beginners, designers and no-code builders welcome.</p>}>
        <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-teal-300/30 bg-teal-300/20 sm:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-[#03121a] px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">{k}</dt>
              <dd className="mt-1 font-mono text-sm font-bold text-slate-100">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>
      <section className="hk-paper px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="form-title">
        <div className="mx-auto max-w-4xl">
          <Tag>Register</Tag>
          <h2 id="form-title" className="font-display text-3xl font-black uppercase tracking-tight text-slate-900 sm:text-5xl">Join Beyond the Prompt</h2>
          <p className="mt-4 text-lg text-slate-600">{def.intro} Fields marked * are required.</p>
          <p className="mt-3 mb-10 text-slate-600">
            To compete for prizes, your team needs at least one contributing member who lives in Australia. No Australian teammate yet? Ask for matching below, or enter as a Showcase entry for judge feedback and certificates.
          </p>
          <ApplicationForm
            def={def}
            submitLabel="Register"
            consentIntro={
              <p>
                Before you register, please read the <Link to="/hackathon/rules" target="_blank" className={linkCls}>Official Rules</Link> (including the{' '}
                <Link to="/hackathon/rules#conduct" target="_blank" className={linkCls}>Code of Conduct</Link>) and the{' '}
                <Link to="/hackathon/privacy" target="_blank" className={linkCls}>Privacy Notice</Link>.
              </p>
            }
            notice={
              <p className="mt-1">
                Fundex Global Pty Ltd (Fund&rsquo;ex) collects these details to register you for Beyond the Prompt 2027, check eligibility, match teams and contact you about the event. They are stored in Fund&rsquo;ex&rsquo;s Google Workspace, which may hold data outside Australia. We never sell your details or share them with sponsors. If you allow it, Meta cookies also tell us whether our ads lead to registrations; we never send Meta your name, email or answers. You can ask to see, correct or delete them at any time by emailing{' '}
                <a href={`mailto:${CONTACT_EMAIL}?subject=Privacy`} className={linkCls}>{CONTACT_EMAIL}</a>. Full details in the{' '}
                <Link to="/hackathon/privacy" className={linkCls}>Privacy Notice</Link>.
              </p>
            }
            done={(ref) => <Done reference={ref} />}
            onSaved={trackRegistration}
          />
        </div>
      </section>
      <AdMeasurementChoice />
    </div>
  );
}
