'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { LogoFull } from '../../_components/Logo';
import { SUPPORT_EMAIL } from '../../_lib/seo';

// Alexa account linking — https://loxymity.com/alexa/link/ (Alexa v2, plan "twinkling-finding-lemur").
//
// The Alexa app opens this page with Amazon's request: ?client_id&response_type=code&state&
// redirect_uri&scope. The person types the 8-digit code their OWN Loxymity app shows (Settings →
// Alexa → Connect Alexa) or their signed-in dashboard shows (/dashboard/alexa/); the page posts it, with a Turnstile token, to the alexa-oauth edge function,
// which checks everything (the client, the EXACT redirect url, the code, the attempt caps) and answers
// the ONE url to go to — Amazon's, with our single-use code. The page never builds a redirect itself,
// Cancel included, so it can never be turned into an open redirect.
//
// Amazon's certification reviewers cannot run our app: the second form takes an email + password,
// and the server accepts it ONLY for the reviewer accounts listed on our side (anyone else's password
// is never even tried). No session is created in this browser.
//
// The page is static (output: 'export'); nothing about the request is in the HTML. Mobile first: the
// Alexa app's browser is a phone-sized webview, and pop-ups are not allowed there.

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://szsipgfrxvvkgqtpwhso.supabase.co';
// The DEV skill (client_id loxymity-alexa-dev, Loxymity's alexa/environments.json) links against the
// load-test copy, which holds no customer data; every other client goes to production, whose
// alexa-oauth refuses a client it does not know. Either server checks the redirect url itself.
const DEV_BACKENDS: Record<string, string> = {
  'loxymity-alexa-dev': 'https://wfrskzsmihmwdcytbemm.supabase.co',
};
const endpointFor = (clientId: string) => `${DEV_BACKENDS[clientId] ?? SUPABASE_URL}/functions/v1/alexa-oauth`;
// The Turnstile SITE key is public by design (BusinessEnquiryForm uses the same one).
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '0x4AAAAAAFbZLcj7Q10tq87A';
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
};
declare global { interface Window { turnstile?: Turnstile } }

type AmazonRequest = { client_id: string; response_type: string; state: string; redirect_uri: string; scope: string };

/** What Amazon sent, or null when the page was not opened by the Alexa app. */
function readRequest(): AmazonRequest | null {
  const q = new URL(window.location.href).searchParams;
  const r = {
    client_id: q.get('client_id') ?? '',
    response_type: q.get('response_type') ?? '',
    state: q.get('state') ?? '',
    redirect_uri: q.get('redirect_uri') ?? '',
    scope: q.get('scope') ?? '',
  };
  return r.client_id && r.state && r.redirect_uri && r.response_type ? r : null;
}

/** "1234 5678" as it is typed: digits only, at most 8, shown in two groups. */
function formatCode(raw: string): string {
  const d = raw.replace(/\D/g, '').slice(0, 8);
  return d.length > 4 ? `${d.slice(0, 4)} ${d.slice(4)}` : d;
}

const MESSAGES: Record<string, string> = {
  bad_code: 'That code didn’t work. Check it and try again, or get a new one — each code works once, for 10 minutes.',
  bad_login: 'That email and password didn’t work for a reviewer account.',
  not_available: 'Loxymity on Alexa isn’t available for this account yet. Please check the Loxymity app.',
  too_many_links: 'This Loxymity account is already connected to two Alexa accounts. Remove one in the Loxymity app first.',
  too_many_attempts: 'Too many tries. Please wait an hour, then get a new code.',
  busy: 'A lot of people are connecting right now. Please try again in a few minutes.',
  challenge: 'The check could not be completed. Please do it again, then connect.',
  not_configured: 'Connecting to Alexa isn’t open yet. Please try again later.',
};
const REQUEST_REASONS = new Set(['bad_client', 'bad_redirect', 'bad_response_type', 'bad_state', 'bad_request']);

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'leaving' } | { kind: 'error'; message: string };

const input =
  'w-full rounded-xl border border-dark-border bg-dark-bg px-3.5 py-3 text-dark-text placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary';

export default function AlexaLinkPage() {
  const [req, setReq] = useState<AmazonRequest | null>(null);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<'code' | 'reviewer'>('code');
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const widgetEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  useEffect(() => {
    setReq(readRequest());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!req) return;
    let cancelled = false;
    const render = () => {
      if (cancelled || !widgetEl.current || !window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(widgetEl.current, {
        sitekey: SITE_KEY,
        theme: 'dark',
        action: 'alexa_link',
        callback: (t: string) => setToken(t),
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken(''),
      });
    };
    if (window.turnstile) render();
    else {
      let s = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
      if (!s) {
        s = document.createElement('script');
        s.src = TURNSTILE_SRC;
        s.async = true;
        s.defer = true;
        document.head.appendChild(s);
      }
      s.addEventListener('load', render);
    }
    return () => { cancelled = true; };
  }, [req]);

  /** Posts to alexa-oauth and goes to the url it answers — never one built here. */
  async function post(route: 'complete' | 'cancel', extra: Record<string, string>) {
    if (!req) return;
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(`${endpointFor(req.client_id)}/${route}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...req, ...extra }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; redirect?: string; reason?: string };
      if (res.ok && body.ok && typeof body.redirect === 'string' && body.redirect.startsWith('https://')) {
        setStatus({ kind: 'leaving' });
        window.location.replace(body.redirect);
        return;
      }
      // A Turnstile token is single-use: get a fresh one for the next try.
      setToken('');
      window.turnstile?.reset(widgetId.current);
      const reason = body.reason ?? '';
      if (REQUEST_REASONS.has(reason)) {
        setStatus({ kind: 'error', message: 'This page was opened without a valid request from Alexa. Please start again from the Alexa app.' });
      } else {
        setStatus({ kind: 'error', message: MESSAGES[reason] ?? `Something went wrong. Please try again, or email ${SUPPORT_EMAIL}.` });
      }
    } catch {
      setStatus({ kind: 'error', message: 'We couldn’t reach our server. Please check your connection and try again.' });
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status.kind === 'sending' || status.kind === 'leaving') return;
    const digits = code.replace(/\D/g, '');
    if (mode === 'code' && digits.length !== 8) {
      setStatus({ kind: 'error', message: 'Please type all 8 digits of your Loxymity code.' });
      return;
    }
    if (mode === 'reviewer' && (!email.trim() || !password)) {
      setStatus({ kind: 'error', message: 'Please enter the reviewer account’s email and password.' });
      return;
    }
    if (!token) {
      setStatus({ kind: 'error', message: 'Please complete the check above the button, then connect.' });
      return;
    }
    void post('complete', mode === 'code'
      ? { code: digits, turnstile: token }
      : { email: email.trim(), password, turnstile: token });
  }

  const busy = status.kind === 'sending' || status.kind === 'leaving';

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-dark-bg px-4 py-12 text-center">
      <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a2" /></div>
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center gap-6">
        <LogoFull className="text-3xl" />
        <h1 className="text-2xl font-semibold tracking-tight text-dark-text">Connect Loxymity to Alexa</h1>

        {ready && !req && (
          <p className="text-[15px] leading-relaxed text-dark-muted" role="alert">
            Please open this page from the Alexa app: Skills → Loxymity → Enable.
          </p>
        )}

        {ready && req && (
          <form onSubmit={submit} className="card-premium w-full rounded-2xl px-5 py-5 text-left" noValidate>
            {mode === 'code' ? (
              <>
                <label htmlFor="code" className="block text-sm font-semibold text-dark-text">Your Loxymity code</label>
                <p className="mt-1 text-xs leading-relaxed text-dark-muted">
                  In the Loxymity app: Settings → Alexa → Connect Alexa, or signed in at loxymity.com/dashboard/alexa.
                  The code works once, for 10 minutes.
                </p>
                <input
                  id="code"
                  className={`${input} mt-3 text-center text-2xl font-semibold tracking-[0.2em]`}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  placeholder="1234 5678"
                  value={code}
                  onChange={(e) => setCode(formatCode(e.target.value))}
                  disabled={busy}
                  aria-describedby="link-status"
                />
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-dark-text">Amazon reviewer sign-in</p>
                <p className="mt-1 text-xs leading-relaxed text-dark-muted">
                  Only for the test account given to Amazon for certification.
                </p>
                <label htmlFor="email" className="mt-3 block text-sm text-dark-text">Email</label>
                <input id="email" type="email" autoComplete="username" className={`${input} mt-1`}
                  value={email} onChange={(e) => setEmail(e.target.value)} disabled={busy} />
                <label htmlFor="password" className="mt-3 block text-sm text-dark-text">Password</label>
                <input id="password" type="password" autoComplete="current-password" className={`${input} mt-1`}
                  value={password} onChange={(e) => setPassword(e.target.value)} disabled={busy} />
              </>
            )}

            <div ref={widgetEl} className="mt-4 flex justify-center" />

            <p id="link-status" className="mt-3 min-h-[1.25rem] text-sm text-status-sos" role="alert" aria-live="polite">
              {status.kind === 'error' ? status.message : ''}
            </p>

            <button
              type="submit"
              disabled={busy}
              className="mt-2 w-full rounded-xl bg-primary-solid py-3 text-[15px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status.kind === 'leaving' ? 'Connected — returning to Alexa…' : status.kind === 'sending' ? 'Connecting…' : 'Connect'}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void post('cancel', {})}
              className="mt-2 w-full rounded-xl border border-white/[0.1] py-2.5 text-sm font-semibold text-dark-text transition-colors hover:bg-white/5 disabled:opacity-60"
            >
              Cancel
            </button>
          </form>
        )}

        {ready && req && (
          <div className="flex flex-col items-center gap-3 text-xs leading-relaxed text-dark-muted">
            <p>
              By connecting you agree to the Loxymity <Link href="/terms/" className="underline">Terms</Link> and{' '}
              <Link href="/privacy/" className="underline">Privacy Policy</Link>. What Alexa says is also handled by
              Amazon, which may keep a recording.
            </p>
            <button
              type="button"
              className="underline"
              onClick={() => { setMode(mode === 'code' ? 'reviewer' : 'code'); setStatus({ kind: 'idle' }); }}
              disabled={busy}
            >
              {mode === 'code' ? 'Reviewing this skill for Amazon? Sign in with the test account' : 'Use a Loxymity code instead'}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
