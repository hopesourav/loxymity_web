'use client';

import { useEffect, useState } from 'react';
import { LogoFull } from '../_components/Logo';
import { StoreButtons } from '../_components/StoreButtons';

// "Open in Loxymity" — https://loxymity.com/o/<kind> (app repo: plan-to-add-telegram-hashed-brook.md rev 3,
// owner decision D6; contract section 7). The button under an SOS or a Care message in Telegram points here:
//   /o/sos?a=<alert id>&c=<circle id>   → the SOS screen
//   /o/care?u=<person id>&c=<circle id> → the map on that person
//   /o/telegram                          → Settings → Telegram (the bot's "Back to Loxymity")
// With the app installed, the Universal Link (public/.well-known/apple-app-site-association, `/o/*`) or Android
// App Link opens the app straight away and this page is never seen. It appears when that does not happen:
// the app is not installed, an Android build from before the Telegram release (no /o/ filter), or a browser
// inside another app that does not hand links to apps. An iPhone build from before that release opens the app
// at home (its +not-found).
//
// The "Open Loxymity" button uses the app's own scheme with the same path, so a phone that has the app opens it
// even from a browser that ignores Universal Links; a build that does not know the path opens at home. Only ids
// that look like ids are passed on (UUIDs); nothing from the URL is ever shown on the page. The page says nothing
// about what happened (the link may have been forwarded) beyond one safety line on an SOS link, and stores and
// sends nothing.

type Kind = 'sos' | 'care' | 'telegram' | null;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const KEYS: Record<Exclude<Kind, null>, string[]> = { sos: ['a', 'c'], care: ['u', 'c'], telegram: [] };

function readLink(): { kind: Kind; appUrl: string } {
  const url = new URL(window.location.href);
  const seg = url.pathname.match(/^\/o\/([a-z]+)\/?$/)?.[1];
  const kind: Kind = seg === 'sos' || seg === 'care' || seg === 'telegram' ? seg : null;
  if (!kind) return { kind, appUrl: 'loxymity://' };
  const params = new URLSearchParams();
  for (const k of KEYS[kind]) {
    const v = url.searchParams.get(k);
    if (v && UUID_RE.test(v)) params.set(k, v.toLowerCase());
  }
  const q = params.toString();
  return { kind, appUrl: `loxymity://o/${kind}${q ? `?${q}` : ''}` };
}

export default function OpenInLoxymityPage() {
  const [link, setLink] = useState<{ kind: Kind; appUrl: string }>({ kind: null, appUrl: 'loxymity://' });

  useEffect(() => {
    setLink(readLink());
  }, []);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden bg-dark-bg px-6 py-16 text-center">
      <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a3" /></div>
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center gap-6">
        <LogoFull className="text-3xl" />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-dark-text">Open the Loxymity app</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-dark-muted">
            This link opens in the Loxymity app. If it didn&rsquo;t open by itself, tap the button below.
          </p>
        </div>

        <a
          href={link.appUrl}
          className="inline-flex items-center justify-center rounded-full bg-primary-solid px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-primary-dark"
        >
          Open Loxymity
        </a>

        {link.kind === 'sos' && (
          <p className="text-sm leading-relaxed text-dark-muted">
            If someone may be in danger, call your local emergency number. Loxymity does not contact emergency services.
          </p>
        )}

        <div className="w-full border-t border-white/[0.07] pt-6">
          <p className="text-sm text-dark-muted">Don&rsquo;t have Loxymity on this phone?</p>
          <StoreButtons className="mt-4" />
        </div>

        <a href="/" className="text-sm text-dark-muted underline hover:text-dark-text">What is Loxymity?</a>
      </div>
    </main>
  );
}
