/**
 * The partner dashboard's rules, with no React in them (the app repo's tests run this file: websitePartnerPortal).
 *
 * Days are India Standard Time (Partner Terms 1.6). Rates are shown only where the smaller count is truly part of the
 * larger: sign-ups are NOT a share of link opens (a code typed from a video has no opening), so no rate there.
 */
import type { Funnel } from '../_lib/partnerPortal';

export type DayRow = { day: string; views: number; signups: number };

/** The portal keeps at most 92 days of the series (neon/partner-portal src/rules.ts SERIES_MAX). */
export const CHART_DAYS_MAX = 92;
const DAY_MS = 86_400_000;

/** Today in India Standard Time, as YYYY-MM-DD. */
export function istToday(nowMs = Date.now()): string {
  return new Date(nowMs + 5.5 * 3_600_000).toISOString().slice(0, 10);
}
export const addDays = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);

/** Every day from the period's start (or the first day with anything) to today, the missing ones as zero. */
export function fillDays(series: Funnel['series'], from: string | null, today: string): DayRow[] {
  const byDay = new Map((series ?? []).map((s) => [s.day, s]));
  const earliest = addDays(today, -(CHART_DAYS_MAX - 1));
  let start = from ?? series?.[0]?.day ?? today;
  if (start < earliest) start = earliest;
  if (start > today) start = today;
  const out: DayRow[] = [];
  for (let d = start; d <= today; d = addDays(d, 1)) {
    const s = byDay.get(d);
    out.push({ day: d, views: s?.views ?? 0, signups: s?.signups ?? 0 });
  }
  return out;
}

/**
 * First payments in the last 45 days can still be refunded, and a first payment refunded within 45 days ends the
 * credit (Partner Terms 4.1(f)). Counted from the daily series (the store's report date).
 */
export function recentFirstPayments(series: Funnel['series'], nowMs = Date.now()): number {
  const since = addDays(istToday(nowMs), -44);
  return (series ?? []).filter((s) => s.day >= since).reduce((sum, s) => sum + (s.first_payment ?? 0), 0);
}

/** "34% of opens" — only where the smaller count is truly part of the larger (never over 100 %). */
export function rateOf(part: number | undefined, whole: number | undefined, of: string): string | undefined {
  const p = part ?? 0;
  const w = whole ?? 0;
  if (w <= 0 || p > w) return undefined;
  return `${Math.round((p / w) * 100)}% of ${of}`;
}

/** What to tell people, from the most common refusal (never for "not eligible": it could point at someone). */
export const REFUSAL_TIPS: Record<string, string> = {
  already_active: 'Most were already in a circle. Ask people to enter your code right after signing up, before they set up their circle — on Android, tapping your link does it for them.',
  account_too_old: 'Most signed up more than 14 days before using the code. Ask people to enter it when they sign up.',
  already_referred: 'Most had used another code first. Only the first code counts.',
  returning_account: 'Most had a Loxymity account before. The offer is for people new to Loxymity.',
  already_subscribed: 'Most had paid for a Loxymity plan before. The offer is for people new to Loxymity.',
};

export const partnerLink = (code: string) => `https://loxymity.com/p/${code}`;

/**
 * The line a partner can paste as it is: "Ad:" first (Partner Terms 14.1: labelled as advertising, at the start), and
 * only what the app does (Schedule 4) — the /p/ page's own words.
 */
export function shareLine(code: string): string {
  return `Ad: Loxymity helps families see where each other is and get help in an emergency. `
    + `Use code ${code} and a yearly plan gets its 13th month free: ${partnerLink(code)}`;
}

export type LinkRow = { code: string; label: string | null; status: string };

/** The code to lead with: an active one, the busiest first (the portal sorts links by sign-ups). */
export function leadLink(links: LinkRow[]): LinkRow | null {
  return links.find((l) => l.status === 'active') ?? links[0] ?? null;
}
