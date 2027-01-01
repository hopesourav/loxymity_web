'use client';

/**
 * "Share your code" — the top of the partner dashboard. The code, the link, a QR code for print (community
 * organisations hand out flyers), and one line ready to paste. Before it, a partner with ONE code never saw their own
 * code or link on the dashboard: "Your links" appeared only with two or more.
 *
 * The line starts with "Ad:" because Partner Terms 14.1 ask for every post to be labelled as advertising at the start,
 * and it describes only what the app does (Schedule 4) — the same words as the /p/ page.
 */
import { useMemo, useState } from 'react';
import { qrMatrix, qrSvg } from '../_lib/qr';
import { leadLink, partnerLink, shareLine, type LinkRow } from './dashboardRules';

function useCopy(): [string | null, (what: string, text: string) => void] {
  const [done, setDone] = useState<string | null>(null);
  const copy = (what: string, text: string) => {
    if (!navigator.clipboard) { setDone(`${what}:failed`); return; }
    navigator.clipboard.writeText(text).then(() => setDone(what)).catch(() => setDone(`${what}:failed`));
  };
  return [done, copy];
}

/** A 1024 px PNG of the QR code (print), drawn from the SVG in the browser — nothing is uploaded. */
function downloadPng(svg: string, code: string) {
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, 0, 1024, 1024);
    const a = document.createElement('a');
    a.download = `loxymity-${code}-qr.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
  };
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function ShareCard({ links }: { links: LinkRow[] }) {
  const lead = leadLink(links);
  const [done, copy] = useCopy();
  const svg = useMemo(() => (lead ? qrSvg(qrMatrix(partnerLink(lead.code)), 1024) : ''), [lead]);
  if (!lead) return null;
  const link = partnerLink(lead.code);
  const line = shareLine(lead.code);
  const label = (what: string, idle: string) => (done === what ? 'Copied ✓' : done === `${what}:failed` ? 'Couldn’t copy' : idle);
  const paused = lead.status !== 'active';

  return (
    <section className="rounded-2xl border border-white/[0.08] px-5 py-4" aria-label="Share your code">
      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <p className="text-[12px] text-dark-muted">Your code</p>
            <p className="text-3xl font-semibold tracking-[0.2em] text-primary-soft">{lead.code}</p>
            {paused && <p className="mt-1 text-[12px] text-brand-danger">This code is {lead.status}: it credits no one until it is active again.</p>}
          </div>
          <div>
            <p className="text-[12px] text-dark-muted">Your link</p>
            <p className="break-all text-sm text-dark-text">{link.replace('https://', '')}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => copy('link', link)} className="rounded-lg border border-white/[0.1] px-3 py-1.5 text-[13px] font-semibold text-dark-text hover:bg-white/5">
              {label('link', 'Copy link')}
            </button>
            <button onClick={() => copy('code', lead.code)} className="rounded-lg border border-white/[0.1] px-3 py-1.5 text-[13px] font-semibold text-dark-text hover:bg-white/5">
              {label('code', 'Copy code')}
            </button>
            <button onClick={() => downloadPng(svg, lead.code)} className="rounded-lg border border-white/[0.1] px-3 py-1.5 text-[13px] font-semibold text-dark-text hover:bg-white/5">
              Download QR code
            </button>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`} width={128} height={128}
          alt={`QR code that opens ${link.replace('https://', '')}`} className="rounded-lg" />
      </div>

      <div className="mt-4 rounded-xl bg-white/[0.03] px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[12px] font-semibold text-dark-text">A line you can post</p>
          <button onClick={() => copy('line', line)} className="text-[12px] font-semibold text-primary-soft hover:underline">
            {label('line', 'Copy')}
          </button>
        </div>
        <p className="mt-1 text-[13px] leading-relaxed text-dark-muted">{line}</p>
        <p className="mt-2 text-[11px] leading-relaxed text-dark-muted/80">
          Keep “Ad:” at the start, or use the platform’s paid-partnership label — every post must say it is advertising
          (Partner Terms 14.1). The link carries your code into the app on Android and on iPhones that have it; someone new on an iPhone copies the code on the link’s page and pastes it in the app.
        </p>
      </div>

      {links.length > 1 && (
        <p className="mt-3 text-[12px] text-dark-muted">You have {links.length} codes. Each one is listed under “Your links” below.</p>
      )}
    </section>
  );
}
