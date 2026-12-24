'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useDashboard } from '../../_lib/context';
import { IconCheck, IconCopy, IconSpeaker } from '../../_components/Icons';
import AlexaEchoRequests, { pendingCount, useEchoRequests } from '../../_components/AlexaEchoRequests';

// Settings → Alexa, on the web (Loxymity's plan "the-poc-is-working", Phase 1): a person whose app has no
// Alexa screen yet gets the same 8-digit code here. Same server calls as the app (0510 / 0591 / 0592):
//   alexa_status(p_brief)                                  what is connected (brief = the poll)
//   alexa_start_link(p_terms_version, p_answers, p_time_zone)  the code, valid once for 10 minutes
//   alexa_unlink(p_link_id)                                null = every connection
//   alexa_ring_test()                                      fires the sensor + a test line; approves the Echo
//                                                          the routine opens within 2 minutes (≤ 1 / 30 s, 10 / h)
//   alexa_add_speaker()                                    a 2-minute window: the next Echo to say "open family
//                                                          locator" is added (one that should answer, not alert)
//   alexa_set_include_self(p_on)                           0596: "Include me" — the person who connected the Echo
//                                                          is one of the people it talks about (on by default)
// The code is typed on loxymity.com/alexa/link/ inside the Alexa app. This page connects, shows the routine and
// tests the Echo — and, for everyone (pilot or not), "Echos in your circles" (0594, AlexaEchoRequests): each
// Alexa someone in my circles connected, and my own yes / no for each circle. Requests waiting for my answer
// (or a page with nothing else to offer) come first; otherwise they follow my own Echo.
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
  /** 0596: the connecting person is among the people the Echo talks about. Absent = a server before 0596. */
  include_self?: boolean;
  speaker_window?: { until: string; via: string } | null;
  ring?: {
    last_at: string;
    fired_at?: string | null;
    report_status?: number | string | null;
    spoken_at?: string | null;
    approved_at?: string | null;
  } | null;
};

type Code = { code: string; expiresAt: number };
type Watch = { kind: 'ring' | 'speaker'; until: number; speakersBefore: number; prevRingAt: string | null };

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

// alexa_ring_test / alexa_add_speaker answers (the start-link ones above cover eligibility).
const ECHO_ERRORS: Record<string, string> = {
  not_linked: 'Alexa isn’t connected any more. Get a new code to connect it again.',
  not_discovered: 'Alexa hasn’t found the Loxymity alert device yet. In the Alexa app, say “Alexa, discover devices”, then try again.',
  too_soon: 'Please wait 30 seconds between tests.',
  too_many: 'That’s ten tests this hour. Please try again later.',
};

const SIGNED_OUT = 'Your phone signed this browser out of Loxymity. Sign out here and sign in again.';

const POLL_FAST_MS = 3000;    // the first 30 s after a code
const POLL_SLOW_MS = 10000;   // then every 10 s
const POLL_FOR_MS = 3 * 60 * 1000;
const RING_WATCH_MS = 60 * 1000;     // a Ring is spoken within seconds; give up watching after a minute
const SPEAKER_GRACE_MS = 5000;       // watch a little past the 2-minute window
const CODE_DONE_PAUSE_MS = 2500;     // both ticks shown, then on to the routine and Ring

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
  const [watch, setWatch] = useState<Watch | null>(null);
  const [echoError, setEchoError] = useState('');
  const [selfBusy, setSelfBusy] = useState(false);
  const [selfError, setSelfError] = useState('');
  const pollUntil = useRef(0);
  const pollStart = useRef(0);
  const { requests, reload: reloadRequests } = useEchoRequests(supabase, userId);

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

  // Once the new connection is bound and its device found, move on to the routine and Ring by itself (the
  // first production run waited on a Done nobody pressed, so Ring was never on screen). Safe: a code is only
  // offered while nothing is connected, so bound / discovered can only come from this code's link.
  useEffect(() => {
    if (!(code && status?.bound && status?.discovered)) return;
    const t = setTimeout(() => setCode(null), CODE_DONE_PAUSE_MS);
    return () => clearTimeout(t);
  }, [code, status?.bound, status?.discovered]);

  // The countdown on the code and on the add-a-speaker window.
  useEffect(() => {
    if (!code && !watch) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [code, watch]);

  // After Ring my Echo now / Add a speaker: the brief status every 3 s while this tab is visible, until the
  // Echo is added or the watch runs out (a minute for a Ring, the 2-minute window for a speaker).
  useEffect(() => {
    if (!watch) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;
    const tick = async () => {
      if (stopped || Date.now() > watch.until) return;
      if (document.visibilityState === 'visible') {
        const b = await readStatus();
        if (watch.kind === 'ring' && b?.ring?.spoken_at && (b.ring.approved_at || (b.speakers ?? 0) > 0)) return;
        if (watch.kind === 'speaker' && (b?.speakers ?? 0) > watch.speakersBefore) return;
      }
      timer = setTimeout(tick, POLL_FAST_MS);
    };
    timer = setTimeout(tick, POLL_FAST_MS);
    return () => { stopped = true; if (timer) clearTimeout(timer); };
  }, [watch, readStatus]);

  function echoErrorFor(reason: string | undefined) {
    const r = reason ?? '';
    return ECHO_ERRORS[r] ?? START_ERRORS[r] ?? START_ERRORS.try_again;
  }

  async function ringNow() {
    setBusy(true); setEchoError('');
    const { data, error: e } = await supabase.rpc('alexa_ring_test');
    setBusy(false);
    if (e) { setEchoError(e.code === '42501' ? SIGNED_OUT : START_ERRORS.try_again); return; }
    const r = data as { ok: boolean; reason?: string };
    if (!r.ok) { setEchoError(echoErrorFor(r.reason)); return; }
    setWatch({ kind: 'ring', until: Date.now() + RING_WATCH_MS, speakersBefore: status?.speakers ?? 0, prevRingAt: status?.ring?.last_at ?? null });
    setNow(Date.now());
    await readStatus();
  }

  async function addSpeaker() {
    setBusy(true); setEchoError('');
    const { data, error: e } = await supabase.rpc('alexa_add_speaker');
    setBusy(false);
    if (e) { setEchoError(e.code === '42501' ? SIGNED_OUT : START_ERRORS.try_again); return; }
    const r = data as { ok: boolean; reason?: string; until?: string };
    if (!r.ok) { setEchoError(echoErrorFor(r.reason)); return; }
    const until = r.until ? new Date(r.until).getTime() : Date.now() + 120000;
    setWatch({ kind: 'speaker', until: until + SPEAKER_GRACE_MS, speakersBefore: status?.speakers ?? 0, prevRingAt: status?.ring?.last_at ?? null });
    setNow(Date.now());
  }

  async function getCode() {
    setBusy(true); setError(''); setCopied(false);
    const { data, error: e } = await supabase.rpc('alexa_start_link', {
      p_terms_version: ALEXA_TERMS_VERSION,
      p_answers: answers,
      p_time_zone: timeZone(),
    });
    setBusy(false);
    if (e) {
      setError(e.code === '42501' ? SIGNED_OUT : START_ERRORS.try_again);
      return;
    }
    const r = data as { ok: boolean; reason?: string; code?: string; expires_at?: string };
    if (!r.ok || !r.code) { setError(START_ERRORS[r.reason ?? ''] ?? START_ERRORS.try_again); return; }
    setCode({ code: r.code, expiresAt: r.expires_at ? new Date(r.expires_at).getTime() : Date.now() + 600000 });
    pollStart.current = Date.now();
    pollUntil.current = Date.now() + POLL_FOR_MS;
  }

  // "Include me": off always works; on needs a live connection (and this browser not signed out by a phone).
  async function setIncludeSelf(on: boolean) {
    setSelfBusy(true); setSelfError('');
    const { data, error: e } = await supabase.rpc('alexa_set_include_self', { p_on: on });
    setSelfBusy(false);
    if (e) { setSelfError(e.code === '42501' ? SIGNED_OUT : START_ERRORS.try_again); return; }
    const r = data as { ok: boolean; reason?: string };
    if (!r.ok) { setSelfError(ECHO_ERRORS[r.reason ?? ''] ?? START_ERRORS.try_again); return; }
    await readStatus();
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

  const requestsBlock = requests && requests.circles.length > 0
    ? <AlexaEchoRequests supabase={supabase} requests={requests} reload={reloadRequests} signedOutText={SIGNED_OUT} />
    : null;

  if (unavailable) {
    return (
      <div className="max-w-xl space-y-4">
        {header}
        {requestsBlock ?? <div className={card}><p className="text-sm text-dark-muted">Alexa isn’t available yet.</p></div>}
      </div>
    );
  }
  if (!status) {
    return <div className="max-w-xl">{header}<div className={card}><p className="text-sm text-dark-muted">Loading…</p></div></div>;
  }

  const connected = (status.live_links ?? 0) > 0;
  const eligible = status.eligibility === 'ok';
  const requestsFirst = pendingCount(requests) > 0 || (!eligible && !connected);
  const left = code ? Math.max(0, Math.round((code.expiresAt - now) / 1000)) : 0;

  const steps = [
    { done: !!status.bound, label: 'Connected to your Amazon account' },
    { done: !!status.discovered, label: 'The “Loxymity alert” device is in the Alexa app' },
  ];

  // The Echo card: a Ring is "ours" once the server's last ring is a new one (never an older test's ticks).
  const speakers = status.speakers ?? 0;
  const ring = status.ring ?? null;
  const ringOurs = watch?.kind === 'ring' && !!ring && ring.last_at !== watch.prevRingAt;
  const ringWatching = watch?.kind === 'ring' && now <= watch.until && !(ring?.spoken_at && ringOurs);
  const ringRefused = !!ring && !ring.fired_at && Number(ring.report_status) >= 400;
  const ringSteps = [
    { done: !!ring?.fired_at, label: 'Sent to Alexa' },
    { done: !!ring?.spoken_at, label: 'Your Echo said the test (its light ring glows, then it speaks)' },
    { done: !!ring?.approved_at || (!!ring?.spoken_at && speakers > 0), label: 'This Echo is added' },
  ];
  const speakerAdded = watch?.kind === 'speaker' && speakers > watch.speakersBefore;
  const speakerLeft = watch?.kind === 'speaker' ? Math.max(0, Math.round((watch.until - SPEAKER_GRACE_MS - now) / 1000)) : 0;
  const speakerWatching = watch?.kind === 'speaker' && !speakerAdded && now <= watch.until;

  return (
    <div className="max-w-xl space-y-4">
      {header}

      {requestsFirst && requestsBlock}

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
          {!status.discovered && (
            <p className="text-sm text-dark-muted">
              Waiting for Alexa to find the Loxymity alert device. In the Alexa app, say “Alexa, discover devices”.
            </p>
          )}
          <p className="text-sm text-dark-muted">
            Who your Echo talks about: each person in your circles says yes for themselves, for each circle — here on
            loxymity.com under Alexa, and in the Loxymity app after its next update. Until someone does, your Echo says
            the test, and an SOS from your circle without a name.
          </p>
          <p className="text-sm text-dark-muted">Ask your Echo: “Alexa, ask family locator where is Papa?”</p>
          {typeof status.include_self === 'boolean' && (
            <div className="space-y-1.5 border-t border-dark-border pt-3">
              <label className="flex items-center justify-between gap-3 text-sm text-dark-text">
                <span>Include me</span>
                <input type="checkbox" role="switch" checked={status.include_self} disabled={selfBusy}
                  onChange={(ev) => { void setIncludeSelf(ev.target.checked); }}
                  className="w-4 h-4 accent-primary disabled:opacity-40" />
              </label>
              <p className="text-xs text-dark-muted">
                Your Echo can say where you are, and say when you arrive at or leave your circle’s places. Anyone near it
                can hear. Off: it still says when you send an SOS, without your name.
              </p>
              {selfError && <p className="text-sm text-brand-danger" role="alert">{selfError}</p>}
            </div>
          )}
          <button onClick={disconnect} disabled={busy}
            className="text-sm font-semibold text-brand-danger hover:underline disabled:opacity-50">Disconnect Alexa</button>
        </div>
      )}

      {connected && !code && status.discovered && (
        <div className={card + ' space-y-3'}>
          <p className="text-sm font-semibold text-dark-text">Make your Echo say alerts — once, in the Alexa app</p>
          <ol className="space-y-1.5 text-sm text-dark-text list-decimal list-inside">
            <li>More › Routines › +</li>
            <li>When this happens › Smart Home › <strong>Loxymity alert</strong> › Detects motion</li>
            <li>Add action › Skills › <strong>Loxymity</strong></li>
            <li>Alexa will respond from › your Echo › Save</li>
          </ol>
          <p className="text-xs text-dark-muted">See two “Loxymity” skills? Disable the older one.</p>
        </div>
      )}

      {connected && !code && status.discovered && (
        <div className={card + ' space-y-3'}>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-dark-text">Your Echo</p>
            <p className="text-xs text-dark-muted">{speakers === 1 ? '1 Echo added' : `${speakers} Echos added`}</p>
          </div>
          <p className="text-sm text-dark-muted">
            Ring my Echo now sends a test alert. The Echo your routine opens says it, and is added.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={ringNow} disabled={busy || ringWatching}
              className="bg-primary-solid text-white font-semibold rounded-xl px-4 py-2.5 text-sm disabled:opacity-40">
              {ringWatching ? 'Listening…' : 'Ring my Echo now'}
            </button>
            <button onClick={addSpeaker} disabled={busy || speakerWatching}
              className="border border-dark-border text-dark-text font-semibold rounded-xl px-4 py-2.5 text-sm disabled:opacity-40">
              Add a speaker
            </button>
          </div>
          {echoError && <p className="text-sm text-brand-danger" role="alert">{echoError}</p>}

          {ringOurs && (
            <ul className="space-y-2" aria-live="polite">
              {ringSteps.map((s) => (
                <li key={s.label} className="flex items-center gap-2 text-sm">
                  <span className={s.done ? 'text-brand-success' : 'text-dark-muted'}><IconCheck size={15} /></span>
                  <span className={s.done ? 'text-dark-text' : 'text-dark-muted'}>{s.label}</span>
                </li>
              ))}
            </ul>
          )}
          {ringOurs && ringRefused && (
            <p className="text-sm text-dark-text">
              Amazon didn’t take the alert. Check that Loxymity is enabled in the Alexa app, or disconnect here and connect again.
            </p>
          )}
          {ringOurs && !ringWatching && !ringRefused && !ring?.spoken_at && (
            <p className="text-sm text-dark-text">
              {ring?.fired_at
                ? 'Nothing heard? Check the routine: when Loxymity alert detects motion, open the Loxymity skill — and that “Alexa will respond from” names this Echo. If it lit up but stayed quiet, turn its volume up.'
                : 'Alexa didn’t get the alert. Please try again in a minute.'}
            </p>
          )}

          {watch?.kind === 'speaker' && (
            <p className="text-sm text-dark-text" aria-live="polite">
              {speakerAdded
                ? '✓ Echo added.'
                : speakerLeft > 0
                  ? `Within ${Math.floor(speakerLeft / 60)}:${String(speakerLeft % 60).padStart(2, '0')}, say to that Echo: “Alexa, open family locator.”`
                  : 'Time’s up. Tap Add a speaker to try again.'}
            </p>
          )}
        </div>
      )}

      {eligible && !connected && !code && (
        <div className={card + ' space-y-4'}>
          <ul className="space-y-2 text-sm text-dark-text">
            <li>✓ Your Echo says things like “Papa arrived at Home.”</li>
            <li>✓ An SOS from your circle is always said.</li>
            <li className="text-dark-muted">• Anyone near the Echo can hear it.</li>
            <li className="text-dark-muted">• Only people who say yes themselves are included.</li>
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
            className="w-full bg-primary-solid text-white font-semibold rounded-xl py-3 text-sm disabled:opacity-40">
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
            <li>Come back here: this page ticks each step, then shows the routine and Ring my Echo now.</li>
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
            <button onClick={() => setCode(null)} className="w-full bg-primary-solid text-white font-semibold rounded-xl py-3 text-sm">Done</button>
          )}
        </div>
      )}

      {!requestsFirst && requestsBlock}
    </div>
  );
}
