/**
 * The partner portal's client — the one place the website talks to Neon.
 *
 * The portal is a Neon Function (app repo: neon/partner-portal/) in its own project, so partner
 * dashboards and the counting of partner-link views never reach the Supabase box the app depends on.
 *
 * The address is public (every browser sees it), so it is the default here, like the Supabase URL in
 * app/_lib and app/dashboard — Cloudflare Pages holds no settings for this site. NEXT_PUBLIC_PARTNER_PORTAL_URL
 * overrides it (a local `next dev` against `neon dev`); set it to an empty string and every call here is
 * a no-op: the landing page counts nothing and the dashboard says it is not available. The portal's
 * own off switch (partner_portal_enabled) needs no deploy: switched off, /visit counts nothing and the
 * dashboard answers "not available". Nothing else on the site depends on it.
 */
export const PORTAL_URL = (
  process.env.NEXT_PUBLIC_PARTNER_PORTAL_URL ??
  'https://br-morning-field-bg8a9k3b-partnerportal.compute.c-9.eu-central-1.aws.neon.tech'
).replace(/\/+$/, '');
export const portalReady = (): boolean => PORTAL_URL.length > 0;

export type VisitKind = 'view' | 'store_tap';

/**
 * Neon evicts an idle function, and the first request after that can be answered 503
 * "no fn-node available" by the platform, before our code runs (Neon: a 503 is always safe to retry).
 * Our own code answers 503 too — as JSON, when the portal is switched off — and that is a real answer,
 * never retried. So: one more try, 1.5 s later, only for a 503 whose body is not ours.
 */
export const PLATFORM_RETRY_MS = 1500;
export const isPlatformBusy = (status: number, body: string): boolean =>
  status === 503 && !body.trimStart().startsWith('{');
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
async function fetchWithRetry(url: string, init: RequestInit): Promise<{ res: Response; text: string }> {
  let res = await fetch(url, init);
  let text = await res.text().catch(() => '');
  if (isPlatformBusy(res.status, text)) {
    await wait(PLATFORM_RETRY_MS);
    res = await fetch(url, init);
    text = await res.text().catch(() => '');
  }
  return { res, text };
}

/**
 * Counts one page view or one store tap against a partner code. Fire and forget: it never blocks a
 * tap, never throws, and sends nothing but the code and which of the two it was — no cookie, no id.
 * Nothing is kept in the visitor's browser (owner decision 2026-12-31: no storage, so no consent question),
 * so every opening counts — a reload counts again. The dashboard says its numbers are indicative.
 */
/**
 * The visitor's country, for the partner's map: asked of Cloudflare, which already hosts loxymity.com
 * (/cdn-cgi/trace on our own address — no other service), read as its two letters (`loc=`), and kept in
 * memory for this page load only. The trace also shows the visitor their own IP address; it never leaves
 * this function. Any doubt = no country.
 */
let countryAsk: Promise<string | null> | null = null;
let countryNow: string | null = null;
const COUNTRY_WAIT_MS = 1500;
export function readTraceCountry(trace: string): string | null {
  const m = /^loc=([A-Z]{2})$/m.exec(trace);
  return m && !['XX', 'T1'].includes(m[1]) ? m[1] : null;
}
export function lookUpCountry(): Promise<string | null> {
  countryAsk ??= fetch('/cdn-cgi/trace', { cache: 'no-store' })
    .then((r) => (r.ok ? r.text() : ''))
    .then((t) => (countryNow = readTraceCountry(t)))
    .catch(() => null);
  return countryAsk;
}

export function pingVisit(code: string, kind: VisitKind): void {
  if (!portalReady() || !code) return;
  const send = (country: string | null) => {
    try {
      void fetchWithRetry(`${PORTAL_URL}/visit`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(country ? { code, kind, country } : { code, kind }),
        keepalive: true,
        cache: 'no-store',
      }).catch(() => {});
    } catch {
      /* no network: counting is never worth an error on the page */
    }
  };
  // A store tap leaves the page at once: it takes the country only if it is already known.
  if (kind === 'store_tap') return send(countryNow);
  const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), COUNTRY_WAIT_MS));
  void Promise.race([lookUpCountry(), timeout]).then((c) => send(c ?? null));
}

export type PortalAnswer<T> = { ok: true; data: T } | { ok: false; status: number; error: string };

async function call<T>(path: string, init: RequestInit): Promise<PortalAnswer<T>> {
  if (!portalReady()) return { ok: false, status: 0, error: 'The dashboard is not set up yet.' };
  let res: Response;
  let text: string;
  try {
    ({ res, text } = await fetchWithRetry(`${PORTAL_URL}${path}`, { cache: 'no-store', ...init }));
  } catch {
    return { ok: false, status: 0, error: 'Could not reach the dashboard. Check your connection.' };
  }
  if (isPlatformBusy(res.status, text)) {
    return { ok: false, status: res.status, error: 'The dashboard is waking up. Try again in a few seconds.' };
  }
  let body: { error?: unknown } = {};
  try { body = text ? JSON.parse(text) : {}; } catch { /* not JSON: the generic line below */ }
  if (!res.ok) return { ok: false, status: res.status, error: String(body?.error ?? 'Something went wrong.') };
  return { ok: true, data: body as T };
}

export const portalGet = <T,>(path: string, token?: string): Promise<PortalAnswer<T>> =>
  call<T>(path, { method: 'GET', headers: token ? { authorization: `Bearer ${token}` } : {} });

export const portalPost = <T,>(path: string, body: unknown, token?: string): Promise<PortalAnswer<T>> =>
  call<T>(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });

// ── what the dashboard draws ───────────────────────────────────────────────────────────────────
export type Funnel = {
  from: string | null;
  totals: Record<string, number>;
  sources: Record<string, number>;
  refusals: Record<string, number>;
  links: Array<{ code: string; label: string | null; status: string; views: number; store_taps: number;
                 signup: number; first_payment: number; renewal: number; refund: number; refused: number }>;
  series: Array<{ day: string; views: number; signups: number; first_payment: number }>;
};
export type GeoKind = 'view' | 'store_tap' | 'first_payment';
export type GeoKindSummary = { countries: Array<{ country: string; n: number }>; other: number; total: number };
export type GeoSummary = { min: number } & Record<GeoKind, GeoKindSummary>;

export type Dashboard = {
  partner: { id: string; kind: string; label: string } | null;
  days: number;
  funnel: Funnel;
  /** By country; null while the portal's map is switched off. Small countries arrive already as "other". */
  geo?: GeoSummary | null;
  quarters: Array<{ quarter: string; yearly_first_payments: number }>;
  statements: Array<{ month: string; status: string; totals: Record<string, unknown>; published_at: string; paid_at: string | null }>;
  sync_at: string | null;
};

/** The session a partner's PIN bought, kept per link so two links can be open in one browser. */
const sessionKey = (token: string) => `lox_partner_session_${token.slice(0, 10)}`;
export const readSession = (token: string): string | null => {
  try { return localStorage.getItem(sessionKey(token)); } catch { return null; }
};
export const writeSession = (token: string, session: string): void => {
  try { localStorage.setItem(sessionKey(token), session); } catch { /* private mode: ask for the PIN each time */ }
};
export const clearSession = (token: string): void => {
  try { localStorage.removeItem(sessionKey(token)); } catch { /* nothing to clear */ }
};

/** "Refused because they already had an account" — never a number without its reason in words. */
export const REFUSAL_WORDS: Record<string, string> = {
  already_referred: 'already used another code',
  // Never "under 18" to a partner: with a handful of sign-ups it could point at someone they know.
  not_eligible: 'not eligible',
  returning_account: 'had an account before',
  account_too_old: 'signed up more than 14 days ago',
  already_active: 'already in a circle',
  already_subscribed: 'had already paid for a plan',
};
export const SOURCE_WORDS: Record<string, string> = {
  typed: 'typed the code',
  link: 'opened your link',
  install_referrer: 'installed from Google Play',
  referral_rpc: 'typed it in the referral box',
};
