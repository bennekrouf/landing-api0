// The Meta advertising pixel, loaded only after the visitor has agreed.
//
// Two rules hold everywhere in this file:
//
//   1. Nothing is injected, and no `fbq` call is queued, before `getConsent()`
//      says 'granted'. The snippet Meta hands out creates `window.fbq` and
//      buffers calls *before* the script arrives, so queueing early and
//      loading late would still send everything the moment it does.
//   2. Events carry no personal data. Nothing about API keys, endpoints,
//      specifications, customer names or request payloads goes into any
//      parameter, ever. A `Lead` says which button was pressed and nothing
//      else.
//
// Unlike the cvenom Studio, this site needs no URL guard: api0.ai is a
// public marketing site with no sign-in and nothing of the visitor's in any
// address. The blog and guide slugs in the path are published content. If
// that ever stops being true — a parameter that echoes user input, say —
// this file needs the Studio's `sendable()` check, because every fbq call
// ships `document.location` whether we pass it or not.
//
// The conversion itself happens on the dashboard at app.api0.ai, which is a
// separate origin and carries no pixel. What is measurable here is the click
// that leaves for it.

import { adsPixelId, getConsent } from './consent';

type Fbq = {
  (...args: unknown[]): void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: unknown;
  callMethod?: (...args: unknown[]) => void;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const SCRIPT_ID = 'meta-pixel';
const APP_HOST = 'app.api0.ai';

/** Whether `load` has already run to completion in this page. */
function alreadyLoaded(): boolean {
  return typeof document !== 'undefined' && !!document.getElementById(SCRIPT_ID);
}

/** The three conditions every event shares. Keeps each `track*` honest. */
function ready(): boolean {
  if (typeof window === 'undefined') return false;
  if (getConsent() !== 'granted') return false;
  return alreadyLoaded();
}

/**
 * Inject the pixel and send the first PageView.
 *
 * Safe to call repeatedly: the second call does nothing. Does nothing at all
 * without consent or without a configured id, so callers do not have to check.
 */
export function load(): void {
  if (typeof window === 'undefined') return;
  const id = adsPixelId();
  if (!id) return;
  if (getConsent() !== 'granted') return;
  if (alreadyLoaded()) return;

  // Meta's standard snippet, written out rather than eval'd from a string so
  // it is reviewable and so no inline script is needed in the CSP.
  const fbq: Fbq = function (...args: unknown[]) {
    const f = window.fbq as Fbq;
    if (f.callMethod) {
      f.callMethod(...args);
    } else {
      f.queue?.push(args);
    }
  } as Fbq;
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = '2.0';
  window.fbq = window.fbq ?? fbq;
  window._fbq = window._fbq ?? window.fbq;

  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  window.fbq('init', id);
  window.fbq('track', 'PageView');
}

/**
 * A page view for a client-side navigation. The app router does not reload
 * the document, so without this every visit counts as one page.
 */
export function pageView(): void {
  if (!ready()) return;
  window.fbq?.('track', 'PageView');
}

/** What kind of outbound click it was. Not where from, not who. */
export type LeadKind = 'dashboard' | 'contact';

/**
 * Someone leaving for the dashboard, or opening a contact email.
 *
 * Sent as `Lead`, a standard event, so it can be used as a campaign
 * objective. `content_name` is one of two fixed strings — never a URL, never
 * a mail subject, never an address.
 */
export function trackLead(kind: LeadKind): void {
  if (!ready()) return;
  window.fbq?.('track', 'Lead', { content_name: kind });
}

/**
 * Watch for outbound clicks and report them.
 *
 * Delegated from the document, in the capture phase, the same way
 * AppLinkSource finds these links: it covers anything rendered later and
 * means the eight components that link to the dashboard do not each need an
 * onClick that could drift out of step.
 *
 * Returns its own teardown.
 */
export function watchOutboundClicks(): () => void {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!link) return;
    const href = link.getAttribute('href') ?? '';
    if (href.startsWith('mailto:')) {
      // The address and subject stay here; only that a contact happened goes out.
      trackLead('contact');
      return;
    }
    try {
      if (new URL(link.href).host === APP_HOST) trackLead('dashboard');
    } catch {
      // Not a URL we can read: nothing to report.
    }
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
