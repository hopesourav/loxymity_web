'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useDashboard } from '../../_lib/context';
import { IconCheck, IconCopy, IconSpeaker } from '../../_components/Icons';

// Settings → Alexa, on the web (Loxymity's plan "the-poc-is-working", Phase 1): a person whose app has no
// Alexa screen yet gets the same 8-digit code here. Same server calls as the app (0510 / 0591 / 0592):
//   alexa_status(p_brief)                                  what is connected (brief = the poll)
//   alexa_start_link(p_terms_version, p_answers, p_time_zone)  the code, valid once for 10 minutes
//   alexa_unlink(p_link_id)                                null = every connection
// The code is typed on loxymity.com/alexa/link/ inside the Alexa app. Choosing who Alexa talks about, the
// routine and the test come with the app's own Alexa screen; this page only connects.
//
// Wording rules (plan §3.5): say "family locator" for what people SAY, "Loxymity" for what they see in the
// Alexa app; never "track", "monitor", "instant" or an emergency claim; Alexa never sells a plan.

const ALEXA_TERMS_VERSION = 'alexa-2027-01';

type Brief = {
  ok: boolean;
  reason?: string;
  eligibility?: 'ok' | 'needs_age' | 'closed' | 'not_available' | string;
  live_links?: number;
  bound?: boolean;
  discovered?: boolean;
  speakers?: number;
};

type Code = { code: string; expiresAt: number };

const START_ERRORS: Record<string, string> = {
  closed: 'Alexa isn’t open for your account yet. We’re adding families a few at a time.',
  not_available: 'Alexa isn’t available for this account.',
  needs_age: 'Alexa is for adults. Confirm your age in the Loxymity app first, then come back.',
  too_many_links: 'Two Echo households are already connected. Disconnect one first.',
  full: 'Alexa is full for now. We’re opening more places soon — please try again in a few days.',
  too_many_codes: 'You’ve asked for five codes in the last hour. Please try again later.',
  try_again: 'Something went wrong. Please try again.',
  bad_request: 'Something went wrong. Please try again.',
};

const POLL_FAST_MS = 3000;    // the first 30 s after a code
const POLL_SLOW_MS = 10000;   // then every 10 s
const POLL_FOR_MS = 3 * 60 * 1000;

function timeZone(): string | null {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch { return null; }
}

function grouped(code: string) {
  return code.length === 8 ? `${code.slice(0, 4)} ${code.slice(4)}` : code;
}

export default function AlexaPage() {
  const { supabase, userId } = useDashboard();
  const [status, setStatus] = useState<Brief | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [answers, setAnswers] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [code, setCode] = useState<Code | null>(null);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const pollUntil = useRef(0);
  const pollStart = useRef(0);

  const readStatus = useCallback(async () => {
    const { data, error: e } = await supabase.rpc('alexa_status', { p_brief: true });
    if (e) {
      // PGRST202: this server has no Alexa yet (or an older one) — say so, never a broken screen.
      if (e.code === 'PGRST202') setUnavailable(true);
      return null;
    }
    const b = data as Brief;
    setStatus(b);
    return b;
  }, [supabase]);

  useEffect(() => { void readStatus(); }, [userId, readStatus]);

  // The poll after a code: only while this tab is visible, 3 s then 10 s, for 3 minutes, stopping once
  // Amazon's account is bound and the sensor found.
  useEffect(() => {
    if (!code) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = async () => {
      if (Date.now() > pollUntil.current) return;
      if (document.visibilityState === 'visible') {
        const b = await readStatus();
        if (b?.bound && b?.discovered) return;
      }
      const fast = Date.now() - pollStart.current < 30000;
      timer = setTimeout(tick, fast ? POLL_FAST_MS : POLL_SLOW_MS);
    };
    timer = setTimeout(tick, POLL_FAST_MS);
    return () => { if (timer) clearTimeout(timer); };
  }, [code, readStatus]);

  // The countdown on the code.
  useEffect(() => {
    if (!code) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [code]);

  async function getCode() {
    setBusy(true); setError(''); setCopied(false);
    const { data, error: e } = await supabase.rpc('alexa_start_link', {
      p_terms_version: ALEXA_TERMS_VERSION,
      p_answers: answers,
      p_time_zone: timeZone(),
    });
    setBusy(false);
    if (e) {
      setError(e.code === '42501'
        ? 'Your phone signed this browser out of Loxymity. Sign out here and sign in again.'
        : START_ERRORS.try_again);
      return;
    }
    const r = data as { ok: boolean; reason?: string; code?: string; expires_at?: string };
    if (!r.ok || !r.code) { setError(START_ERRORS[r.reason ?? ''] ?? START_ERRORS.try_again); return; }
    setCode({ code: r.code, expiresAt: r.expires_at ? new Date(r.expires_at).getTime() : Date.now() + 600000 });
    pollStart.current = Date.now();
    pollUntil.current = Date.now() + POLL_FOR_MS;
  }

  async function disconnect() {
    if (!window.confirm('Disconnect Alexa? Your Echo stops saying Loxymity alerts and answering questions, and the Loxymity alert device leaves the Alexa app.')) return;
    setBusy(true);
    await supabase.rpc('alexa_unlink', { p_link_id: null });
    setBusy(false); setCode(null);
    await readStatus();
  }

  async function copy() {
    if (!code) return;
    try { await navigator.clipboard.writeText(code.code); setCopied(true); } catch { /* the code is on screen */ }
  }

  const card = 'bg-dark-surface border border-dark-border rounded-2xl p-5';
  const header = (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center"><IconSpeaker size={20} /></div>
      <div>
        <h1 className="text-xl font-bold text-dark-text">Alexa</h1>
        <p className="text-sm text-dark-muted">Hear family alerts on your Echo</p>
      </div>
    </div>
  );

  if (unavailable) {
    return <div className="max-w-xl">{header}<div className={card}><p className="text-sm text-dark-muted">Alexa isn’t available yet.</p></div></div>;
  }
  if (!status) {
    return <div className="max-w-xl">{header}<div className={card}><p className="text-sm text-dark-muted">Loading…</p></div></div>;
  }

  const connected = (status.live_links ?? 0) > 0;
  const eligible = status.eligibility === 'ok';
  const left = code ? Math.max(0, Math.round((code.expiresAt - now) / 1000)) : 0;

  const steps = [
    { done: !!status.bound, label: 'Connected to your Amazon account' },
    { done: !!status.discovered, label: 'The “Loxymity alert” device is in the Alexa app' },
  ];

  return (
    <div className="max-w-xl space-y-4">
      {header}

      {!eligible && !connected && (
        <div className={card}>
          <p className="text-sm text-dark-text">{START_ERRORS[status.eligibility ?? ''] ?? START_ERRORS.not_available}</p>
        </div>
      )}

      {connected && !code && (
        <div className={card + ' space-y-3'}>
          <p className="text-sm font-semibold text-dark-text">Alexa is connected</p>
          <ul className="space-y-2">
            {steps.map((s) => (
              <li key={s.label} className="flex items-center gap-2 text-sm">
                <span className={s.done ? 'text-brand-success' : 'text-dark-muted'}><IconCheck size={15} /></span>
                <span className={s.done ? 'text-dark-text' : 'text-dark-muted'}>{s.label}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-dark-muted">
            Next, in the Loxymity app: choose who your Echo talks about (each person says yes on their own phone), make the
            routine, and test it. That screen comes with the app’s next update.
          </p>
          <p className="text-sm text-dark-muted">Ask your Echo: “Alexa, ask family locator where is Papa?”</p>
          <button onClick={disconnect} disabled={busy}
            className="text-sm font-semibold text-brand-danger hover:underline disabled:opacity-50">Disconnect Alexa</button>
        </div>
      )}

      {eligible && !connected && !code && (
        <div className={card + ' space-y-4'}>
          <ul className="space-y-2 text-sm text-dark-text">
            <li>✓ Your Echo says things like “Papa arrived at Home.”</li>
            <li>✓ An SOS from your circle is always said.</li>
            <li className="text-dark-muted">• Anyone near the Echo can hear it.</li>
            <li className="text-dark-muted">• Only people who say yes on their own phone are included.</li>
            <li className="text-dark-muted">• Amazon may keep what Alexa says in your voice history.</li>
            <li className="text-dark-muted">• Loxymity is not an emergency service and does not contact emergency responders.</li>
          </ul>
          <label className="flex items-center justify-between gap-3 text-sm text-dark-text">
            <span>Answer “where is…?” questions</span>
            <input type="checkbox" checked={answers} onChange={(e) => setAnswers(e.target.checked)} className="w-4 h-4 accent-primary" />
          </label>
          <p className="text-xs text-dark-muted">Free plans include 50 spoken alerts and 10 questions a month. An SOS is never counted.</p>
          <label className="flex items-start gap-2 text-sm text-dark-text">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 w-4 h-4 accent-primary" />
            <span>I agree to the <Link href="/terms/#alexa" className="text-primary hover:underline">Loxymity Alexa terms</Link> and have read the <Link href="/privacy/#alexa" className="text-primary hover:underline">privacy notice</Link>.</span>
          </label>
          {error && <p className="text-sm text-brand-danger" role="alert">{error}</p>}
          <button onClick={getCode} disabled={!agreed || busy}
            className="w-full bg-primary text-white font-semibold rounded-xl py-3 text-sm disabled:opacity-40">
            {busy ? 'One moment…' : 'Get my Alexa code'}
          </button>
        </div>
      )}

      {code && (
        <div className={card + ' space-y-4'}>
          <div className="text-center">
            <p className="text-xs text-dark-muted">Your code</p>
            <p className="text-4xl font-bold tracking-widest text-dark-text my-2 tabular-nums" aria-live="polite">{grouped(code.code)}</p>
            <p className="text-xs text-dark-muted">
              {left > 0 ? `Works once · ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} left` : 'This code has run out.'}
            </p>
            <button onClick={copy} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              {copied ? <IconCheck size={15} /> : <IconCopy size={15} />}{copied ? 'Copied' : 'Copy code'}
            </button>
          </div>
          <ol className="space-y-2 text-sm text-dark-text list-decimal list-inside">
            <li>In the Alexa app, open the <strong>Loxymity</strong> skill — from Amazon’s invite email, or search Skills for “Loxymity” — and tap <strong>Enable</strong>.</li>
            <li>When it asks you to sign in, type this code.</li>
            <li>Come back here: this page ticks each step.</li>
          </ol>
          <ul className="space-y-2" aria-live="polite">
            {steps.map((s) => (
              <li key={s.label} className="flex items-center gap-2 text-sm">
                <span className={s.done ? 'text-brand-success' : 'text-dark-muted'}><IconCheck size={15} /></span>
                <span className={s.done ? 'text-dark-text' : 'text-dark-muted'}>{s.label}</span>
              </li>
            ))}
          </ul>
          {left === 0 && !status.bound && (
            <button onClick={getCode} disabled={busy} className="text-sm font-semibold text-primary">Get a new code</button>
          )}
          {status.bound && status.discovered && (
            <button onClick={() => setCode(null)} className="w-full bg-primary text-white font-semibold rounded-xl py-3 text-sm">Done</button>
          )}
        </div>
      )}
    </div>
  );
}
