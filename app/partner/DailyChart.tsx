'use client';

/**
 * Day by day on the partner dashboard: link opens and sign-ups with the code, one small bar chart each.
 *
 * Two charts, never one with two scales: opens are usually tens of times the sign-ups, and a shared axis would flatten
 * the sign-ups to nothing (a second y-axis is worse — it invents a relationship). The portal already sends the daily
 * numbers (`funnel.series`, up to 92 days, days with nothing left out); days with nothing are drawn as zero here.
 * Hover a bar for the day; the same numbers as a table under the charts (screen readers, keyboards, print).
 */
import { useMemo, useState } from 'react';
import type { Funnel } from '../_lib/partnerPortal';
import { CHART_DAYS_MAX, fillDays, istToday, type DayRow } from './dashboardRules';

const dayLabel = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const num = (n: number) => n.toLocaleString('en-IN');

const BAR = 6;
const GAP = 2; // the surface gap between adjacent bars
const H = 56;

/** One rounded-top bar anchored on the baseline. */
function barPath(x: number, h: number): string {
  if (h <= 0) return '';
  const r = Math.min(2, h, BAR / 2);
  const y = H - h;
  return `M${x} ${H}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + BAR - r}Q${x + BAR} ${y} ${x + BAR} ${y + r}V${H}Z`;
}

function Bars({ title, unit, rows, pick }: {
  title: string;
  unit: (n: number) => string;
  rows: DayRow[];
  pick: (r: DayRow) => number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(0, ...rows.map(pick));
  const total = rows.reduce((s, r) => s + pick(r), 0);
  const width = rows.length * (BAR + GAP);
  const shown = hover === null ? null : rows[hover];

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[13px] font-semibold text-dark-text">{title}</h3>
        <p className="text-[12px] text-dark-muted" aria-live="polite">
          {shown ? `${dayLabel(shown.day)}: ${unit(pick(shown))}` : max > 0 ? `most in a day: ${num(max)}` : ''}
        </p>
      </div>
      <svg
        viewBox={`0 0 ${width} ${H + 1}`}
        preserveAspectRatio="none"
        className="mt-2 h-16 w-full"
        role="img"
        aria-label={`${title}: ${unit(total)} from ${dayLabel(rows[0].day)} to ${dayLabel(rows[rows.length - 1].day)}`}
        onMouseLeave={() => setHover(null)}
      >
        <line x1={0} y1={H + 0.5} x2={width} y2={H + 0.5} className="stroke-white/15" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        {rows.map((r, i) => {
          const v = pick(r);
          const h = max > 0 ? Math.max(v > 0 ? 2 : 0, (v / max) * (H - 2)) : 0;
          const x = i * (BAR + GAP) + GAP / 2;
          return (
            <g key={r.day}>
              {h > 0 && <path d={barPath(x, h)} className={hover === i ? 'fill-primary-soft' : 'fill-primary-solid'} />}
              {/* The hit target is the whole column, wider and taller than the bar. */}
              <rect x={i * (BAR + GAP)} y={0} width={BAR + GAP} height={H + 1} fill="transparent"
                onMouseEnter={() => setHover(i)} onClick={() => setHover(i)}>
                <title>{`${dayLabel(r.day)}: ${unit(v)}`}</title>
              </rect>
            </g>
          );
        })}
      </svg>
      <div className="mt-1 flex justify-between text-[11px] text-dark-muted">
        <span>{dayLabel(rows[0].day)}</span>
        <span>{dayLabel(rows[rows.length - 1].day)}</span>
      </div>
    </div>
  );
}

export function DailyChart({ funnel, nowMs }: { funnel: Funnel; nowMs?: number }) {
  const rows = useMemo(() => fillDays(funnel.series ?? [], funnel.from, istToday(nowMs)), [funnel, nowMs]);
  if (rows.length < 2 || rows.every((r) => r.views === 0 && r.signups === 0)) return null;
  const cut = funnel.from === null || funnel.from < rows[0].day;

  return (
    <section className="rounded-2xl border border-white/[0.08] px-5 py-4" aria-label="Day by day">
      <h2 className="text-sm font-semibold">Day by day</h2>
      {cut && <p className="mt-0.5 text-[12px] text-dark-muted">The last {CHART_DAYS_MAX} days.</p>}
      <div className="mt-3 space-y-5">
        <Bars title="Opened your link" unit={(n) => `${num(n)} ${n === 1 ? 'opening' : 'openings'}`} rows={rows} pick={(r) => r.views} />
        <Bars title="Signed up with your code" unit={(n) => `${num(n)} ${n === 1 ? 'sign-up' : 'sign-ups'}`} rows={rows} pick={(r) => r.signups} />
      </div>
      <details className="mt-4 text-[12px] text-dark-muted">
        <summary className="cursor-pointer hover:text-dark-text">Show as a table</summary>
        <table className="mt-2 w-full text-left">
          <thead>
            <tr><th className="py-1 font-semibold">Day</th><th className="py-1 text-right font-semibold">Opened</th><th className="py-1 text-right font-semibold">Signed up</th></tr>
          </thead>
          <tbody>
            {rows.filter((r) => r.views > 0 || r.signups > 0).reverse().map((r) => (
              <tr key={r.day} className="border-t border-white/[0.06]">
                <td className="py-1">{dayLabel(r.day)}</td>
                <td className="py-1 text-right">{num(r.views)}</td>
                <td className="py-1 text-right">{num(r.signups)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
