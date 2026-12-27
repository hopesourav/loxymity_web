/**
 * Is this browser's sign-in still alive? — the website twin of the app's src/lib/sessionProbe.ts (Loxymity
 * architecture review 2026-12-27, R2.9 / PRV-3).
 *
 * Supabase access tokens are stateless (7 days): ending a sign-in — the person's phone taking the account over
 * ("one phone at a time", 0520), a password reset, an account deletion — does not stop a token this tab already
 * holds. Once the server stops showing others' locations to an ended sign-in (R3.2), such a tab would show an
 * empty map. So the dashboard asks Supabase Auth (getUser) when it opens and when the tab comes back into view
 * (at most once a minute): only `session_not_found` / `user_not_found` prove the sign-in is over — then a LOCAL
 * sign-out (never global: that would end the person's phones too) and the sign-in page says why. Anything else (an
 * expired access token, no network, a 5xx) changes nothing.
 */
export const SESSION_ENDED_CODES = ['session_not_found', 'user_not_found'] as const;

/** At most one check per minute from a tab coming back into view. */
export const SESSION_PROBE_GAP_MS = 60_000;

/** The sign-in page's query flag for "you were signed out because this sign-in ended". */
export const ENDED_QUERY = 'ended';

/** Pure: does this getUser() error prove the sign-in is over? Never from a status or a message alone. */
export function sessionEnded(error: { code?: string | null } | null | undefined): boolean {
  return !!error && (SESSION_ENDED_CODES as readonly string[]).includes(error.code ?? '');
}
