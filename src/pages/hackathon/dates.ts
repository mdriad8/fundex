/**
 * Beyond the Prompt 2027 key dates (UTC), shared by the event page, the schedule and the Event structured data,
 * so the page and the markup can never disagree.
 */

/** Hacking starts: Sat 23 Jan 2027 00:00 UTC (11:00 AEDT in Melbourne). */
export const START = '2027-01-23T00:00:00Z';
/** Submission deadline: Mon 25 Jan 2027 00:00 UTC (11:00 AEDT). */
export const END = '2027-01-25T00:00:00Z';
/** Registration opened: Mon 30 Nov 2026 22:00 UTC (Tue 1 Dec, 09:00 AEDT). */
export const REG_OPEN = '2026-11-30T22:00:00Z';
/** Registration closes and teams lock: Wed 20 Jan 2027 12:00 UTC. */
export const REG_CLOSE = '2027-01-20T12:00:00Z';
/** The online conference day (no public start time yet, so a date only). */
export const CONFERENCE_DAY = '2027-01-23';

/** The same instant written in Melbourne time (AEDT, UTC+11), the form Google recommends for Event dates. */
export function toAedt(utc: string): string {
  const d = new Date(Date.parse(utc) + 11 * 3600 * 1000);
  return `${d.toISOString().slice(0, 19)}+11:00`;
}
