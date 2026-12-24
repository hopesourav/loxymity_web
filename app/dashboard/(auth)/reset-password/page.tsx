'use client';

import { useState, useEffect, useRef } from 'react';
import { readAuthLink, authLinkErrorMessage, NO_AUTH_LINK, type AuthLink } from '../../_lib/authLink';
import { supabase } from '../../_lib/client';
import { IconEye, IconEyeOff, IconCheck } from '../../_components/Icons';

// = app src/lib/validation.ts and the Supabase Auth minimum (set to 8 on 2026-10-18).
const PASSWORD_MIN_LENGTH = 8;

type Stage = 'request' | 'verifying' | 'new-password' | 'done';

/**
 * The link this page was OPENED with, read at module load — before the Supabase client uses the
 * recovery token and clears the hash. Its PASSWORD_RECOVERY event fires once, and could fire before
 * the listener below existed: the page then stayed on "Send reset link". Taken once per load, so a
 * later visit in the same tab does not replay it.
 */
let linkAtLoad: AuthLink = readAuthLink();

export default function ResetPasswordPage() {
  const [stage, setStage]   = useState<Stage>('request');
  const [email, setEmail]   = useState('');
  const [pw, setPw]         = useState('');
  const [pw2, setPw2]       = useState('');
  const [showPw, setShowPw] = useState(false);
  const [message, setMessage] = useState('');
  /** Why the emailed link could not be used (expired, already used). Shown above the request form. */
  const [linkError, setLinkError] = useState('');
  const [loading, setLoading] = useState(false);
  // A ref keeps this mount's link through React's development double-mount.
  const link = useRef(linkAtLoad);

  // Supabase redirects with #access_token=...&type=recovery in the hash.
  // onAuthStateChange fires PASSWORD_RECOVERY when the token is consumed — the listener stays for
  // the case where it fires after this; getSession() covers the case where it fired before.
  useEffect(() => {
    linkAtLoad = NO_AUTH_LINK;
    let live = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setStage(s => (s === 'done' ? s : 'new-password'));
    });

    const l = link.current;
    if (l.errorCode) {
      setLinkError(authLinkErrorMessage(l, 'reset'));
    } else if (l.recovery) {
      setStage(s => (s === 'request' ? 'verifying' : s));
      // Resolves once the client has finished with the URL (it waits for its own start-up).
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (!live) return;
        // Only the session this link opened (the client keeps an earlier one if the token failed).
        if (session && l.recoveryUserId && session.user.id === l.recoveryUserId) {
          setStage(s => (s === 'done' ? s : 'new-password'));
        } else {
          setStage(s => (s === 'verifying' ? 'request' : s));
          setLinkError('This link could not be used. It may have expired or been used already. Request a new one.');
        }
      });
    }
    return () => { live = false; subscription.unsubscribe(); };
  }, []);

  async function handleRequest(e: React.FormEvent) {
    e.preventDefault();
    setLinkError('');
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/dashboard/reset-password/`,
    });
    setLoading(false);
    if (error) { setMessage(error.message); return; }
    setMessage('Check your email for a reset link.');
  }

  async function handleNewPassword(e: React.FormEvent) {
    e.preventDefault();
    if (pw !== pw2) { setMessage('Passwords do not match.'); return; }
    if (pw.length < PASSWORD_MIN_LENGTH) { setMessage(`Password must be at least ${PASSWORD_MIN_LENGTH} characters.`); return; }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setLoading(false);
    if (error) { setMessage(error.message); return; }
    setStage('done');
  }

  return (
    <div className="min-h-dvh bg-dark-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="font-display text-3xl font-bold text-dark-text">Loxymity</p>
          <p className="text-dark-muted text-sm mt-1">
            {stage === 'new-password' ? 'Set a new password' : 'Reset your password'}
          </p>
        </div>

        <div className="bg-dark-surface border border-dark-border rounded-2xl p-6">
          {stage === 'verifying' && (
            <div className="flex flex-col items-center gap-3 py-6">
              <div className="w-7 h-7 border-2 border-dark-border border-t-primary rounded-full animate-spin" />
              <p className="text-sm text-dark-muted">Checking your link…</p>
            </div>
          )}

          {stage === 'request' && (
            <form onSubmit={handleRequest} className="space-y-4">
              {linkError && <p className="text-sm text-brand-danger">{linkError}</p>}
              <div>
                <label className="block text-xs font-medium text-dark-muted mb-1.5">Email</label>
                <input
                  type="email" required autoComplete="email"
                  value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full bg-dark-bg border border-dark-border rounded-xl px-3.5 py-2.5 text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="you@example.com"
                />
              </div>
              {message && <p className="text-sm text-brand-success">{message}</p>}
              <button
                type="submit" disabled={loading}
                className="w-full bg-primary-solid hover:opacity-90 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl text-sm transition-opacity"
              >
                {loading ? 'Sending…' : 'Send reset link'}
              </button>
            </form>
          )}

          {stage === 'new-password' && (
            <form onSubmit={handleNewPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-dark-muted mb-1.5">New password</label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'} required minLength={PASSWORD_MIN_LENGTH}
                    value={pw} onChange={e => setPw(e.target.value)}
                    className="w-full bg-dark-bg border border-dark-border rounded-xl px-3.5 py-2.5 text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-primary pr-10"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPw(v => !v)}
                    className="absolute right-3 top-2.5 text-dark-muted">
                    {showPw ? <IconEyeOff size={16} /> : <IconEye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-dark-muted mb-1.5">Confirm password</label>
                <input
                  type="password" required value={pw2} onChange={e => setPw2(e.target.value)}
                  className="w-full bg-dark-bg border border-dark-border rounded-xl px-3.5 py-2.5 text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="••••••••"
                />
              </div>
              {message && <p className="text-sm text-brand-danger">{message}</p>}
              <button
                type="submit" disabled={loading}
                className="w-full bg-primary-solid hover:opacity-90 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl text-sm transition-opacity"
              >
                {loading ? 'Updating…' : 'Set new password'}
              </button>
            </form>
          )}

          {stage === 'done' && (
            <div className="text-center py-4 space-y-3">
              <div className="w-12 h-12 rounded-full bg-brand-success/20 flex items-center justify-center mx-auto">
                <IconCheck className="text-brand-success" size={22} />
              </div>
              <p className="text-sm text-dark-text font-semibold">Password updated!</p>
              <a
                href="/dashboard/login/"
                className="block w-full bg-primary-solid hover:opacity-90 text-white font-semibold py-2.5 rounded-xl text-sm transition-opacity text-center"
              >
                Sign in
              </a>
            </div>
          )}
        </div>

        <p className="text-center mt-4">
          <a href="/dashboard/login/" className="text-xs text-dark-muted hover:text-dark-text transition-colors">
            ← Back to sign in
          </a>
        </p>
      </div>
    </div>
  );
}
