'use client';

/**
 * Where a partner's link is opened and their first payments come from — by country only.
 *
 * Land is a grid of dots with no borders drawn anywhere (public/partner/world-dots.json, made from
 * Natural Earth, public domain): a country map would have to draw disputed borders, and India's rules on
 * how its own border is shown apply to us. Each country with numbers gets a bubble at its label point.
 *
 * The portal sends only countries that reached `geo.min` in the period; the rest arrive already added up
 * as "Other", so nothing here can name a country with one or two visits.
 */
import { useEffect, useState } from 'react';
import type { GeoKind, GeoSummary } from '../_lib/partnerPortal';

type WorldDots = {
  width: number;
  height: number;
  dot: number;
  dots: number[];
  labels: Record<string, [number, number]>;
};

let worldAsk: Promise<WorldDots | null> | null = null;
const loadWorld = () =>
  (worldAsk ??= fetch('/partner/world-dots.json')
    .then((r) => (r.ok ? (r.json() as Promise<WorldDots>) : null))
    .catch(() => null));

const KINDS: Array<[GeoKind, string]> = [
  ['view', 'Opened your link'],
  ['store_tap', 'Went to the store'],
  ['first_payment', 'First payments'],
];

const names = (() => {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' });
  } catch {
    return null;
  }
})();
export const countryName = (code: string): string => {
  try {
    return names?.of(code) ?? code;
  } catch {
    return code;
  }
};

const num = (n: number) => n.toLocaleString('en-IN');
const LIST_MAX = 8;

/** One path for all the land dots: thousands of elements would be slow to draw on a phone. */
function dotsPath(w: WorldDots): string {
  const r = w.dot;
  let d = '';
  for (let i = 0; i + 1 < w.dots.length; i += 2) {
    const x = w.dots[i];
    const y = w.dots[i + 1];
    d += `M${(x - r).toFixed(1)} ${y}a${r} ${r} 0 1 0 ${(2 * r).toFixed(1)} 0a${r} ${r} 0 1 0 ${(-2 * r).toFixed(1)} 0`;
  }
  return d;
}

export function CountryMap({ geo }: { geo: GeoSummary }) {
  const [kind, setKind] = useState<GeoKind>('view');
  const [world, setWorld] = useState<WorldDots | null>(null);
  const [land, setLand] = useState('');

  useEffect(() => {
    let live = true;
    void loadWorld().then((w) => {
      if (!live || !w) return;
      setWorld(w);
      setLand(dotsPath(w));
    });
    return () => {
      live = false;
    };
  }, []);

  const s = geo[kind];
  const max = s.countries[0]?.n ?? 0;
  const shown = s.countries.slice(0, LIST_MAX);
  const rest = s.countries.slice(LIST_MAX).reduce((sum, c) => sum + c.n, 0) + s.other;
  const label = KINDS.find(([k]) => k === kind)?.[1] ?? '';

  return (
    <section className="rounded-2xl border border-white/[0.08] px-5 py-4" aria-label="Where they are">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">Where they are</h2>
        <div className="flex gap-1" role="tablist" aria-label="What to show on the map">
          {KINDS.map(([k, text]) => (
            <button
              key={k}
              role="tab"
              aria-selected={kind === k}
              onClick={() => setKind(k)}
              className={`rounded-full px-2.5 py-1 text-[12px] ${
                kind === k ? 'bg-white/10 font-semibold text-dark-text' : 'text-dark-muted hover:text-dark-text'
              }`}
            >
              {text}
            </button>
          ))}
        </div>
      </div>

      {world && (
        <svg
          viewBox={`0 0 ${world.width} ${world.height}`}
          className="mt-3 w-full text-white/15"
          role="img"
          aria-label={
            shown.length
              ? `${label}, by country: ${shown.map((c) => `${countryName(c.country)} ${num(c.n)}`).join(', ')}`
              : `${label}: no country to show yet`
          }
        >
          <path d={land} fill="currentColor" />
          {s.countries.map((c) => {
            const at = world.labels[c.country];
            if (!at || max === 0) return null;
            const r = 5 + 22 * Math.sqrt(c.n / max);
            return (
              <g key={c.country}>
                <circle cx={at[0]} cy={at[1]} r={r} className="fill-primary-solid" fillOpacity={0.45} />
                <circle cx={at[0]} cy={at[1]} r={r} className="stroke-primary-solid" fill="none" strokeWidth={1.5} />
                <title>{`${countryName(c.country)}: ${num(c.n)}`}</title>
              </g>
            );
          })}
        </svg>
      )}

      {shown.length > 0 ? (
        <ol className="mt-3 space-y-1.5">
          {shown.map((c) => (
            <li key={c.country} className="flex items-center gap-3 text-[13px]">
              <span className="w-32 shrink-0 truncate text-dark-text">{countryName(c.country)}</span>
              <span className="h-1.5 flex-1 rounded-full bg-white/[0.06]">
                <span
                  className="block h-1.5 rounded-full bg-primary-solid"
                  style={{ width: `${Math.max(4, Math.round((100 * c.n) / max))}%` }}
                />
              </span>
              <span className="w-14 shrink-0 text-right text-dark-muted">{num(c.n)}</span>
            </li>
          ))}
          {rest > 0 && (
            <li className="flex items-center gap-3 text-[13px] text-dark-muted">
              <span className="w-32 shrink-0">Other countries</span>
              <span className="flex-1" />
              <span className="w-14 shrink-0 text-right">{num(rest)}</span>
            </li>
          )}
        </ol>
      ) : (
        <p className="mt-3 text-[13px] text-dark-muted">
          {s.total > 0
            ? `${num(s.total)} so far, spread over countries with fewer than ${geo.min} each.`
            : 'Nothing yet in this period.'}
        </p>
      )}

      <p className="mt-3 text-[12px] leading-relaxed text-dark-muted/80">
        By country only. A country is named once it has at least {geo.min} in this period; smaller ones are
        added up as &ldquo;Other countries&rdquo;, so no one can be picked out. Payments use the country of
        the buyer&rsquo;s app store.
      </p>
    </section>
  );
}
