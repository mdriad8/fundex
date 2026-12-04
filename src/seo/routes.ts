/**
 * The single source of truth for every public URL on fundexglobal.vc: its title, description, breadcrumb,
 * social image and whether it belongs in the sitemap.
 *
 * - The build prerenders every route listed here to static HTML (scripts/prerender.mjs), so search engines and
 *   AI crawlers get the full page, metadata and structured data without running JavaScript.
 * - The sitemap is generated from this list, so a page is never in the sitemap without also being prerendered.
 * - A route missing from this list returns a real 404 on Vercel. Add new pages here.
 *
 * Copy rules: no prize or sponsor cash amounts, no people or partners without written consent (see people.ts),
 * and keep the confirmed online programme separate from the proposed Melbourne afternoon.
 */

export const SITE = 'https://www.fundexglobal.vc';
export const DEFAULT_IMAGE = '/og-image.png';
export const EVENT_IMAGE = '/hackathon/og.png';

export type Crumb = { name: string; path: string };

export type RouteMeta = {
  path: string;
  /** <title>: unique per page, ideally under ~60 characters. */
  title: string;
  /** Meta description: unique per page, roughly 120–160 characters. */
  description: string;
  /** Breadcrumb trail AFTER Home (the last item is this page). Empty for the home page. */
  crumbs: Crumb[];
  /** Social card image (path under /public). */
  image?: string;
  /** Listed in sitemap.xml and indexable. False only for utility pages. */
  index: boolean;
  /** Which structured data blocks the page carries (beyond WebPage + BreadcrumbList). */
  schema?: Array<'organization' | 'website' | 'hackathon' | 'conference' | 'team' | 'people'>;
};

const BTP: Crumb = { name: 'Beyond the Prompt 2027', path: '/hackathon' };

const corporate: RouteMeta[] = [
  {
    path: '/',
    title: 'Fund’ex | Strategy & Execution Partner for Founders',
    description:
      'Fundex Global (Fund’ex) is a Melbourne strategy and execution partner for founders: strategic advisory, business planning and pitch readiness, and partnerships.',
    crumbs: [],
    index: true,
    schema: ['organization', 'website'],
  },
  {
    path: '/services',
    title: 'Services: Strategy, Business Planning & Partnerships | Fund’ex',
    description:
      'What Fund’ex does for founders: strategic advisory, business plans and pitch materials, and commercial partnerships. Clear scope, hands-on execution, based in Melbourne.',
    crumbs: [{ name: 'Services', path: '/services' }],
    index: true,
  },
  {
    path: '/approach',
    title: 'How We Work With Founders | Fund’ex Approach',
    description:
      'How Fund’ex works with founders: discovery, a focused strategy and hands-on execution, with a small number of clients at a time so each gets real attention.',
    crumbs: [{ name: 'Approach', path: '/approach' }],
    index: true,
  },
  {
    path: '/about',
    title: 'About Fund’ex (Fundex Global Pty Ltd) | Melbourne',
    description:
      'About Fundex Global Pty Ltd (Fund’ex): a founder-led strategy and execution partner in Melbourne, founded in 2026, and organiser of the Beyond the Prompt AI hackathon.',
    crumbs: [{ name: 'About', path: '/about' }],
    index: true,
    schema: ['organization'],
  },
  {
    path: '/contact',
    title: 'Contact Fund’ex | Fundex Global, Melbourne',
    description:
      'Contact Fund’ex in Melbourne about strategic advisory, business planning or partnerships. Send a message and we reply by email. Hackathon questions welcome too.',
    crumbs: [{ name: 'Contact', path: '/contact' }],
    index: true,
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Fundex Global',
    description: 'How Fundex Global Pty Ltd collects, uses and protects personal information submitted through this website.',
    crumbs: [{ name: 'Privacy Policy', path: '/privacy' }],
    index: true,
  },
];

const hackathon: RouteMeta[] = [
  {
    path: '/hackathon',
    title: 'Beyond the Prompt 2027 | Free Online AI Hackathon & Conference',
    description:
      'Free online AI & automation conference (Sat 23 Jan 2027) and 48-hour hackathon (23–25 Jan) by Fund’ex, Melbourne. Anyone 18+, worldwide. Register by 20 Jan.',
    crumbs: [BTP],
    image: EVENT_IMAGE,
    index: true,
    schema: ['hackathon'],
  },
  {
    path: '/hackathon/register',
    title: 'Register Free | Beyond the Prompt 2027 AI Hackathon',
    description:
      'Register free for the 48-hour online AI & automation hackathon, 23–25 Jan 2027. Anyone 18+ worldwide, teams of 1–4, beginners and no-code welcome. Closes 20 Jan.',
    crumbs: [BTP, { name: 'Register', path: '/hackathon/register' }],
    image: EVENT_IMAGE,
    index: true,
  },
  {
    path: '/hackathon/speakers',
    title: 'Speakers & Judges | Beyond the Prompt 2027 AI Conference',
    description:
      'Speakers for the free online AI & automation conference on Sat 23 Jan 2027, and how the independent two-stage judging panel scores hackathon projects.',
    crumbs: [BTP, { name: 'Speakers & Judges', path: '/hackathon/speakers' }],
    image: EVENT_IMAGE,
    index: true,
    schema: ['conference', 'people'],
  },
  {
    path: '/hackathon/partners',
    title: 'Sponsors & Partners | Beyond the Prompt 2027',
    description:
      'Partners of Beyond the Prompt 2027, including n8n, Lovable and Perfect Corp (YouCam API), plus club partners and Campus Ambassadors. Sponsorship enquiries welcome.',
    crumbs: [BTP, { name: 'Sponsors & Partners', path: '/hackathon/partners' }],
    image: EVENT_IMAGE,
    index: true,
  },
  {
    path: '/hackathon/team',
    title: 'Organising Team | Beyond the Prompt 2027',
    description:
      'The people organising Beyond the Prompt 2027, the free online AI & automation conference and 48-hour hackathon run by Fund’ex from Melbourne.',
    crumbs: [BTP, { name: 'Team', path: '/hackathon/team' }],
    image: EVENT_IMAGE,
    index: true,
    schema: ['team'],
  },
  {
    path: '/hackathon/contribute',
    title: 'Get Involved: Sponsor, Speak or Partner | Beyond the Prompt 2027',
    description:
      'Every way to support Beyond the Prompt 2027: sponsor, speak, become a Campus Ambassador, or join as a club, community or university partner.',
    crumbs: [BTP, { name: 'Get involved', path: '/hackathon/contribute' }],
    image: EVENT_IMAGE,
    index: true,
  },
  {
    path: '/hackathon/ambassadors',
    title: 'Campus Ambassadors | Beyond the Prompt 2027 AI Hackathon',
    description:
      'Become a Campus Ambassador for Beyond the Prompt 2027 and bring your university into a free, global AI & automation hackathon and conference. Any university, worldwide.',
    crumbs: [BTP, { name: 'Get involved', path: '/hackathon/contribute' }, { name: 'Campus Ambassadors', path: '/hackathon/ambassadors' }],
    image: EVENT_IMAGE,
    index: true,
  },
  {
    path: '/hackathon/rules',
    title: 'Official Rules & Code of Conduct | Beyond the Prompt 2027',
    description:
      'Official Rules, eligibility, judging criteria, prize terms and Code of Conduct for Beyond the Prompt 2027, the free online 48-hour AI & automation hackathon by Fund’ex.',
    crumbs: [BTP, { name: 'Official Rules', path: '/hackathon/rules' }],
    image: EVENT_IMAGE,
    index: true,
  },
  {
    path: '/hackathon/privacy',
    title: 'Privacy Notice | Beyond the Prompt 2027',
    description: 'How Fund’ex collects, uses and protects participant and applicant information for Beyond the Prompt 2027. We never sell details or share them with sponsors.',
    crumbs: [BTP, { name: 'Privacy Notice', path: '/hackathon/privacy' }],
    image: EVENT_IMAGE,
    index: true,
  },
];

/** The application forms reachable at /hackathon/apply/:kind (ambassador has its own page). */
const applyPages: Array<{ kind: string; label: string; who: string }> = [
  { kind: 'club', label: 'Club Partner', who: 'Student clubs and societies at any university can partner with' },
  { kind: 'community', label: 'Community Partner', who: 'Developer groups, AI communities and meetups can partner with' },
  { kind: 'university', label: 'University Partner', who: 'Universities, faculties, centres and startup hubs can partner with' },
  { kind: 'speaker', label: 'Speaker', who: 'People who ship AI and automation for real users can speak at' },
];

const apply: RouteMeta[] = applyPages.map(({ kind, label, who }) => ({
  path: `/hackathon/apply/${kind}`,
  title: `Apply as a ${label} | Beyond the Prompt 2027`,
  description: `${who} Beyond the Prompt 2027, a free online AI conference and 48-hour hackathon. Apply in about five minutes.`,
  crumbs: [BTP, { name: 'Get involved', path: '/hackathon/contribute' }, { name: label, path: `/hackathon/apply/${kind}` }],
  image: EVENT_IMAGE,
  index: true,
}));

export const routes: RouteMeta[] = [...corporate, ...hackathon, ...apply];

/** Served with HTTP 404 by Vercel (dist/404.html). Never indexed. */
export const notFound: RouteMeta = {
  path: '/404',
  title: 'Page Not Found | Fundex Global',
  description: 'This page does not exist. Go to the Fund’ex home page or Beyond the Prompt 2027.',
  crumbs: [],
  index: false,
};

const byPath = new Map(routes.map((r) => [r.path, r]));

/** Look up a route by path (query string, hash and trailing slash ignored). */
export function routeFor(path: string): RouteMeta | undefined {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return byPath.get(clean);
}

export function absolute(path: string): string {
  return path === '/' ? `${SITE}/` : `${SITE}${path}`;
}
