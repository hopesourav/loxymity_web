'use client';

import { useEffect, useState } from 'react';
import { LogoFull } from '../_components/Logo';
import { appStoreCampaignUrl, playUrlWithUtm, APP_STORE_URL, PLAY_URL } from '../_lib/appLinks';

// Short links for social posts: loxymity.com/ig, /fb, /yt (rewritten here by public/_redirects; the
// address bar keeps the short path) and loxymity.com/get. Optional ?c=<campaign> names the post.
//   • iPhone / iPad  → App Store with ct=<source>_<campaign> (attributed once NEXT_PUBLIC_APP_STORE_PT is set)
//   • Android        → Google Play with referrer utm_source / utm_medium / utm_campaign
//   • anything else  → both badges + "open this on your phone"
// Phones are sent on automatically after a moment; the buttons stay for in-app browsers that block it.
// Nothing is stored or sent anywhere by this page.

const SOURCES: Record<string, { utm: string; label: string }> = {
  ig: { utm: 'instagram', label: 'ig' },
  fb: { utm: 'facebook', label: 'fb' },
  yt: { utm: 'youtube', label: 'yt' },
  get: { utm: 'website', label: 'web' },
};

const CAMPAIGN_RE = /^[a-z0-9_]{1,24}$/;

type Target = { kind: 'ios' | 'android' | 'desktop'; shortPath: string; appStore: string | null; play: string | null };

function detect(): Target {
  const seg = window.location.pathname.split('/').filter(Boolean)[0] ?? 'get';
  const src = SOURCES[seg] ?? SOURCES.get;
  const raw = (new URL(window.location.href).searchParams.get('c') ?? '').trim().toLowerCase();
  const campaign = CAMPAIGN_RE.test(raw) ? raw : 'bio';
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  return {
    kind: ios ? 'ios' : android ? 'android' : 'desktop',
    shortPath: `loxymity.com/${SOURCES[seg] ? seg : 'get'}`,
    appStore: appStoreCampaignUrl(`${src.label}_${campaign}`),
    play: playUrlWithUtm(src.utm, 'social', campaign),
  };
}

export default function GetPage() {
  const [t, setT] = useState<Target | null>(null);

  useEffect(() => {
    const target = detect();
    setT(target);
    const go = target.kind === 'ios' ? target.appStore : target.kind === 'android' ? target.play : null;
    if (!go) return;
    const timer = window.setTimeout(() => window.location.replace(go), 400);
    return () => window.clearTimeout(timer);
  }, []);

  const appStore = t?.appStore ?? APP_STORE_URL;
  const play = t?.play ?? PLAY_URL;

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden bg-dark-bg px-6 py-16 text-center">
      <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a3" /></div>
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center gap-6">
        <LogoFull className="text-3xl" />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dark-text">
            {t?.kind === 'ios' ? 'Opening the App Store…' : t?.kind === 'android' ? 'Opening Google Play…' : 'Get Loxymity'}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-dark-muted">
            Free on iPhone and Android. Your family on one private map. Data never sold. No ads.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {appStore && t?.kind !== 'android' && (
            <a href={appStore} className="inline-flex rounded-[10px] transition-transform duration-200 hover:-translate-y-0.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/badge-app-store.svg" alt="Download on the App Store" width={144} height={48} className="h-12 w-auto" />
            </a>
          )}
          {play && t?.kind !== 'ios' && (
            <a href={play} className="inline-flex rounded-[10px] transition-transform duration-200 hover:-translate-y-0.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/badge-google-play.png"
                alt="Get it on Google Play"
                width={183}
                height={71}
                className="h-[71px] w-auto -my-[11.5px] -mx-[11.5px] max-w-none"
              />
            </a>
          )}
        </div>

        {t?.kind === 'desktop' && (
          <p className="text-sm text-dark-muted">
            On a computer? Open <strong className="text-dark-text">{t.shortPath}</strong> on your phone.
          </p>
        )}
        <a href="/" className="text-sm text-dark-muted underline hover:text-dark-text">What is Loxymity?</a>
      </div>
    </main>
  );
}
