'use client';

import { useCallback, useEffect, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';

// "Echos in your circles" (Loxymity 0594) — the web twin of the app's Settings → Alexa section, for EVERY adult,
// pilot or not: one card per circle, each Alexa connected by someone in it ("Ravi’s Alexa · Connected by Ravi on
// 21 Dec · 2 Echos"), and my own answer for that circle. Same server calls as the app:
//   alexa_echo_requests()                                       the circles, the Echos and my answers
//   alexa_set_consent(p_linker, p_allow, p_circles,              my answer for ONE circle; a no always works,
//                     p_wording_version, p_app_version)          a yes on a browser another phone signed out = 42501
// "Whose Alexa": Amazon never tells us the Amazon account holder's own name, so it is the Loxymity person who
// connected it. A no is never shown to the person who connected it (they see "Asked"). Nothing is offered as
// "Allow" while Private location is on (no Echo can say where that person is). The server decides the rest.

export const ALEXA_CONSENT_WORDING = 'alexa-consent-2027-02';   // = the app's ALEXA_CONSENT_WORDING
const APP_VERSION = 'web';                                       // recorded in the consent history

export type EchoState = 'allowed' | 'declined' | 'pending';
export type Echo = {
  linker_id: string;
  name: string;
  linked_at: string | null;
  speakers: number;
  state: EchoState;
  answered_at: string | null;
};
export type EchoCircle = { circle_id: string; circle_name: string; hidden_here: boolean; echos: Echo[] };
export type EchoRequests = { private_location: boolean; ghost: boolean; me_name: string | null; circles: EchoCircle[] };

const STATES: readonly EchoState[] = ['allowed', 'declined', 'pending'];

/** The server's answer; rows it does not understand are dropped, anything else unexpected = null. */
export function parseEchoRequests(data: unknown): EchoRequests | null {
  const d = data as Record<string, unknown> | null;
  if (!d || typeof d !== 'object' || d.ok !== true) return null;
  const circles = (Array.isArray(d.circles) ? d.circles : []) as Record<string, unknown>[];
  return {
    private_location: d.private_location === true,
    ghost: d.ghost === true,
    me_name: typeof d.me_name === 'string' && d.me_name.trim() ? d.me_name : null,
    circles: circles
      .filter((c) => c && typeof c.circle_id === 'string')
      .map((c) => ({
        circle_id: c.circle_id as string,
        circle_name: typeof c.circle_name === 'string' ? c.circle_name : 'Circle',
        hidden_here: c.hidden_here === true,
        echos: ((Array.isArray(c.echos) ? c.echos : []) as Record<string, unknown>[])
          .filter((e) => e && typeof e.linker_id === 'string' && STATES.includes(e.state as EchoState))
          .map((e) => ({
            linker_id: e.linker_id as string,
            name: typeof e.name === 'string' && e.name.trim() ? e.name : 'Someone',
            linked_at: typeof e.linked_at === 'string' ? e.linked_at : null,
            speakers: typeof e.speakers === 'number' && e.speakers > 0 ? Math.floor(e.speakers) : 0,
            state: e.state as EchoState,
            answered_at: typeof e.answered_at === 'string' ? e.answered_at : null,
          })),
      }))
      .filter((c) => c.echos.length > 0),
  };
}

export function pendingCount(r: EchoRequests | null): number {
  return r ? r.circles.reduce((n, c) => n + c.echos.filter((e) => e.state === 'pending').length, 0) : 0;
}

function day(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function connectedLine(e: Echo): string {
  const date = day(e.linked_at);
  if (!date) return `Connected by ${e.name}`;
  if (e.speakers === 0) return `Connected by ${e.name} on ${date} · no Echo added yet`;
  return `Connected by ${e.name} on ${date} · ${e.speakers} ${e.speakers === 1 ? 'Echo' : 'Echos'}`;
}

export function answerLine(e: Echo): string {
  const date = day(e.answered_at);
  if (e.state === 'allowed') return date ? `Allowed on ${date}` : 'Allowed';
  if (e.state === 'declined') return date ? `Not allowed · ${date}` : 'Not allowed';
  return 'Waiting for your answer';
}

// alexa_set_consent's answers (not_signed_in cannot happen on the signed-in dashboard).
export const CONSENT_ERRORS: Record<string, string> = {
  cant_include: 'This Echo can’t include you right now. Their Alexa may have been disconnected.',
  bad_request: 'Something went wrong. Please try again.',
  try_again: 'Something went wrong. Please try again.',
};

/** The requests and my answers; read once per sign-in and again after every answer. */
export function useEchoRequests(supabase: SupabaseClient, userId: string) {
  const [requests, setRequests] = useState<EchoRequests | null>(null);

  const reload = useCallback(async () => {
    const { data, error } = await supabase.rpc('alexa_echo_requests');
    // PGRST202 (a server without 0594) or any other error: no section, never a broken page.
    if (error) { setRequests(null); return; }
    setRequests(parseEchoRequests(data));
  }, [supabase]);

  useEffect(() => { void reload(); }, [userId, reload]);
  return { requests, reload };
}

export default function AlexaEchoRequests({ supabase, requests, reload, signedOutText }: {
  supabase: SupabaseClient;
  requests: EchoRequests;
  reload: () => Promise<void>;
  signedOutText: string;
}) {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<{ key: string; text: string } | null>(null);
  const allowable = !requests.private_location;

  async function answer(e: Echo, c: EchoCircle, allow: boolean) {
    if (busy) return;
    if (allow && !allowable) return;
    if (allow && !window.confirm(
      `Let ${e.name}’s Echo say where you are in ${c.circle_name}?\n\n`
      + 'It could say when you arrive at or leave this circle’s places, and answer “where is …?” with a nearby '
      + `landmark or an area — never a street. Anyone near the Echo can hear it, and Amazon may keep it in ${e.name}’s voice history.\n\n`
      + 'You can turn it off here at any time.',
    )) return;
    const key = `${e.linker_id}:${c.circle_id}`;
    setBusy(key); setError(null);
    const { data, error: err } = await supabase.rpc('alexa_set_consent', {
      p_linker: e.linker_id,
      p_allow: allow,
      p_circles: [c.circle_id],
      p_wording_version: ALEXA_CONSENT_WORDING,
      p_app_version: APP_VERSION,
    });
    setBusy(null);
    if (err) {
      // One phone: a yes from a browser another phone signed out is raised (42501), never answered.
      setError({ key, text: err.code === '42501' ? signedOutText : CONSENT_ERRORS.try_again });
      return;
    }
    const r = data as { ok?: boolean; reason?: string } | null;
    if (!r?.ok) { setError({ key, text: CONSENT_ERRORS[r?.reason ?? ''] ?? CONSENT_ERRORS.try_again }); }
    await reload();
  }

  const card = 'bg-dark-surface border border-dark-border rounded-2xl p-5';

  return (
    <section className="space-y-3" aria-labelledby="alexa-requests-title">
      <div>
        <h2 id="alexa-requests-title" className="text-base font-semibold text-dark-text">Echos in your circles</h2>
        <p className="text-sm text-dark-muted">
          People in your circles who connected Alexa. For each circle, you choose whether their Echo can say where you are.
        </p>
      </div>
      {requests.private_location ? (
        <p className="text-sm text-dark-text">Private location is on, so no Echo can say where you are.</p>
      ) : requests.ghost ? (
        <p className="text-sm text-dark-text">While Ghost mode is on, nothing is said about you.</p>
      ) : null}
      <p className="text-xs text-dark-muted">
        Their Echo could say when you arrive at or leave this circle’s places, and answer “where is …?” with a nearby
        landmark or an area — never a street. Anyone near it can hear.
      </p>

      {requests.circles.map((c) => (
        <div key={c.circle_id} className={card + ' space-y-4'}>
          <p className="text-sm font-semibold text-dark-text">{c.circle_name}</p>
          {c.echos.map((e) => {
            const key = `${e.linker_id}:${c.circle_id}`;
            const saving = busy === key;
            const allowed = e.state === 'allowed';
            return (
              <div key={key} className="space-y-2">
                <div>
                  <p className="text-sm font-semibold text-dark-text">{e.name}’s Alexa</p>
                  <p className="text-xs text-dark-muted">{connectedLine(e)}</p>
                  <p className={'text-xs ' + (e.state === 'pending' ? 'text-primary font-semibold' : 'text-dark-muted')}>
                    {answerLine(e)}
                  </p>
                </div>
                {e.state === 'pending' ? (
                  <div className="flex flex-wrap gap-3">
                    {allowable && (
                      <button onClick={() => { void answer(e, c, true); }} disabled={!!busy}
                        className="bg-primary-solid text-white font-semibold rounded-xl px-4 py-2 text-sm disabled:opacity-40">
                        {saving ? 'One moment…' : 'Allow'}
                      </button>
                    )}
                    <button onClick={() => { void answer(e, c, false); }} disabled={!!busy}
                      className="border border-dark-border text-dark-text font-semibold rounded-xl px-4 py-2 text-sm disabled:opacity-40">
                      Don’t allow
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-between gap-3 text-sm text-dark-text">
                    <span>Let {e.name}’s Echo say where I am</span>
                    <input type="checkbox" role="switch" checked={allowed}
                      // Turning ON is a new yes (never under Private location); turning off always works.
                      disabled={!!busy || (!allowed && !allowable)}
                      onChange={(ev) => { void answer(e, c, ev.target.checked); }}
                      className="w-4 h-4 accent-primary disabled:opacity-40" />
                  </label>
                )}
                {error?.key === key && <p className="text-sm text-brand-danger" role="alert">{error.text}</p>}
              </div>
            );
          })}
          {c.hidden_here && (
            <p className="text-xs text-dark-muted">You hide your location from this circle, so nothing is said about you here.</p>
          )}
        </div>
      ))}
    </section>
  );
}
