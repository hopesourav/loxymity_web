'use client';

import { useEffect, useState } from 'react';
import { LogoFull } from '../_components/Logo';
import { StoreButtons } from '../_components/StoreButtons';
import { DOWNLOAD_URL, PLAY_URL, playUrlWithReferrer } from '../_lib/appLinks';
import { lookUpCountry, pingVisit } from '../_lib/partnerPortal';

// Partner code landing page — https://loxymity.com/p/<CODE> (app repo: 0541 server, 0542 switch,
// src/lib/partnerCode.ts). A creator, an agency or a company shares it; the page never names them.
//
// With the app installed, Android's App Link opens the app, which keeps the code and sends it once
// sign-up finishes. iPhones open this page (the code is not in the apple-app-site-association yet:
// older iPhone builds have no /p route), so iPhone users copy the code and type or paste it in the
// app's code field during setup.
//   • Android without the app: the Play badge carries `referrer=partner=<CODE>`; Play hands it to
//     the first launch.
//   • Copy is a TAP (iOS Safari only writes the clipboard from a gesture).
//   • The offer and its rules below are the Partner Terms' customer offer (version 1.1): the 13th
//     month of a yearly plan is free and added automatically before the first yearly renewal, in
//     addition to any store free trial. The server decides who qualifies; this page only explains.
//
// Never claim real time, instant alerts, encryption, 24/7 monitoring or user numbers here.

const CODE_RE = /^[A-Z0-9]{4,12}$/;

function readCode(): string | null {
  const url = new URL(window.location.href);
  const fromPath = url.pathname.match(/\/p\/([A-Za-z0-9-]+)\/?$/)?.[1];
  const raw = (fromPath ?? url.searchParams.get('code') ?? '').replace(/[\s-]/g, '').toUpperCase();
  return CODE_RE.test(raw) ? raw : null;
}

export default function PartnerCodePage() {
  const [code, setCode] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [copy, setCopy] = useState<'idle' | 'done' | 'failed'>('idle');

  useEffect(() => {
    const found = readCode();
    setCode(found);
    setReady(true);
    if (!found) return;
    // Counted on the partner portal (Neon), never here and never on the app's own database: the code,
    // the day and nothing else — nothing is stored in the browser, so a reload counts again. Only once the
    // page has really been looked at for a moment, so a bot that loads and leaves is not a visit.
    // The country is asked once, now, so the view ping and a store tap can both carry it.
    void lookUpCountry();
    const timer = setTimeout(() => {
      if (document.visibilityState === 'visible') pingVisit(found, 'view');
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const play = code ? playUrlWithReferrer('partner', code) : PLAY_URL;

  const onCopy = () => {
    if (!code) return;
    if (!navigator.clipboard) { setCopy('failed'); return; }
    navigator.clipboard.writeText(code).then(() => setCopy('done')).catch(() => setCopy('failed'));
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden bg-dark-bg px-6 py-16 text-center">
      <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a3" /></div>
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center gap-6">
        <LogoFull className="text-3xl" />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dark-text">Your 13th month is on us</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-dark-muted">
            Loxymity helps families see where each other is and get help in an emergency. With this code,
            a <strong className="text-dark-text">yearly plan gets its 13th month free</strong>, added automatically.
          </p>
        </div>

        {ready && code && (
          <div className="card-premium w-full rounded-2xl px-5 py-4">
            <p className="text-xs text-dark-muted">Your code</p>
            <p className="mt-1 text-3xl font-semibold tracking-[0.2em] text-primary-soft">{code}</p>
            <button
              type="button"
              onClick={onCopy}
              className="mt-3 w-full rounded-xl border border-white/[0.1] py-2.5 text-sm font-semibold text-dark-text transition-colors hover:bg-white/5"
            >
              {copy === 'done' ? 'Copied ✓' : copy === 'failed' ? 'Couldn’t copy — type the code instead' : 'Copy code'}
            </button>
          </div>
        )}

        {ready && !code && (
          <p className="text-sm text-dark-muted">This link looks incomplete. Ask the person who shared it for the code.</p>
        )}

        <StoreButtons playHref={play} onStoreTap={() => code && pingVisit(code, 'store_tap')} />
        {DOWNLOAD_URL && (
          <a href={DOWNLOAD_URL} className="text-sm font-semibold text-primary-soft hover:underline">Other ways to get the app</a>
        )}

        <p className="text-[13px] leading-relaxed text-dark-muted">
          After installing, sign up, then tap <strong className="text-dark-text">Have a referral code?</strong> when you
          set up your circle and enter {code ? <strong className="text-dark-text">{code}</strong> : 'the code'}.
          On Android, installing from the button above brings the code with it.
        </p>

        <section className="w-full rounded-2xl border border-white/[0.08] px-5 py-4 text-left" aria-labelledby="offer-terms">
          <h2 id="offer-terms" className="text-sm font-semibold text-dark-text">How the offer works</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-dark-muted">
            <li>For people new to Loxymity, aged 18 or over, who have never had a Loxymity plan.</li>
            <li>Enter the code within 14 days of signing up, before you create or join a circle.</li>
            <li>One code per person. It cannot be combined with a referral code.</li>
            <li>
              On a yearly plan, your 13th month is free. We add it automatically, about a week before your first
              yearly renewal, on top of any free trial the App Store or Google Play gives you.
            </li>
            <li>Monthly plans don&apos;t include the free month. If you cancel before your first renewal, there is nothing to add.</li>
            <li>
              We may change or end this offer for new sign-ups. If your code was accepted, you keep it. The{' '}
              <a href="/terms/#plans" className="underline hover:text-dark-text">Terms of Service</a> apply.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
