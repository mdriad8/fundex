/**
 * Meta ad measurement for the registration page only.
 * Nothing loads from Meta until the visitor presses "Allow". We send a page view and "a registration was completed",
 * never a name, email, reference or any form answer.
 */
const PIXEL_ID = '1702630681275768';
const HOSTS = ['www.fundexglobal.vc', 'fundexglobal.vc'];
const KEY = 'btp-ad-measurement';

export type Choice = 'yes' | 'no';

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: unknown;
  loaded: boolean;
  version: string;
  disablePushState: boolean;
};
type PixelWindow = Window & { fbq?: Fbq; _fbq?: Fbq };

export function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === 'yes' || v === 'no' ? v : null;
  } catch {
    return null;
  }
}

export function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {
    // Storage is blocked: the choice applies to this visit only.
  }
}

let started = false;

/** Call only after the visitor has allowed it. Safe to call twice. */
export function startPixel() {
  if (started || !HOSTS.includes(window.location.hostname)) return;
  started = true;
  const w = window as PixelWindow;
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  // Only the registration page is measured, not later page changes on the site.
  fbq.disablePushState = true;
  w.fbq = fbq;
  w._fbq = fbq;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(s);
  // Off: Meta's automatic collection of button clicks and page details.
  fbq('set', 'autoConfig', false, PIXEL_ID);
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
}

/** A real registration was sent. Does nothing unless the visitor allowed measurement. */
export function trackRegistration() {
  if (started) (window as PixelWindow).fbq?.('track', 'CompleteRegistration');
}
