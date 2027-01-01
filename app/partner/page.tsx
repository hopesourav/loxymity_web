'use client';

/**
 * loxymity.com/partner/#<token> — what a partner sees.
 *
 * The link is half of the way in; the 6-digit PIN we send separately is the other half. The token
 * lives in the fragment, so it never reaches a web server log or a Referer header; the PIN is only
 * ever posted. After it is accepted the browser keeps a signed session for 30 days, and the owner
 * can end every session at once by replacing the link.
 *
 * Everything here is counts: how many people opened the link, how many went on to the store, how
 * many signed up with the code, how many paid. The monthly Statement decides what is owed — the
 * page says so under the numbers (Partner Terms clauses 5.3 and 10).
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { LogoFull } from '../_components/Logo';
import {
  type Dashboard,
  REFUSAL_WORDS,
  SOURCE_WORDS,
  clearSession,
  portalGet,
  portalPost,
  portalReady,
  readSession,
  writeSession,
} from '../_lib/partnerPortal';
import { CountryMap } from './CountryMap';
import { DailyChart } from './DailyChart';
import { REFUSAL_TIPS, rateOf, recentFirstPayments } from './dashboardRules';
import { ShareCard } from './ShareCard';

const PERIODS: Array<{ days: number; label: string }> = [
  { days: 7, label: '7 days' },
  { days: 30, label: '30 days' },
  { days: 90, label: '90 days' },
  { days: 0, label: 'All time' },
];

const readToken = (): string => {
  const raw = window.location.hash.replace(/^#/, '').trim();
  return /^[A-Za-z0-9_-]{20,120}$/.test(raw) ? raw : '';
};

const num = (n: number | undefined) => (n ?? 0).toLocaleString('en-IN');

function Stat({ label, value, hint }: { label: string; value: number; hint?: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3">
      <p className="text-2xl font-semibold text-dark-text">{num(value)}</p>
      <p className="mt-0.5 text-[13px] text-dark-muted">{label}</p>
      {hint && <p className="mt-1 text-[11px] text-dark-muted/80">{hint}</p>}
    </div>
  );
}

export default function PartnerDashboardPage() {
  const [token, setToken] = useState<string | null>(null);
  const [session, setSession] = useState<string | null>(null);
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Dashboard | null>(null);
  const [statement, setStatement] = useState<{ month: string; body: string } | null>(null);

  useEffect(() => {
    const t = readToken();
    setToken(t);
    if (t) setSession(readSession(t));
  }, []);

  const load = useCallback(async (s: string, period: number) => {
    const res = await portalGet<Dashboard>(`/dashboard?days=${period}`, s);
    if (res.ok) {
      setData(res.data);
      setError('');
      return;
    }
    if (res.status === 401) {
      if (token) clearSession(token);
      setSession(null);
      setData(null);
      return;
    }
    setError(res.error);
  }, [token]);

  useEffect(() => {
    if (session) void load(session, days);
  }, [session, days, load]);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (!token || pin.length !== 6 || busy) return;
    setBusy(true);
    setError('');
    const res = await portalPost<{ session: string }>('/signin', { token, pin });
    setBusy(false);
    if (!res.ok) {
      setError(res.error);
      setPin('');
      return;
    }
    writeSession(token, res.data.session);
    setSession(res.data.session);
  }

  async function openStatement(month: string) {
    if (!session) return;
    const res = await portalGet<{ month: string; body: string }>(`/statement?month=${month}`, session);
    if (res.ok) setStatement(res.data);
    else setError(res.error);
  }

  const f = data?.funnel;
  const refusals = useMemo(() => Object.entries(f?.refusals ?? {}).sort((a, b) => b[1] - a[1]), [f]);
  const sources = useMemo(() => Object.entries(f?.sources ?? {}).sort((a, b) => b[1] - a[1]), [f]);
  const quarter = data?.quarters?.[0];

  // ── not a real link ──────────────────────────────────────────────────────────────────────────
  if (token === '') {
    return (
      <Shell>
        <p className="text-[15px] leading-relaxed text-dark-muted">
          This page needs the private link we sent you. Open that link again — it ends in a long code
          after a <span className="text-dark-text">#</span>.
        </p>
      </Shell>
    );
  }
  if (token === null) return <Shell><p className="text-sm text-dark-muted">Loading…</p></Shell>;

  // ── the PIN ──────────────────────────────────────────────────────────────────────────────────
  if (!session) {
    return (
      <Shell>
        <form onSubmit={signIn} className="w-full space-y-4">
          <div>
            <h1 className="text-xl font-semibold text-dark-text">Your partner dashboard</h1>
            <p className="mt-2 text-[15px] leading-relaxed text-dark-muted">
              Enter the 6-digit PIN we sent you separately from this link.
            </p>
          </div>
          <input
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            maxLength={6}
            value={pin}
            onChange={(ev) => setPin(ev.target.value.replace(/\D/g, '').slice(0, 6))}
            aria-label="Your 6-digit PIN"
            className="w-full rounded-2xl border border-white/[0.1] bg-white/[0.03] px-5 py-4 text-center text-3xl font-semibold tracking-[0.4em] text-dark-text outline-none focus:border-primary-soft"
          />
          {error && <p className="text-sm text-brand-danger">{error}</p>}
          <button
            type="submit"
            disabled={pin.length !== 6 || busy}
            className="w-full rounded-xl bg-primary-solid py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-40"
          >
            {busy ? 'Checking…' : 'Open my dashboard'}
          </button>
          <p className="text-[13px] leading-relaxed text-dark-muted">
            Lost the PIN? Reply to the email we sent the link in and we will send a new link and PIN.
          </p>
        </form>
      </Shell>
    );
  }

  // ── the numbers ──────────────────────────────────────────────────────────────────────────────
  return (
    <main className="min-h-screen bg-dark-bg px-5 py-10 text-dark-text">
      <div className="mx-auto w-full max-w-3xl space-y-7">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <LogoFull className="text-xl" />
            <p className="mt-1 text-sm text-dark-muted">{data?.partner?.label ?? 'Partner dashboard'}</p>
          </div>
          <div className="flex gap-1 rounded-xl border border-white/[0.08] p-1">
            {PERIODS.map((p) => (
              <button
                key={p.days}
                onClick={() => setDays(p.days)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  days === p.days ? 'bg-white/[0.08] text-dark-text' : 'text-dark-muted hover:text-dark-text'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </header>

        {error && <p className="rounded-lg bg-brand-danger/10 px-3 py-2 text-sm text-brand-danger">{error}</p>}
        {!data && <p className="text-sm text-dark-muted">Loading…</p>}

        {f && (
          <>
            <ShareCard links={f.links} />

            <section aria-label="Your funnel" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Stat label="Opened your link" value={f.totals.views} />
              <Stat label="Went on to the store" value={f.totals.store_taps} hint={rateOf(f.totals.store_taps, f.totals.views, 'opens')} />
              <Stat label="Signed up with your code" value={f.totals.signup} />
              <Stat label="Started a free trial" value={f.totals.trial_start} hint={rateOf(f.totals.trial_start, f.totals.signup, 'sign-ups')} />
              <Stat label="First payments" value={f.totals.first_payment} hint={firstPaymentHint(f)} />
              <Stat label="Renewals" value={f.totals.renewal} />
            </section>

            <DailyChart funnel={f} />

            {(f.totals.refund > 0 || f.totals.cancel > 0) && (
              <p className="text-[13px] text-dark-muted">
                {num(f.totals.refund)} refunded · {num(f.totals.cancel)} turned off auto-renew
              </p>
            )}

            {sources.length > 0 && (
              <section className="rounded-2xl border border-white/[0.08] px-5 py-4">
                <h2 className="text-sm font-semibold">How they arrived</h2>
                <ul className="mt-2 space-y-1 text-[13px] text-dark-muted">
                  {sources.map(([k, n]) => (
                    <li key={k}>{num(n)} {SOURCE_WORDS[k] ?? k}</li>
                  ))}
                </ul>
              </section>
            )}

            {refusals.length > 0 && (
              <section className="rounded-2xl border border-white/[0.08] px-5 py-4">
                <h2 className="text-sm font-semibold">Entered your code, but it could not be used</h2>
                <ul className="mt-2 space-y-1 text-[13px] text-dark-muted">
                  {refusals.map(([k, n]) => (
                    <li key={k}>{num(n)} {REFUSAL_WORDS[k] ?? k}</li>
                  ))}
                </ul>
                <p className="mt-2 text-[12px] leading-relaxed text-dark-muted/80">
                  The offer is for people new to Loxymity: 18 or over, never a paying customer, and within
                  14 days of signing up, before they join a circle.
                </p>
                {refusals[0] && REFUSAL_TIPS[refusals[0][0]] && (
                  <p className="mt-2 text-[12px] leading-relaxed text-dark-text">{REFUSAL_TIPS[refusals[0][0]]}</p>
                )}
              </section>
            )}

            {data?.geo && <CountryMap geo={data.geo} />}

            {f.links.length > 1 && (
              <section className="overflow-hidden rounded-2xl border border-white/[0.08]">
                <h2 className="border-b border-white/[0.08] px-5 py-3 text-sm font-semibold">Your links</h2>
                <div className="divide-y divide-white/[0.06]">
                  {f.links.map((l) => (
                    <div key={l.code} className="flex items-center justify-between gap-3 px-5 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{l.label ?? l.code}</p>
                        <p className="text-[12px] text-dark-muted">
                          {l.code}
                          {l.status !== 'active' && ` · ${l.status}`}
                        </p>
                      </div>
                      <p className="shrink-0 text-right text-[12px] text-dark-muted">
                        {num(l.views)} opened · {num(l.signup)} signed up · {num(l.first_payment)} paid
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {quarter && (
              <section className="rounded-2xl border border-white/[0.08] px-5 py-4">
                <h2 className="text-sm font-semibold">This quarter ({quarter.quarter})</h2>
                <p className="mt-1 text-[13px] text-dark-muted">
                  {num(quarter.yearly_first_payments)} of 100 yearly first payments counted so far.
                </p>
              </section>
            )}

            <section className="rounded-2xl border border-white/[0.08] px-5 py-4">
              <h2 className="text-sm font-semibold">Statements</h2>
              {(data?.statements?.length ?? 0) === 0 ? (
                <p className="mt-1 text-[13px] text-dark-muted">
                  Your first Statement appears here after the month it covers.
                </p>
              ) : (
                <ul className="mt-2 divide-y divide-white/[0.06]">
                  {data!.statements.map((s) => (
                    <li key={s.month} className="flex items-center justify-between gap-3 py-2">
                      <span className="text-[13px]">
                        {s.month}
                        {s.status === 'paid' && <span className="ml-2 text-brand-success">paid</span>}
                      </span>
                      <button onClick={() => openStatement(s.month)} className="text-[13px] font-semibold text-primary-soft hover:underline">
                        Open
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {statement && (
              <section className="rounded-2xl border border-white/[0.08] px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-semibold">Statement {statement.month}</h2>
                  <button onClick={() => setStatement(null)} className="text-[13px] text-dark-muted hover:text-dark-text">Close</button>
                </div>
                <pre className="mt-3 max-h-96 overflow-auto whitespace-pre-wrap break-words text-[12px] leading-relaxed text-dark-muted">
                  {statement.body}
                </pre>
              </section>
            )}

            <footer className="space-y-2 border-t border-white/[0.08] pt-5 text-[12px] leading-relaxed text-dark-muted/80">
              <p>
                These counts are ours and are indicative. Your monthly Statement, worked out from the App
                Store and Google Play reports, is what decides what is owed.
              </p>
              <p>
                Payments can take a few minutes to appear; sign-ups appear within about five minutes.
                Refunds can arrive up to 45 days after a payment.
              </p>
              <button
                onClick={() => { if (token) clearSession(token); setSession(null); setData(null); }}
                className="text-dark-muted underline hover:text-dark-text"
              >
                Sign out of this device
              </button>
            </footer>
          </>
        )}
      </div>
    </main>
  );
}

/** "What a Statement counts", and how many of them can still be refunded (Partner Terms 4.1(f): 45 days). */
function firstPaymentHint(f: Dashboard['funnel']): string {
  const recent = Math.min(recentFirstPayments(f.series), f.totals.first_payment ?? 0);
  if (recent <= 0) return 'what a Statement counts';
  return `what a Statement counts · ${num(recent)} in the last 45 days can still be refunded`;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-dark-bg px-6 py-16">
      <div className="flex w-full max-w-sm flex-col items-center gap-6 text-center">
        <LogoFull className="text-2xl" />
        {!portalReady() ? (
          <p className="text-sm text-dark-muted">The partner dashboard is not available yet.</p>
        ) : (
          children
        )}
      </div>
    </main>
  );
}
