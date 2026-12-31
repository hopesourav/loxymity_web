import { SiteFooter } from './SiteFooter';
import { SiteNav } from './SiteNav';

/**
 * Shared frame for /terms and /privacy.
 *
 * The two pages used to set `text-gray-900` headings and `text-gray-600` body copy on the
 * site's near-black background, which rendered the headings invisible (checked by screenshot
 * 2026-10-17). Everything here uses the dark palette from tailwind.config.ts. The nav and footer are
 * the site's shared ones (SiteNav / SiteFooter); the old footer here did not wrap, so its five links
 * ran off the side of a phone screen.
 *
 * The app shows these pages from `TERMS_URL` / `PRIVACY_URL` (src/lib/legal.ts in the app repo)
 * and asks every user to accept them again whenever `TERMS_VERSION` / `PRIVACY_VERSION` changes.
 * The `version` shown here must match those constants.
 */
export function LegalPage({ title, version, effective, notice, intro, children }: {
  title: string;
  version: string;
  effective: string;
  /** A dated note for an addition published without a new version (see TELEGRAM_UPDATED). */
  notice?: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-dark-bg">
      <SiteNav back />

      <header className="pt-28 pb-10 px-6 border-b border-white/[0.06]">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-dark-text mb-3">{title}</h1>
          <p className="text-dark-muted text-sm">
            Version {version} · Effective {effective}
          </p>
          {notice && <p className="text-dark-muted text-sm mt-1">{notice}</p>}
          <p className="text-dark-muted text-sm mt-1">
            AMSEK RESEARCH LABS LLP (&ldquo;Loxymity&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;)
          </p>
          {intro && <div className="mt-6 text-[15px] leading-relaxed text-[#D3D3D6] space-y-3">{intro}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-14">
        <div className="space-y-12">{children}</div>
      </main>

      <SiteFooter />
    </div>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-dark-text mb-4">{title}</h2>
      <div className="text-[15px] leading-relaxed text-[#D3D3D6] space-y-3 [&_strong]:text-dark-text [&_a]:text-primary [&_a:hover]:underline">
        {children}
      </div>
    </section>
  );
}

export function Sub({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="space-y-2 scroll-mt-24">
      <h3 className="text-base font-semibold text-dark-text">{title}</h3>
      {children}
    </div>
  );
}

export function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-5 space-y-2 marker:text-dark-muted">{children}</ul>;
}

/** A highlighted block for the clauses a reader most needs to see (safety limits, liability). */
export function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5 space-y-3">{children}</div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-dark-border">
      <table className="w-full text-sm">
        <thead className="bg-dark-surface text-dark-text">
          <tr>{head.map((h) => <th key={h} className="text-left font-semibold px-4 py-3 align-top">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-dark-border">
          {rows.map((r, i) => (
            <tr key={i} className="align-top">
              {r.map((c, j) => <td key={j} className={`px-4 py-3 ${j === 0 ? 'text-dark-text font-medium' : 'text-[#D3D3D6]'}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Version of the published Terms + Privacy Policy. MUST equal TERMS_VERSION and PRIVACY_VERSION in
 * the app (src/lib/legal.ts): the app asks every user to accept the version it was built with.
 *
 * 2026-10-17.1 = the child-safety Phase 0 release (migrations 0271–0273 + app 0.8.900).
 * 2026-10-17.2 = account deletion v2 (migrations 0301–0303 + the app build carrying them): the
 * 7-day restore window, what is kept after deletion and for how long, the one-way fingerprint,
 * loxymity.com/delete-account, Resend / Razorpay / Epic Games KWS as providers. Deliberately still
 * below the app's WEB_TERMS_MIN_VERSION ('2026-10-18', supabase/functions/_shared/webPlan.ts):
 * these Terms still say we do not sell plans on the website, so that interlock must stay closed.
 *
 * 2026-11-16 = the website audit of 2026-11-16: call recording described as switched off (since
 * 2026-10-30) with the terms for switching it back on; server-side approximate location and its SOS
 * exception (0349–0351); assistants honour ghost mode / pause / blocks / blur (0325); time zone (0369);
 * place-name reports (0342); business enquiries (0292) + Cloudflare Turnstile; the daily / on-request
 * diagnostic log (0356); nightly history pruning (0279/0389); schedule results kept with the plan's
 * history (0370); providers Groq (place reports), OpenStreetMap/Wikidata, GitHub (backups), Neon (database
 * copy), on-device translation; and in the Terms: "coming soon" and marketing summaries, the offline
 * relay using your connection, lock screens, the limits of pausing / ghost / approximate location, the
 * IT Rules 2021 content list, data loss, place-data licence, individual claims + a one-year limit, and
 * section 8.9 — plans bought on loxymity.com.
 *   2026-11-16 is ABOVE the app's WEB_TERMS_MIN_VERSION ('2026-10-18', _shared/webPlan.ts) ON PURPOSE:
 * these Terms now carry section 8.9, so a person who accepts them passes the web-checkout terms
 * interlock. The server switch system_flags.web_checkout_enabled still decides whether anything is sold.
 *
 * Published 16 November 2026, AHEAD of the app build that bumps legal.ts (owner decision that day: the
 * old text said calls are recorded and missed the SOS exception to approximate location). Until that
 * build ships, the app still asks people to accept 2026-10-17.2.
 *
 * For the next version: publish it the day that app release ships, not before. Set LEGAL_EFFECTIVE to that day when
 * merging — a Cloudflare Pages build refuses to run while it is unset, so this version cannot reach
 * loxymity.com by accident. Preview locally with LEGAL_PREVIEW=1 npm run build.
 */
export const LEGAL_VERSION = '2026-11-16';
export const LEGAL_EFFECTIVE: string = '16 November 2026';

if (LEGAL_EFFECTIVE === 'SET-ON-RELEASE' && process.env.LEGAL_PREVIEW !== '1') {
  throw new Error(
    'LEGAL_EFFECTIVE is unset: set it (app/_components/LegalPage.tsx) to the day the app release carrying TERMS_VERSION / PRIVACY_VERSION 2026-11-16 ships.',
  );
}

/**
 * Telegram (app repo plan ~/.claude/plans/plan-to-add-telegram-hashed-brook.md rev 3, section 9) is added
 * to /privacy and /terms WITHOUT a new LEGAL_VERSION, like Alexa (ed8ae7f, 2026-12-23): the feature is
 * opt-in, the in-app consent sheet is the notice, the person who connects Telegram accepts the separate
 * terms version `telegram-2027-01` when linking, and each person written about says yes per circle
 * (`telegram-consent-2027-01`) — so nobody is asked to accept the whole policy again. Both pages carry a
 * dated "Updated" note under the version line instead, and the published text is archived (owner step).
 *
 * Publish order (plan section 4, step S1): this text goes live BEFORE the Telegram webhook exists, and only
 * after the owner signs it off. TELEGRAM_UPDATED is the day it is published: set it when merging. Until then
 * a Cloudflare Pages build refuses to run (as LEGAL_EFFECTIVE does), so this text cannot reach loxymity.com
 * by accident. Preview locally with LEGAL_PREVIEW=1 npm run build.
 */
export const TELEGRAM_UPDATED: string = '27 December 2026';

if (TELEGRAM_UPDATED === 'SET-ON-PUBLISH' && process.env.LEGAL_PREVIEW !== '1') {
  throw new Error(
    'TELEGRAM_UPDATED is unset: set it (app/_components/LegalPage.tsx) to the day the Telegram privacy and terms text is published (plan step S1).',
  );
}

/**
 * Our WhatsApp number's front door (app repo plan ~/.claude/plans/come-up-with-a-temporal-pnueli.md, migration
 * 0630) is added to /privacy WITHOUT a new LEGAL_VERSION, like Telegram and Alexa: it changes how we count and
 * block numbers that write to us, not what an account holder agreed to, so the page carries a dated "Updated"
 * note under the version line instead. The owner signed the wording off on 2026-12-28 (sign-off pack in
 * ~/Desktop/Loxymity/Loxymity-Legal-Archive/2026-12-27-whatsapp-front-door/).
 *
 * Two steps (the plan's D1), because one sentence is only true once the switch is on:
 *   step A  everything except the "no AI, no files" sentence — published BEFORE
 *           system_flags.whatsapp_front_door_enabled is switched on;
 *   step B  that one sentence in section 2.5 — published right AFTER the switch.
 * WHATSAPP_UPDATED is the day step A is published: set it in the commit that publishes it (step B leaves it
 * alone). Until then a Cloudflare Pages build refuses to run (as TELEGRAM_UPDATED does), so this text cannot
 * reach loxymity.com by accident. Preview locally with LEGAL_PREVIEW=1 npm run build.
 */
export const WHATSAPP_UPDATED: string = '28 December 2026';

if (WHATSAPP_UPDATED === 'SET-ON-PUBLISH' && process.env.LEGAL_PREVIEW !== '1') {
  throw new Error(
    'WHATSAPP_UPDATED is unset: set it (app/_components/LegalPage.tsx) to the day the WhatsApp privacy text is published (step A of the WhatsApp front door).',
  );
}

/**
 * Someone who says they are under 13 (app repo migration 0648, `system_flags.under13_fast_delete_enabled`): section
 * 10 of /privacy says we keep that they said so and delete the account within a day — added WITHOUT a new
 * LEGAL_VERSION (it deletes sooner and keeps one fact, never the date of birth). Owner sign-off 2026-12-29: the
 * wording drafted in the app repo's docs/PRIVACY_DECLARATIONS.md "Under-13 answer"; published BEFORE the switch.
 */
export const UNDER13_UPDATED: string = '29 December 2026';

/**
 * Partner links (app repo migration 0666, the partner portal on Neon): /privacy sections 2.12 and 4.8 and the
 * processor table say that opening a partner's link is counted per day against the code, that partners see
 * refusal reasons only in general terms, and that Neon keeps the counts and the partners' dashboards — added
 * WITHOUT a new LEGAL_VERSION (counts only, nothing about the visitor is stored). Owner sign-off 2026-12-31.
 * Same day, second sign-off: counts by COUNTRY for the partner map (app repo 0675, a country named only from
 * five in a period), the visitor's country from Cloudflare (/cdn-cgi/trace), payments by the store's country.
 */
export const PARTNER_LINKS_UPDATED: string = '31 December 2026';
