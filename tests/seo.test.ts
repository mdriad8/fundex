import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { absolute, notFound, routeFor, routes, SITE } from '../src/seo/routes';
import { graphFor, hackathonEvent } from '../src/seo/schema';
import { END, REG_CLOSE, START, toAedt } from '../src/pages/hackathon/dates';

const MONEY = /(A?\$|AUD|USD)\s?\d|\d[\d,]*\s?(dollars|AUD|USD)/i;

describe('route registry', () => {
  it('has unique paths, titles and descriptions', () => {
    for (const key of ['path', 'title', 'description'] as const) {
      const values = routes.map((r) => r[key]);
      expect(new Set(values).size, key).toBe(values.length);
    }
  });

  it('keeps titles and descriptions within sensible lengths', () => {
    for (const r of routes) {
      expect(r.title.length, r.path).toBeLessThanOrEqual(70);
      expect(r.description.length, r.path).toBeGreaterThanOrEqual(90);
      expect(r.description.length, r.path).toBeLessThanOrEqual(175);
    }
  });

  it('never puts a cash amount in titles or descriptions', () => {
    for (const r of routes) expect(`${r.title} ${r.description}`, r.path).not.toMatch(MONEY);
  });

  it('builds canonical URLs on www without a trailing slash', () => {
    expect(absolute('/')).toBe(`${SITE}/`);
    expect(absolute('/hackathon/register')).toBe('https://www.fundexglobal.vc/hackathon/register');
    expect(routeFor('/hackathon/register/?utm_source=x#form')?.path).toBe('/hackathon/register');
  });

  it('registers every route declared in App.tsx (except redirects and the 404)', () => {
    const app = readFileSync('src/App.tsx', 'utf8');
    const declared = [...app.matchAll(/path="([^"]+)"/g)].map((m) => m[1]);
    for (const p of declared) {
      if (p === '*' || p === '/hackathon/sponsors') continue;
      if (p === '/hackathon/apply/:kind') {
        for (const k of ['club', 'community', 'university', 'speaker']) expect(routeFor(`/hackathon/apply/${k}`), k).toBeDefined();
        continue;
      }
      expect(routeFor(p), p).toBeDefined();
    }
  });

  it('marks the 404 page noindex', () => {
    expect(notFound.index).toBe(false);
  });
});

describe('structured data', () => {
  it('gives the hackathon the same dates as the page, in Melbourne time', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- reading nested JSON-LD in a test
    const e = hackathonEvent() as Record<string, any>;
    expect(e.startDate).toBe('2027-01-23T11:00:00+11:00');
    expect(e.endDate).toBe('2027-01-25T11:00:00+11:00');
    expect(Date.parse(e.startDate)).toBe(Date.parse(START));
    expect(Date.parse(e.endDate)).toBe(Date.parse(END));
    expect(toAedt(REG_CLOSE)).toBe('2027-01-20T23:00:00+11:00');
  });

  it('marks the hackathon as online, free, with no physical address', () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- reading nested JSON-LD in a test
    const e = hackathonEvent() as Record<string, any>;
    expect(e.eventAttendanceMode).toBe('https://schema.org/OnlineEventAttendanceMode');
    expect(e.location['@type']).toBe('VirtualLocation');
    expect(JSON.stringify(e)).not.toMatch(/PostalAddress|streetAddress|"Place"/);
    expect(e.offers.price).toBe(0);
    expect(e.offers.url).toBe(`${SITE}/hackathon/register`);
    expect(e.organizer['@id']).toBe(`${SITE}/#organization`);
  });

  it('gives every indexable page a WebPage, and a BreadcrumbList unless it is the home page', () => {
    for (const r of routes) {
      const types = (graphFor(r)['@graph'] as Array<Record<string, unknown>>).map((n) => n['@type']);
      expect(types, r.path).toContain('WebPage');
      if (r.path !== '/') expect(types, r.path).toContain('BreadcrumbList');
    }
  });

  it('puts Organization and WebSite on the home page only once', () => {
    const graph = graphFor(routeFor('/')!)['@graph'] as Array<Record<string, unknown>>;
    expect(graph.filter((n) => n['@type'] === 'Organization')).toHaveLength(1);
    expect(graph.filter((n) => n['@type'] === 'WebSite')).toHaveLength(1);
  });

  it('only marks up people who have a recorded consent date', async () => {
    const { judges, speakers, team } = await import('../src/pages/hackathon/people');
    const consented = new Set([...speakers, ...judges, ...team].filter((p) => p.consent.date).map((p) => p.name));
    for (const r of routes) {
      const people = (graphFor(r)['@graph'] as Array<Record<string, unknown>>).filter((n) => n['@type'] === 'Person');
      for (const p of people) expect(consented.has(p.name as string), `${r.path}: ${p.name}`).toBe(true);
    }
  });
});
