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

export type MediaPartner = Base & { blurb: string; tile: 'dark' | 'light' };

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

/** `org` is left out when the judge asked for a credit without their employer. */
export type Judge = Base & { role: string; org?: string };

/** One of a team member's current roles, shown as a badge. `kind` only picks the icon. */
export type RoleBadge = { title: string; org: string; kind: 'venture' | 'shop' | 'data' | 'research' | 'voice' | 'teach' };

export type TeamMember = Base & {
  role: string;
  bio?: string;
  location?: string;
  owns?: string[];
  /** Current roles, as written on their own LinkedIn profile. */
  titles?: RoleBadge[];
  linkedin?: string;
};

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
    slug: 'swinburne-innovation-studio',
    name: 'Swinburne Innovation Studio',
    title: 'Prize Partner (Swinburne Innovation Studio Prize)',
    kind: 'supporting',
    does: 'From idea to investment, Swinburne Innovation Studio backs the entrepreneur in you to explore ideas, solve real-world challenges and turn innovative thinking into successful ventures.',
    gives: 'The Swinburne Innovation Studio Prize, awarded by our judges.',
    access: 'The winner is announced with the results on 28 January.',
    graphic: '/hackathon/announce/swinburne-innovation-studio.jpg',
    image: '/hackathon/partners/swinburne-innovation-studio.png',
    alt: 'Swinburne University of Technology Innovation Studio logo',
    link: 'https://www.swinburne.edu.au/research/platforms-initiatives/innovation-studio/',
    tile: 'dark',
    // Jenny Bevis (Senior Coordinator, Innovation Programs) supplied the prize name, one-liner, logos and brand guide for our marketing (email 17 Dec). Reversed logo used on the dark tile as supplied. Welcome post live 17 Dec; Nahid approved listing 17 Dec.
    consent: { date: '2026-12-17', source: 'Jenny Bevis, Swinburne Innovation Studio, email 17 Dec (name, one-liner, logos supplied for marketing); Nahid approved listing 17 Dec', image: true },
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
  {
    slug: 'agentboxd',
    name: 'Agentboxd',
    title: 'In-kind Sponsor (Agent Inboxes)',
    kind: 'in-kind',
    does: 'Gives an AI agent its own email inbox, so it can answer support requests, chase invoices or book appointments.',
    gives: '30 days of the Builder plan, free, for every participant. The best agent with its own inbox wins 6 months of the Team plan.',
    access: 'Access details are in the starter kit sent to registered teams. The Agentboxd team is on hand by email and Discord over the build weekend.',
    graphic: '/hackathon/announce/agentboxd.jpg',
    alt: 'Agentboxd logo',
    link: 'https://agentboxd.com',
    tile: 'dark',
    // Frederic asked to be named In-kind Sponsor on the event page and in the starter kit (email 4 Dec). Welcome post live 5 Dec. Logo file not yet in the repo, so the tile shows the name.
    consent: { date: '2026-12-04', source: 'Frederic, Agentboxd, email 4 Dec (asked to be named In-kind Sponsor on the event page); Nahid approved listing 10 Dec', image: true },
  },
  {
    slug: 'sukha',
    name: 'Sukha',
    title: 'In-kind Sponsor (Focus App)',
    kind: 'in-kind',
    does: 'The flow-state app for focused work.',
    gives: 'A free 3-day Sukha trial for every participant, which covers the whole build, and lifetime memberships for every member of the winning team.',
    access: 'The trial is in the starter kit sent to registered teams. The winning team is sent its memberships after results are announced on 28 January.',
    graphic: '/hackathon/announce/sukha.jpg',
    alt: 'Sukha logo',
    link: 'https://www.thesukha.co',
    tile: 'dark',
    // Steven Puri offered the trial and memberships (email 4 Dec); our reply the same day said Sukha would be listed here as an In-kind Sponsor. Welcome post live 5 Dec. Logo requested, not yet received, so the tile shows the name.
    consent: { date: '2026-12-04', source: 'Steven Puri, Sukha, email 4 Dec (in-kind offer; event-page listing confirmed to him 4 and 5 Dec); Nahid approved listing 10 Dec', image: true },
  },
  {
    slug: 'tin-computer',
    name: 'Tin Computer',
    title: 'In-kind Sponsor (AI Growth Team)',
    kind: 'in-kind',
    does: 'An AI marketing agency for B2B startups that runs growth experiments and shows which ones bring customers.',
    gives: 'US$300 in Tin credits each for the first 100 participants who claim.',
    access: 'Claim on Tin’s page for this event, linked in the starter kit sent to registered participants. First 100 claims only.',
    graphic: '/hackathon/announce/tin-computer.jpg',
    image: '/hackathon/partners/tin-computer.png',
    alt: 'Tin Computer logo',
    link: 'https://tin.computer',
    tile: 'dark',
    // Emre Sarbak (co-founder) offered the credits, sent the claim page and logo, and asked for the listing to link to tin.computer (email 16 Dec). Nahid approved the graphic, post and listing 17 Dec.
    consent: { date: '2026-12-16', source: 'Emre Sarbak, Tin Computer, email 16 Dec (credits, logo, listing linking to tin.computer); Nahid approved listing 17 Dec', image: true },
  },
  {
    slug: 'prelint',
    name: 'Prelint',
    title: 'In-kind Sponsor (AI Code Review)',
    kind: 'in-kind',
    does: 'Reviews every pull request for the product decisions inside it, so nothing ships that nobody approved.',
    gives: 'US$250 in Prelint credits for every team, and US$2,000 in credits for the winning team that builds with Prelint.',
    access: 'How to claim the credits is in the starter kit sent to registered teams. The winning team that used Prelint is sent its credits after results are announced on 28 January.',
    graphic: '/hackathon/announce/prelint.jpg',
    alt: 'Prelint',
    link: 'https://www.prelint.com',
    tile: 'dark',
    // Marcin Zielinski confirmed the credits in writing (email 16 Dec). Logo not supplied yet, so the tile shows the name; add image when it arrives. Nahid approved the graphic, post and listing 17 Dec.
    consent: { date: '2026-12-16', source: 'Marcin Zielinski, Prelint, email 16 Dec (credits confirmed); Nahid approved listing 17 Dec', image: false },
  },
  {
    slug: 'sendsheep',
    name: 'SendSheep',
    title: 'In-kind Sponsor (Support Inbox & Send API)',
    kind: 'in-kind',
    does: 'One support inbox and a send API for all your products.',
    gives: 'SendSheep Builder free for 3 months for every participant: unlimited domains, 25,000 emails a month, no card needed. Winners get Builder free for 1 year.',
    access: 'The claim link is in the starter kit sent to registered teams. Winners are sent a private code after results are announced on 28 January.',
    image: '/hackathon/partners/sendsheep.webp',
    alt: 'SendSheep logo',
    link: 'https://sendsheep.net',
    tile: 'dark',
    // Gonçalo Henriques offered the plans and supplied the wording, claim link and logo pack (emails 22 and 23 Dec). Gonçalo checked this listing and OK'd it by email 25 Dec. Logo is the dark-background version from their pack, on this tile's colour. Nahid approved listing 24 Dec.
    consent: { date: '2026-12-23', source: 'Gonçalo Henriques, SendSheep, emails 22 and 23 Dec (offer, wording and logo supplied for the sponsor listing) and 25 Dec (listing OK); Nahid approved listing 24 Dec', image: true },
  },
];

/** Media partners cover the event. They give builders no tool, so they are listed apart from the builder stack. */
export const mediaPartners: MediaPartner[] = [
  {
    slug: 'web4-club',
    name: 'Web4 Club',
    blurb: 'An AI and technology media platform.',
    image: '/hackathon/partners/web4-club.webp',
    alt: 'Web4 Club logo',
    link: 'https://aiweb4.club/en',
    tile: 'light',
    // Saman asked for the logo on this page in return for an article (emails 23 Dec). They confirmed the title, wording and link and sent the logos 24 Dec. Nahid approved listing 24 Dec.
    consent: { date: '2026-12-24', source: 'Saman, Web4 Club, emails 23 and 24 Dec (logo, title, wording and link confirmed); Nahid approved listing 24 Dec', image: true },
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
  {
    slug: 'ieee-cs-muet',
    name: 'IEEE Computer Society MUET Student Branch Chapter',
    institution: 'Mehran University of Engineering and Technology, Jamshoro',
    country: 'Pakistan',
    blurb: 'A student-led tech community helping students grow in computing through workshops, competitions and hands-on activities.',
    image: '/hackathon/partners/ieee-cs-muet.png',
    alt: 'IEEE Computer Society MUET Student Branch Chapter logo',
    link: 'https://www.linkedin.com/company/ieee-cs-muet-student-branch',
    graphic: '/hackathon/announce/ieee-cs-muet.jpg',
    tile: 'dark',
    // Email 11 Dec (chapter inbox): logos and description sent, happy to be tagged and to share with members. White logo made from their black-and-white file. Announced 11 Dec; told the same day they'd be added here.
    consent: { date: '2026-12-11', source: 'IEEE CS MUET chapter email 11 Dec (logos, description and tagging OK); announced 11 Dec', image: true },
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
  {
    slug: 'istiak-ahmmed-bishal',
    name: 'Istiak Ahmmed Bishal',
    institution: 'BRAC University',
    country: 'Bangladesh',
    image: '/hackathon/people/istiak-ahmmed-bishal.jpg',
    alt: 'Istiak Ahmmed Bishal',
    // Applied by Instagram DM 1 Dec and sent his photos and bio for the public ambassador post, which went out 4 Dec.
    consent: { date: '2026-12-01', source: 'Instagram DM 1 Dec (photos and bio sent for the public ambassador post, live 4 Dec)', image: true },
  },
  {
    slug: 'diego-alfonso-tejera',
    name: 'Diego Alfonso Tejera',
    institution: 'Cornell University',
    country: 'USA',
    image: '/hackathon/people/diego-alfonso-tejera.jpg',
    alt: 'Diego Alfonso Tejera',
    link: 'https://www.linkedin.com/in/diegoalfonsotejera',
    // Form: public listing yes, photo after approving the wording. Email 10 Dec: headshot attached, wording approved, LinkedIn given for tagging.
    consent: { date: '2026-12-10', source: 'Ambassador form (public listing: yes); email 10 Dec (headshot sent, wording approved)', image: true },
  },
  {
    slug: 'abderrahmane-meiloud',
    name: 'Abderrahmane Meiloud',
    institution: 'SupNum',
    country: 'Mauritania',
    image: '/hackathon/people/abderrahmane-meiloud.jpg',
    alt: 'Abderrahmane Meiloud',
    // Form: public listing yes, photo after approving the wording. Email 11 Dec: caption approved and photo sent for the announcement (live 11 Dec).
    consent: { date: '2026-12-11', source: 'Ambassador form (public listing: yes); email 11 Dec (caption approved, photo sent)', image: true },
  },
  {
    slug: 'shahadot-hossain',
    name: 'Shahadot Hossain',
    institution: 'Green University of Bangladesh',
    country: 'Bangladesh',
    // Form: public listing yes, photo yes. No photo received yet.
    consent: { date: '2026-12-02', source: 'Ambassador form (public listing: yes, photo: yes); no photo received yet', image: false },
  },
];

/** Confirmed speakers only. Manasa (applied) and Scott (meeting 3 Dec) go here once confirmed with bio + photo. */
export const speakers: Speaker[] = [];

/** Judges panel: announced by mid-December, as promised to applicants. */
export const judges: Judge[] = [
  {
    slug: 'preet-chokshi',
    name: 'Preet Chokshi',
    // Credit as agreed with him by email 1 Dec (replaces the 23 Nov wording).
    role: 'CTO, Vedix and Founding Engineer, Ownexa',
    image: '/hackathon/people/preet-chokshi.jpg',
    alt: 'Preet Chokshi',
    consent: { date: '2026-11-23', source: 'Email 23 Nov (credit and headshot sent); credit updated by email 1 Dec; announced publicly', image: true },
  },
  {
    slug: 'aishwarya-jagadish',
    name: 'Aishwarya Jagadish',
    role: 'Software Engineer',
    org: 'Keck School of Medicine of USC',
    image: '/hackathon/people/aishwarya-jagadish.jpg',
    alt: 'Aishwarya Jagadish',
    consent: { date: '2026-11-30', source: 'Email (title, headshot and bio sent for the announcement); announced publicly', image: true },
  },
  {
    slug: 'roja-malligarjunan',
    name: 'Roja Malligarjunan',
    role: 'BIM Client Information Manager',
    org: 'Amazon Web Services (AWS)',
    // Announced publicly 2 Dec with this credit; she replied 3 Dec that she would reshare. Her own headshot is still to come, so no photo here yet.
    consent: { date: '2026-12-03', source: 'Email 3 Dec (will reshare the announcement; judging in a personal capacity; headshot to follow)', image: false },
  },
  {
    slug: 'aakash-shah',
    name: 'Aakash Shah',
    role: 'Senior AI Engineer, Cloud R&D',
    org: 'Medtronic MiniMed',
    // Announced publicly 2 Dec with this credit. He has not sent a headshot himself, so no photo here yet.
    consent: { date: '2026-12-02', source: 'Confirmed as judge by email; announced publicly 2 Dec with this credit', image: false },
  },
  {
    slug: 'kavya-tolety',
    name: 'Kavya Tolety',
    role: 'Software Engineer',
    // She confirmed her employer for the credit (email 11 Dec).
    org: 'International Cellars',
    // Her own headshot (emailed 6 Dec) is not in the repo yet, so no photo here yet.
    consent: { date: '2026-12-06', source: 'Email 6 Dec (bio and headshot sent, will reshare the announcement); employer confirmed 11 Dec', image: false },
  },
  {
    slug: 'puneet-arora',
    name: 'Puneet Arora',
    role: 'Cofounder & CEO',
    org: 'EkLine',
    image: '/hackathon/people/puneet-arora.jpg',
    alt: 'Puneet Arora',
    consent: { date: '2026-12-03', source: 'Email 3 Dec (credit line and headshot sent)', image: true },
  },
  {
    slug: 'navneet-magotra',
    name: 'Navneet Magotra',
    role: 'Senior Manager, AI Ecosystems Product',
    org: 'Lenovo',
    image: '/hackathon/people/navneet-magotra.jpg',
    alt: 'Navneet Magotra',
    consent: { date: '2026-12-03', source: 'Email 3 Dec (credit line and headshot sent)', image: true },
  },
  {
    slug: 'sai-santhosh-polagani',
    name: 'Sai Santhosh Polagani',
    // He asked for this credit with no employer named.
    role: 'Independent AI Researcher',
    image: '/hackathon/people/sai-santhosh-polagani.jpg',
    alt: 'Sai Santhosh Polagani',
    consent: { date: '2026-12-05', source: 'Email 5 Dec (credit approved: "Independent AI Researcher looks fine"; headshot sent)', image: true },
  },
  {
    slug: 'niyaz-amanullah',
    name: 'Niyaz Amanullah',
    role: 'Engineering Leader, Consumer Wearables',
    // He sent the role line and headshot (email 11 Dec). Meta added on Nahid's call (11 Dec), matching the announcement; Niyaz was told the same day we'll remove it if he prefers. Judging in a personal capacity.
    org: 'Meta',
    image: '/hackathon/people/niyaz-amanullah.jpg',
    alt: 'Niyaz Amanullah',
    consent: { date: '2026-12-11', source: 'Email 11 Dec (credit line and headshot sent); company added 11 Dec with an offer to remove it; announced 11 Dec', image: true },
  },
];

export const team: TeamMember[] = [
  {
    slug: 'nahid-tanjum',
    name: 'Nahid Tanjum',
    role: 'Director, Fund’ex · Event lead',
    bio: 'Leads Beyond the Prompt from Melbourne: the event strategy, partnerships and delivery, including the partnerships with n8n, Lovable and university clubs for the 2027 edition.',
    location: 'Melbourne, Australia',
    owns: ['Sponsors and partnerships', 'Speakers and the judging panel', 'Campus Ambassadors and club partners'],
    link: 'mailto:nahid@fundexglobal.vc',
    linkedin: 'https://www.linkedin.com/in/nahidtanjum/',
    image: '/hackathon/people/nahid-tanjum.webp',
    alt: 'Nahid Tanjum, organiser of Beyond the Prompt',
    // Titles as on his LinkedIn profile, read 25 Dec 2026.
    titles: [
      { kind: 'venture', title: 'Founder & Director', org: 'Fund’ex (Fundex Global Pty Ltd)' },
      { kind: 'shop', title: 'Founder & CEO', org: 'Baazar, AI-run online grocery' },
      { kind: 'data', title: 'Data Scientist', org: 'Ryan Watson Consulting' },
      { kind: 'research', title: 'AI & ML Researcher', org: 'Swinburne University of Technology' },
      { kind: 'voice', title: 'HDR Candidate Representative', org: 'Swinburne Higher Degrees by Research Committee' },
      { kind: 'teach', title: 'Sessional Teaching Assistant', org: 'Swinburne University of Technology' },
    ],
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
