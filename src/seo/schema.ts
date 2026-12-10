/**
 * schema.org JSON-LD for fundexglobal.vc, built from the same data the pages render.
 *
 * Google's notes (checked 3 Dec 2026):
 * - Organization: no required properties; logo must be at least 112x112 and crawlable.
 * - Event rich results need a physical location; online-only events are NOT eligible. We still publish accurate
 *   schema.org Event markup (OnlineEventAttendanceMode + VirtualLocation) for Bing, AI search and event directories,
 *   and we never add an address for the unconfirmed Melbourne afternoon.
 * - FAQPage rich results were retired in 2026, so the FAQ has no FAQPage markup.
 * - Person markup only for people with a recorded written consent (people.ts `visible()`).
 */
import { CONFERENCE_DAY, END, REG_CLOSE, REG_OPEN, START, toAedt } from '../pages/hackathon/dates';
import { judges, speakers, team, visible } from '../pages/hackathon/people';
import { absolute, DEFAULT_IMAGE, EVENT_IMAGE, SITE, type RouteMeta } from './routes';

type Json = Record<string, unknown>;

export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
export const HACKATHON_ID = `${SITE}/hackathon#event`;
export const CONFERENCE_ID = `${SITE}/hackathon/speakers#conference`;

export function organization(): Json {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Fundex Global',
    alternateName: ['Fund’ex', "Fund'ex", 'Fundex'],
    legalName: 'Fundex Global Pty Ltd',
    description:
      'Melbourne-based strategy and execution partner for founders and growing businesses: strategic advisory, business planning and pitch readiness, and partnerships. Organiser of Beyond the Prompt.',
    url: `${SITE}/`,
    logo: { '@type': 'ImageObject', url: `${SITE}/favicon.png`, width: 192, height: 192 },
    image: `${SITE}${DEFAULT_IMAGE}`,
    email: 'info@fundexglobal.vc',
    taxID: '49 694 783 205',
    foundingDate: '2026',
    address: { '@type': 'PostalAddress', addressLocality: 'Melbourne', addressRegion: 'VIC', addressCountry: 'AU' },
    sameAs: ['https://www.linkedin.com/company/111150296/'],
  };
}

function website(): Json {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE}/`,
    name: 'Fundex Global',
    alternateName: 'Fund’ex',
    inLanguage: 'en-AU',
    publisher: { '@id': ORG_ID },
  };
}

function breadcrumbs(route: RouteMeta): Json | null {
  if (!route.crumbs.length) return null;
  const items = [{ name: 'Home', path: '/' }, ...route.crumbs];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absolute(route.path)}#breadcrumb`,
    itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absolute(c.path) })),
  };
}

function webPage(route: RouteMeta, about?: string): Json {
  return {
    '@type': 'WebPage',
    '@id': `${absolute(route.path)}#webpage`,
    url: absolute(route.path),
    name: route.title,
    description: route.description,
    inLanguage: 'en-AU',
    isPartOf: { '@id': WEBSITE_ID },
    ...(route.crumbs.length ? { breadcrumb: { '@id': `${absolute(route.path)}#breadcrumb` } } : {}),
    ...(about ? { about: { '@id': about } } : {}),
  };
}

const organizer = { '@type': 'Organization', '@id': ORG_ID, name: 'Fundex Global', url: `${SITE}/` };

export function hackathonEvent(): Json {
  return {
    '@type': 'Event',
    '@id': HACKATHON_ID,
    name: 'Beyond the Prompt 2027: 48-hour online AI & automation hackathon',
    description:
      'A free, online, 48-hour AI and automation hackathon by Fund’ex. Open to anyone aged 18+, worldwide, in teams of 1–4. Code or no-code; each build must work for one real user. Hacking starts Sat 23 Jan 2027 at 00:00 UTC (11:00 AEDT) and submissions close 48 hours later.',
    startDate: toAedt(START),
    endDate: toAedt(END),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: { '@type': 'VirtualLocation', url: `${SITE}/hackathon` },
    image: [`${SITE}${EVENT_IMAGE}`],
    url: `${SITE}/hackathon`,
    isAccessibleForFree: true,
    inLanguage: 'en',
    typicalAgeRange: '18-',
    organizer,
    offers: {
      '@type': 'Offer',
      name: 'Free registration',
      price: 0,
      priceCurrency: 'AUD',
      availability: 'https://schema.org/InStock',
      url: `${SITE}/hackathon/register`,
      validFrom: REG_OPEN,
      validThrough: REG_CLOSE,
    },
  };
}

function person(page: string, p: { slug: string; name: string; consent: { image: boolean }; image?: string }, extra: Json): Json {
  return {
    '@type': 'Person',
    '@id': `${SITE}${page}#${p.slug}`,
    url: `${SITE}${page}#${p.slug}`,
    name: p.name,
    ...(p.consent.image && p.image ? { image: `${SITE}${p.image}` } : {}),
    ...extra,
  };
}

function speakerPeople(): Json[] {
  return visible(speakers).map((s) => person('/hackathon/speakers', s, { jobTitle: s.role, worksFor: { '@type': 'Organization', name: s.org } }));
}

function judgePeople(): Json[] {
  return visible(judges).map((j) => person('/hackathon/speakers', j, { jobTitle: j.role, ...(j.org ? { worksFor: { '@type': 'Organization', name: j.org } } : {}) }));
}

function teamPeople(): Json[] {
  return visible(team).map((t) => person('/hackathon/team', t, { jobTitle: t.role, worksFor: { '@id': ORG_ID } }));
}

export function conferenceEvent(): Json {
  const performers = visible(speakers).map((s) => ({ '@id': `${SITE}/hackathon/speakers#${s.slug}` }));
  return {
    '@type': 'Event',
    '@id': CONFERENCE_ID,
    name: 'Beyond the Prompt 2027: online AI & automation conference',
    description:
      'A free online conference of practical, beginner-friendly AI and automation talks on Saturday 23 January 2027, opening the Beyond the Prompt hackathon. Speakers are listed once confirmed.',
    startDate: CONFERENCE_DAY,
    endDate: CONFERENCE_DAY,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: { '@type': 'VirtualLocation', url: `${SITE}/hackathon/speakers` },
    image: [`${SITE}${EVENT_IMAGE}`],
    url: `${SITE}/hackathon/speakers`,
    isAccessibleForFree: true,
    inLanguage: 'en',
    organizer,
    ...(performers.length ? { performer: performers } : {}),
  };
}

/** The full JSON-LD graph for a route. */
export function graphFor(route: RouteMeta): Json {
  const wants = new Set(route.schema ?? []);
  const nodes: Json[] = [];
  let about: string | undefined;

  if (wants.has('organization')) nodes.push(organization());
  if (wants.has('website')) nodes.push(website());
  if (wants.has('hackathon')) {
    nodes.push(hackathonEvent());
    about = HACKATHON_ID;
  }
  if (wants.has('conference')) {
    nodes.push(conferenceEvent());
    about = CONFERENCE_ID;
  }
  if (wants.has('people')) nodes.push(...speakerPeople(), ...judgePeople());
  if (wants.has('team')) nodes.push(...teamPeople());
  if (route.path === '/') about = ORG_ID;

  nodes.push(webPage(route, about));
  const crumbs = breadcrumbs(route);
  if (crumbs) nodes.push(crumbs);

  return JSON.parse(JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }));
}

/** Serialise for a <script type="application/ld+json"> without allowing "</script>" to break out. */
export function toScript(data: Json): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
