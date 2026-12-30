/**
 * Loxymity on Telegram — the website's copy of the facts it states (app repo plan
 * ~/.claude/plans/plan-to-add-telegram-hashed-brook.md rev 3; contract ~/.claude/plans/telegram-contract.md).
 *
 * VERSIONS — copied from the app (src/lib/telegramSetup.ts: TELEGRAM_TERMS_VERSION, TELEGRAM_CONSENT_WORDING;
 * the server accepts only these in telegram_start_link / telegram_set_consent). Change them together: the terms
 * version names the text of /terms/#telegram that a person accepts when they connect Telegram, and the consent
 * wording version names the in-app sheet a person answers. A new wording = a new version on both sides.
 */
export const TELEGRAM_TERMS_VERSION = 'telegram-2027-01';
export const TELEGRAM_CONSENT_WORDING = 'telegram-consent-2027-01';

/**
 * PUBLISH GATE for the Help pages (claims rules, app/page.tsx header: never advertise something unbuilt or in
 * pilot). The privacy policy and terms describe Telegram from step S1 — before any data can flow — but the Help
 * centre's Telegram answers and /help/telegram/ stay unlisted until step S5 ("everyone": `telegram_pilot_only`
 * off, the app build with Settings → Telegram in both stores). At S5 set this to true and add /help/telegram/
 * to app/sitemap.ts. Until then:
 *   - /help/ shows no Telegram group and its FAQ markup carries none;
 *   - /help/telegram/ exists (pilot families can be sent the link) but is noindex and linked from nowhere.
 */
export const TELEGRAM_HELP_LIVE = true; // S5 done 2026-12-31: telegram_pilot_only switched off (owner)

/** Phone verification with Telegram — mirrors the server switch `telegram_phone_verify_enabled` (OFF on
 *  2026-12-31; the app hides "Use Telegram instead" while it is off). Set true when the owner turns it on. */
export const TELEGRAM_VERIFY_LIVE = false;
