/**
 * Beyond the Prompt 2027: everyone shown on the website (partners, clubs, ambassadors, speakers, judges, team).
 *
 * HOW TO ADD SOMEONE
 * 1. Add one entry to the right list below.
 * 2. Put any photo or logo in /public/hackathon/people or /public/hackathon/partners and set `image`.
 * 3. Fill in `consent` with the date they agreed IN WRITING and where that agreement is (email thread, form ref).
 *    Entries without `consent.date` are never rendered (see `visible()`), so nothing can go public by accident.
 *
 * Rules: logos and photos only with written permission; no placeholder people; no prices or prize amounts here.
 */

export type Consent = {
  /** ISO date of the written OK. Leave undefined until it exists. */
  date?: string;
  /** Where the OK lives, e.g. "email thread with Vidar, 20 Nov" or "form BTP-AMB-H5K2FX". */
  source: string;
  /** May we show their photo/logo? Some people agree to a name-only listing. */
  image: boolean;
};

type Base = {
  /** URL-safe id, used for #anchors and share links. */
  slug: string;
  name: string;
  /** Path under /public, e.g. "/hackathon/partners/n8n.svg". */
  image?: string;
  /** Short alt text for the image. */
  alt?: string;
  link?: string;
  /** Approved announcement graphic they can download and post (in /public/hackathon/announce). */
  graphic?: string;
  consent: Consent;
};

export type Partner = Base & {
  /** Named title shown on the card. */
  title: string;
  kind: 'title' | 'official' | 'supporting' | 'in-kind';
  /** What the tool does (one line). */
  does: string;
  /** What builders get from this partner (one line, no amounts unless approved). */
  gives: string;
  /** How participants access it. */
  access: string;
  /** Logo is white/light and needs a dark tile, or dark and needs a light tile. */
  tile: 'dark' | 'light';
};

export type Club = Base & {
  institution: string;
  country: string;
  blurb?: string;
  tile: 'dark' | 'light';
};

export type Ambassador = Base & {
  institution: string;
  country: string;
};

export type Speaker = Base & {
  role: string;
  org: string;
  session?: string;
  overview?: string;
  when?: 'Sat 23 Jan · Online' | 'Sun 24 Jan · Melbourne';
};

export type Judge = Base & { role: string; org: string };

export type TeamMember = Base & { role: string; bio?: string; location?: string; owns?: string[] };

export const partners: Partner[] = [
  {
    slug: 'n8n',
    name: 'n8n',
    title: 'Official Automation Partner',
    kind: 'official',
    does: 'Open workflow automation: connect apps, APIs and AI models into working flows.',
    gives: '120 one-month n8n Cloud Pro licences for teams. Quantities are limited.',
    access: 'Allocation and redemption details are shared with registered teams before the start.',
    graphic: '/hackathon/announce/n8n.jpg',
    image: '/hackathon/partners/n8n.svg',
    alt: 'n8n logo',
    link: 'https://n8n.io',
    tile: 'dark',
    consent: { date: '2026-11-25', source: 'events@n8n.io thread (support confirmed; announced and tagged)', image: true },
  },
  {
    slug: 'lovable',
    name: 'Lovable',
    title: 'Official App-Building Partner',
    kind: 'official',
    does: 'Turn an idea into a working web app by describing it in plain English.',
    gives: '100 free Lovable credits for every participant.',
    access: 'Redemption details are shared with registered builders before the start.',
    graphic: '/hackathon/announce/lovable.jpg',
    image: '/hackathon/partners/lovable.png',
    alt: 'Lovable logo',
    link: 'https://lovable.dev',
    tile: 'dark',
    consent: { date: '2026-11-19', source: 'Lovable partnership, announced 19 Nov', image: true },
  },
  {
    slug: 'perfect-corp',
    name: 'Perfect Corp',
    title: 'Supporting Partner (YouCam API)',
    kind: 'in-kind',
    does: 'AI skin analysis, virtual makeup and image APIs that let your app see.',
    gives: '500 free YouCam API units for every participant.',
    access: 'Redemption details are shared with registered builders before the start.',
    graphic: '/hackathon/announce/perfect-corp.jpg',
    image: '/hackathon/partners/perfect-corp.svg',
    alt: 'Perfect Corp logo',
    link: 'https://www.perfectcorp.com/business/api',
    tile: 'light',
    // Agreed with Tony 23 Nov (cross-promotion part of the deal); Nahid approved publishing 2 Dec. Logo from perfectcorp.com.
    consent: { date: '2026-12-02', source: 'Tony, Perfect Corp, 23 Nov; Nahid approved listing 2 Dec', image: true },
  },
  {
    slug: 'codecrafters',
    name: 'CodeCrafters',
    title: 'In-kind Sponsor (Coding Challenges)',
    kind: 'in-kind',
    does: 'Coding challenges where you build real tools from scratch: your own Redis, Git, SQLite and more.',
    gives: 'CodeCrafters VIP membership for every member of the top three teams: 2 years for first place, 1 year for second and 6 months for third.',
    access: 'Winning teams are sent their memberships after results are announced on 28 January.',
    graphic: '/hackathon/announce/codecrafters.jpg',
    image: '/hackathon/partners/codecrafters.svg',
    alt: 'CodeCrafters logo',
    link: 'https://codecrafters.io',
    tile: 'dark',
    // Vencyr asked for the logo on the event page linking to codecrafters.io and supplied it (their Drive folder). Nahid approved adding it 7 Dec.
    consent: { date: '2026-12-05', source: 'Vencyr, CodeCrafters, email 5 Dec (logo on event page requested); Nahid approved listing 7 Dec', image: true },
  },
  {
    slug: 'actify-ai',
    name: 'Actify AI',
    title: 'In-kind Sponsor (AI Career Agent)',
    kind: 'in-kind',
    does: 'An AI career agent that finds matching jobs, tailors your resume and applies for you.',
    gives: 'Actify Pro, free forever, for the winning team, and 50% off for every participant.',
    access: 'The participant discount is in the starter kit sent to registered teams. The winning team is sent its access after results are announced on 28 January.',
    graphic: '/hackathon/announce/actify-ai.jpg',
    image: '/hackathon/partners/actify-ai.png',
    alt: 'Actify AI logo',
    link: 'https://actify-ai.com',
    tile: 'dark',
    // Ahmed confirmed the prize and sent the logo for the listing (email 9 Dec), then approved the announcement graphic and caption (10 Dec). Nahid approved adding it 10 Dec.
    consent: { date: '2026-12-09', source: 'Ahmed, Actify AI, email 9 Dec (prize and logo supplied for listing); graphic approved 10 Dec; Nahid approved listing 10 Dec', image: true },
  },
];

export const clubs: Club[] = [
  {
    slug: 'deakin-ddsc',
    name: 'Deakin Data Science Club',
    institution: 'Deakin University',
    country: 'Australia',
    blurb: 'A student-led community for data science, AI and technology: workshops, industry collaborations and hands-on projects.',
    image: '/hackathon/partners/ddsc.png',
    alt: 'Deakin Data Science Club logo',
    link: 'https://www.linkedin.com/company/deakindatascienceclub',
    graphic: '/hackathon/announce/deakin-ddsc.jpg',
    tile: 'dark',
    consent: { date: '2026-11-20', source: 'Vidar Lothe (Secretary), email 20 Nov: logos, blurb and handles sent', image: true },
  },
];

export const communities: Club[] = [];

export const universities: Club[] = [];

export const ambassadors: Ambassador[] = [
  {
    slug: 'sadia-rahman',
    name: 'Sadia Rahman',
    institution: 'TMSS Medical College',
    country: 'Bangladesh',
    // Form BTP-AMB-H5K2FX: public listing YES; photo only after she approves the wording and sends one.
    consent: { date: '2026-12-01', source: 'Form BTP-AMB-H5K2FX (public listing: yes)', image: false },
  },
];

/** Confirmed speakers only. Manasa (applied) and Scott (meeting 3 Dec) go here once confirmed with bio + photo. */
export const speakers: Speaker[] = [];

/** Judges panel: announced by mid-December, as promised to applicants. */
export const judges: Judge[] = [];

export const team: TeamMember[] = [
  {
    slug: 'nahid-tanjum',
    name: 'Nahid Tanjum',
    role: 'Director, Fund’ex · Event lead',
    bio: 'Leads Beyond the Prompt from Melbourne: the event strategy, partnerships and delivery, including the partnerships with n8n, Lovable and university clubs for the 2027 edition.',
    location: 'Melbourne, Australia',
    owns: ['Sponsors and partnerships', 'Speakers and the judging panel', 'Campus Ambassadors and club partners'],
    link: 'mailto:nahid@fundexglobal.vc',
    // Add image: '/hackathon/people/nahid.jpg' once the headshot is supplied.
    consent: { date: '2026-12-01', source: 'Organiser (self)', image: true },
  },
];

/** Only entries with a recorded written OK are ever shown. */
export function visible<T extends { consent: Consent }>(list: T[]): T[] {
  return list.filter((x) => Boolean(x.consent.date));
}

/** Show the image only when it exists AND permission covers images. */
export function imageOf(x: { image?: string; consent: Consent }): string | undefined {
  return x.consent.image ? x.image : undefined;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

/** LinkedIn share link for a page anchor, so people can reshare their own card. */
export function shareUrl(path: string, slug: string): string {
  const url = `https://www.fundexglobal.vc${path}#${slug}`;
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
}
