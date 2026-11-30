/**
 * Beyond the Prompt 2027: website forms (participant Registration, plus Campus Ambassador, Club, Community, University and
 * Speaker applications).
 *
 * People fill these in on our website. On submit, the answers are posted in the background to a private
 * Google Form ("Beyond the Prompt 2027 - Website applications", owned by Nahid's Google account), which
 * stores them in the "Beyond the Prompt 2027 - Applications" Sheet and emails Nahid for each response.
 * Visitors never see the Google Form. Its question IDs are below; if a question is changed or recreated,
 * update the matching ID (open the form's viewform page and read FB_PUBLIC_LOAD_DATA_).
 */

export const GOOGLE_FORM = {
  action: 'https://docs.google.com/forms/d/e/1FAIpQLSe4S1X1h0Lu-AW1u-PQFzBeWrHldTF8NQcC4ywst7SWm4rt0w/formResponse',
  entries: {
    reference: 'entry.794643218',
    type: 'entry.1100338591',
    name: 'entry.891412096',
    email: 'entry.2057497821',
    place: 'entry.237351228',
    answers: 'entry.975409202',
  },
} as const;

export const REF_PREFIX: Record<FormKind, string> = {
  ambassador: 'AMB',
  club: 'CLB',
  community: 'COM',
  university: 'UNI',
  speaker: 'SPK',
  registration: 'REG',
};

/** Short reference shown to the applicant and stored with the response, e.g. BTP-AMB-7K2Q9X. */
export function makeReference(kind: FormKind, rand: () => number = Math.random): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(rand() * chars.length)];
  return `BTP-${REF_PREFIX[kind]}-${s}`;
}

/** Turn one answer into readable text for the Sheet. */
function show(v: unknown): string {
  if (v === true) return 'Yes';
  if (v === false || v === undefined || v === null) return 'No';
  if (Array.isArray(v)) return v.join('; ');
  return String(v).trim();
}

/** The form fields Google receives (as application/x-www-form-urlencoded). */
export function toGoogleFormData(def: FormDef, values: Record<string, unknown>, reference: string): URLSearchParams {
  const lines = allFields(def)
    .filter((f) => {
      if (f.type === 'checkbox') return true;
      const v = values[f.name];
      return Array.isArray(v) ? v.length > 0 : typeof v === 'string' && v.trim() !== '';
    })
    .map((f) => `${f.label.replace(/\s+/g, ' ')}: ${show(values[f.name])}`);
  const e = GOOGLE_FORM.entries;
  return new URLSearchParams({
    [e.reference]: reference,
    [e.type]: def.title,
    [e.name]: show(values.fullName),
    [e.email]: show(values.email),
    [e.place]: `${show(values.country)}, ${show(values.city)}`,
    [e.answers]: lines.join('\n'),
  });
}

export const CONTACT_EMAIL = 'nahid@fundexglobal.vc';

export type FieldType = 'text' | 'email' | 'url' | 'textarea' | 'select' | 'multi' | 'checkbox';

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  max?: number;
  min?: number;
  help?: string;
  placeholder?: string;
  options?: string[];
  /** Grid width on larger screens. */
  half?: boolean;
};

export type FormKind = 'ambassador' | 'club' | 'community' | 'university' | 'speaker' | 'registration';

export type FormDef = {
  kind: FormKind;
  title: string;
  short: string;
  intro: string;
  fields: Field[];
  /** Replaces the shared opening fields (name, email, place, ...). */
  start?: Field[];
  /** Replaces the shared consent block. Its first field must be named 'adult'. */
  end?: Field[];
};

const channels = ['LinkedIn', 'Instagram', 'Facebook', 'X / Twitter', 'WhatsApp or Telegram groups', 'Discord', 'University or club newsletter', 'In-person (classes, club meetings)', 'Other'];

/** Asked on every form. */
export const commonStart: Field[] = [
  { name: 'fullName', label: 'Full name', type: 'text', required: true, min: 2, max: 100, half: true },
  { name: 'email', label: 'Email', type: 'email', required: true, max: 254, half: true, help: 'Use your university or organisation email if you have one.' },
  { name: 'country', label: 'Country', type: 'text', required: true, max: 60, half: true },
  { name: 'city', label: 'City', type: 'text', required: true, max: 60, half: true },
  { name: 'timeZone', label: 'Time zone', type: 'text', max: 60, half: true, placeholder: 'e.g. GMT+6, AEDT' },
  { name: 'profileUrl', label: 'LinkedIn or public profile', type: 'url', max: 300, half: true, placeholder: 'https://' },
];

/** Consent block at the end of every form. */
export const commonEnd: Field[] = [
  { name: 'adult', label: 'I am 18 or older.', type: 'checkbox', required: true },
  { name: 'agreeConduct', label: 'I agree to follow the event rules and code of conduct.', type: 'checkbox', required: true },
  { name: 'agreePrivacy', label: 'I have read the collection notice below.', type: 'checkbox', required: true },
  { name: 'publicListing', label: 'Optional: you may list my name (or organisation) publicly if approved.', type: 'checkbox' },
  { name: 'logoUse', label: 'Optional: you may use my photo or our logo in event announcements, after I approve the wording.', type: 'checkbox' },
  { name: 'newsOptIn', label: 'Optional: send me news about future Fund’ex events.', type: 'checkbox' },
];

export const forms: Record<FormKind, FormDef> = {
  ambassador: {
    kind: 'ambassador',
    title: 'Campus Ambassador',
    short: 'Bring your campus into a global community of AI builders.',
    intro: 'For students, researchers, staff and club leaders at any university or college, anywhere in the world.',
    fields: [
      { name: 'institution', label: 'University or college', type: 'text', required: true, max: 120, half: true },
      { name: 'campus', label: 'Campus', type: 'text', max: 80, half: true },
      { name: 'role', label: 'Your role', type: 'select', required: true, half: true, options: ['Undergraduate student', 'Postgraduate student', 'PhD / research student', 'Researcher', 'Academic or staff', 'Club committee member', 'Other'] },
      { name: 'study', label: 'Field of study or department', type: 'text', max: 120, half: true },
      { name: 'affiliationUrl', label: 'A link that shows your affiliation', type: 'url', max: 300, help: 'Your club page, staff page, student society profile or similar. Helps us verify you quickly.', placeholder: 'https://' },
      { name: 'communities', label: 'Which communities can you genuinely reach?', type: 'textarea', required: true, min: 20, max: 800, help: 'Clubs, classes, societies, online groups. Approximate sizes help.' },
      { name: 'channels', label: 'Where would you share the event?', type: 'multi', required: true, options: channels },
      { name: 'languages', label: 'Languages you can share in', type: 'text', max: 120, half: true },
      { name: 'hours', label: 'Time you can give', type: 'select', required: true, half: true, options: ['About 1 hour a week', 'About 2 hours a week', 'More than 2 hours a week', 'Not sure yet'] },
      { name: 'experience', label: 'Any outreach or community experience?', type: 'textarea', max: 800 },
      { name: 'motivation', label: 'Why do you want to be a Campus Ambassador?', type: 'textarea', required: true, min: 20, max: 800 },
      { name: 'noAuthority', label: 'I understand that being a Campus Ambassador does not make me a representative of my university, and I won’t claim to speak for it.', type: 'checkbox', required: true },
    ],
  },
  club: {
    kind: 'club',
    title: 'Club Partner',
    short: 'For student clubs and societies at any university, anywhere.',
    intro: 'Official Club Partners share Beyond the Prompt with their members and are listed on our partner register once approved.',
    fields: [
      { name: 'clubName', label: 'Official club name', type: 'text', required: true, max: 120, half: true },
      { name: 'institution', label: 'University or college', type: 'text', required: true, max: 120, half: true },
      { name: 'clubUrl', label: 'Club website or social page', type: 'url', required: true, max: 300, half: true, placeholder: 'https://' },
      { name: 'clubEmail', label: 'Club email', type: 'email', max: 254, half: true },
      { name: 'role', label: 'Your role in the club', type: 'text', required: true, max: 80, half: true, placeholder: 'e.g. President, Events lead' },
      { name: 'members', label: 'Approximate members', type: 'text', max: 20, half: true },
      { name: 'contribution', label: 'What could your club do?', type: 'multi', required: true, options: ['Share a post with members', 'Newsletter or announcement', 'Run a team-forming session', 'Host an info session', 'Suggest mentors or speakers', 'Other'] },
      { name: 'channels', label: 'Your main channels', type: 'multi', options: channels },
      { name: 'notes', label: 'Anything else?', type: 'textarea', max: 800 },
      { name: 'authorised', label: 'I am authorised to apply on behalf of this club.', type: 'checkbox', required: true },
    ],
  },
  community: {
    kind: 'community',
    title: 'Community Partner',
    short: 'For developer groups, AI communities, meetups and nonprofits.',
    intro: 'Community Partners bring their members into Beyond the Prompt and are recognised on our partner register.',
    fields: [
      { name: 'communityName', label: 'Community name', type: 'text', required: true, max: 120, half: true },
      { name: 'communityType', label: 'Type', type: 'select', required: true, half: true, options: ['Developer group (GDG, meetup)', 'AI or data community', 'Online community (Discord, Slack)', 'Nonprofit or NGO', 'Professional association', 'Other'] },
      { name: 'communityUrl', label: 'Website or main page', type: 'url', required: true, max: 300, half: true, placeholder: 'https://' },
      { name: 'role', label: 'Your role', type: 'text', required: true, max: 80, half: true },
      { name: 'audience', label: 'Countries and audience you serve', type: 'text', required: true, max: 200 },
      { name: 'reach', label: 'Channels and approximate reach', type: 'textarea', required: true, min: 10, max: 800 },
      { name: 'collaboration', label: 'How would you like to collaborate?', type: 'textarea', required: true, min: 20, max: 800 },
      { name: 'fees', label: 'Does working with you involve any fees?', type: 'select', required: true, half: true, options: ['No', 'Yes', 'Not sure'] },
    ],
  },
  university: {
    kind: 'university',
    title: 'University Partner',
    short: 'For universities, faculties, centres and startup hubs.',
    intro: 'University Partners give one real contribution, such as a venue, official promotion, a University Representative, speakers or mentors. Partnership is confirmed in writing by an authorised person.',
    fields: [
      { name: 'institution', label: 'University', type: 'text', required: true, max: 120, half: true },
      { name: 'department', label: 'Faculty, centre or department', type: 'text', required: true, max: 120, half: true },
      { name: 'title', label: 'Your title', type: 'text', required: true, max: 100, half: true },
      { name: 'institutionalEmail', label: 'Institutional email', type: 'email', required: true, max: 254, half: true },
      { name: 'support', label: 'Support you could offer', type: 'multi', required: true, options: ['Venue for the in-person day (Melbourne, Sun 24 Jan)', 'Official promotion (website, newsletter, channels)', 'A University Representative to open or join the panel', 'Speakers', 'Mentors or judges', 'AV or streaming support', 'Other'] },
      { name: 'venueDetails', label: 'If offering a venue: address, capacity, Sunday hours, AV, Wi-Fi, accessibility, cost or waiver', type: 'textarea', max: 1500 },
      { name: 'approver', label: 'Who approves this partnership, and by when?', type: 'text', max: 200 },
      { name: 'notes', label: 'Anything else?', type: 'textarea', max: 800 },
      { name: 'authorised', label: 'I am authorised to discuss a partnership on behalf of this institution, or I will involve the person who is.', type: 'checkbox', required: true },
    ],
  },
  speaker: {
    kind: 'speaker',
    title: 'Speaker',
    short: 'Talk at the online day (Sat 23 Jan) or in person in Melbourne (Sun 24 Jan).',
    intro: 'Practical talks, workshops and panel spots on AI and automation. Streamed and recorded for every participant.',
    fields: [
      { name: 'organisation', label: 'Organisation', type: 'text', required: true, max: 120, half: true },
      { name: 'jobTitle', label: 'Your title', type: 'text', required: true, max: 100, half: true },
      { name: 'format', label: 'Where would you speak?', type: 'select', required: true, half: true, options: ['Online (Sat 23 Jan)', 'In person in Melbourne (Sun 24 Jan)', 'Either'] },
      { name: 'sessionType', label: 'Session type', type: 'select', required: true, half: true, options: ['Talk (20–30 min)', 'Workshop (40 min)', 'Panel', 'Open to suggestions'] },
      { name: 'sessionTitle', label: 'Session title', type: 'text', required: true, max: 100 },
      { name: 'abstract', label: 'Abstract (100–150 words)', type: 'textarea', required: true, min: 100, max: 1500 },
      { name: 'outcomes', label: 'Three things attendees can do afterwards', type: 'textarea', required: true, min: 20, max: 800 },
      { name: 'audience', label: 'Who is it for?', type: 'select', half: true, options: ['Beginners', 'Intermediate', 'Advanced', 'Everyone'] },
      { name: 'sampleUrl', label: 'A previous talk (optional)', type: 'url', max: 300, half: true, placeholder: 'https://' },
      { name: 'recordingOk', label: 'I agree to my session being recorded and published on Fund’ex channels.', type: 'checkbox', required: true },
    ],
  },
  registration: {
    kind: 'registration',
    title: 'Registration',
    short: 'Register for the free 48-hour AI & automation hackathon, 23–25 January 2027.',
    intro: 'Open to everyone aged 18+, anywhere in the world. Beginners and no-code builders are welcome. About three minutes.',
    start: [
      { name: 'fullName', label: 'Full name', type: 'text', required: true, min: 2, max: 100, half: true },
      { name: 'email', label: 'Email', type: 'email', required: true, max: 254, half: true, help: 'We send every event update to this address.' },
      { name: 'country', label: 'Country you live in', type: 'text', required: true, max: 60, half: true },
      { name: 'city', label: 'City', type: 'text', required: true, max: 60, half: true },
      { name: 'livesInAustralia', label: 'Do you ordinarily live in Australia?', type: 'select', required: true, half: true, options: ['Yes', 'No'], help: 'Every prize team needs at least one contributing member who lives in Australia.' },
      { name: 'timeZone', label: 'Time zone', type: 'text', max: 60, half: true, placeholder: 'e.g. AEDT, GMT+6, UTC−5' },
    ],
    fields: [
      { name: 'background', label: 'Your background', type: 'multi', required: true, options: ['Student', 'Developer / engineer', 'Designer', 'Researcher', 'Professional (other field)', 'Entrepreneur / founder', 'Self-taught', 'Other'] },
      { name: 'experience', label: 'Hands-on software or automation building experience', type: 'select', required: true, half: true, options: ['0–3 months', '4–12 months', '13–36 months', 'More than 36 months'], help: '12 months or less counts towards the Best Beginner-Led Team award.' },
      { name: 'profileUrl', label: 'GitHub, LinkedIn or portfolio', type: 'url', max: 300, half: true, placeholder: 'https://' },
      { name: 'skills', label: 'Skills you can bring', type: 'multi', options: ['Coding', 'AI / ML', 'No-code automation', 'Design / UX', 'Research / domain knowledge', 'Presenting'] },
      { name: 'teamStatus', label: 'Team status', type: 'select', required: true, options: ['I have a full team that includes someone living in Australia', 'I have a partial team', 'Please match me with a team', 'Solo (I live in Australia)', 'Showcase entry (no Australian member, no cash prize)'] },
      { name: 'matching', label: 'Team matching', type: 'select', options: ['I live in Australia and I’m happy to team up with international participants', 'I live in Australia and prefer teammates in Australia', 'I live outside Australia: please match me with an Australian teammate', 'I don’t need team matching'], help: 'Matching rounds run on 4, 11 and 18 January. Requests close on Sun 17 January (23:59 UTC).' },
      { name: 'teamDetails', label: 'Team name and teammates’ emails', type: 'text', max: 400, help: 'Every teammate also registers individually.' },
      { name: 'interest', label: 'Field of interest', type: 'select', half: true, options: ['Health & Wellbeing', 'Learning, Work & Opportunity', 'Climate, Energy & Resilience', 'Trust, Safety & Information', 'Communities, Access & Inclusion', 'Other / Open Innovation', 'Not sure yet'], help: 'For orientation and team matching only. There are no separate field prizes.' },
      { name: 'heardFrom', label: 'How did you hear about us?', type: 'select', required: true, half: true, options: ['LinkedIn', 'Instagram', 'Facebook', 'X / Twitter', 'University club or society', 'Campus Ambassador', 'University, lecturer or newsletter', 'Community group (Discord, Slack, WhatsApp, Telegram)', 'Friend or colleague', 'Event listing website', 'Email from Fund’ex', 'Other'] },
      { name: 'referrer', label: 'Club, society or ambassador who told you', type: 'text', max: 120, help: 'So we can thank the club or person who shared the event.' },
      { name: 'accessibility', label: 'Accessibility or participation needs', type: 'textarea', max: 800, help: 'Tell us what would help you take part. Please don’t include medical details.' },
    ],
    end: [
      { name: 'adult', label: 'I will be 18 or older on 23 January 2027.', type: 'checkbox', required: true },
      { name: 'acceptRules', label: 'I have read the Official Rules (including the Code of Conduct) and the Privacy Notice, I meet the eligibility requirements, and I accept the Official Rules.', type: 'checkbox', required: true },
      { name: 'matchingConsent', label: 'Optional: share my preferred name, skills, time zone and interests with potential teammates for team matching.', type: 'checkbox' },
      { name: 'showcaseInterest', label: 'Optional: I’m interested in having my project considered for the public showcase. You will ask me separately before publishing anything.', type: 'checkbox' },
      { name: 'recordingOk', label: 'Optional: I agree to appear in recordings of live sessions I join.', type: 'checkbox' },
      { name: 'newsOptIn', label: 'Optional: email me about future Fund’ex events. I can unsubscribe at any time.', type: 'checkbox' },
    ],
  },
};

export const allFields = (def: FormDef): Field[] => [...(def.start ?? commonStart), ...def.fields, ...(def.end ?? commonEnd)];

/** Client-side check mirroring the receiver. Returns field -> message. */
export function validate(def: FormDef, values: Record<string, unknown>): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const f of allFields(def)) {
    const v = values[f.name];
    if (f.type === 'checkbox') {
      if (f.required && v !== true) errors[f.name] = 'Please tick this box to continue.';
      continue;
    }
    if (f.type === 'multi') {
      const arr = Array.isArray(v) ? v : [];
      if (f.required && arr.length === 0) errors[f.name] = 'Please choose at least one.';
      continue;
    }
    const s = typeof v === 'string' ? v.trim() : '';
    if (!s) {
      if (f.required) errors[f.name] = 'This field is required.';
      continue;
    }
    if (f.max && s.length > f.max) errors[f.name] = `Please keep this under ${f.max} characters.`;
    else if (f.min && s.length < f.min) errors[f.name] = `Please write at least ${f.min} characters.`;
    else if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) errors[f.name] = 'Please enter a valid email address.';
    else if (f.type === 'url' && !/^https?:\/\/\S+\.\S+/i.test(s)) errors[f.name] = 'Please enter a full link starting with https://';
    else if (f.type === 'select' && f.options && !f.options.includes(s)) errors[f.name] = 'Please choose an option.';
  }
  return errors;
}
