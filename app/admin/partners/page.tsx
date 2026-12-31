'use client';

/**
 * Partners — the whole programme, without SQL.
 *
 * Two places hold the truth and each is written where it lives:
 *   • partners, codes and who is credited are Supabase (migration 0541), read through one admin RPC;
 *   • dashboard links, their PINs and every count a partner sees are the portal on Neon, reached with
 *     this admin's own Supabase session (the portal checks the signature, that the session is
 *     two-factor, and that the uid is one it was told about).
 *
 * A link and its PIN are shown ONCE, when they are made. Send them by different routes — the link by
 * email, the PIN by message or phone. Lost one? Replace: that mints a new pair and signs out every
 * device that had the old one.
 */
import { useCallback, useEffect, useState } from 'react';
import { useAdmin } from '../_lib/adminContext';
import { portalGet, portalPost, portalReady } from '../../_lib/partnerPortal';
import { CountryMap } from '../../partner/CountryMap';
import type { Dashboard } from '../../_lib/partnerPortal';

type Code = { code: string; label: string | null; status: string; active_until: string | null; created_at: string };
type Partner = {
  id: string; kind: string; legal_name: string; share_pct: number; higher_share_pct: number | null;
  terms_ref: string; starts_on: string; ends_on: string | null; status: string; credited: number; codes: Code[];
};
type Console = {
  partners: Partner[];
  sync: { pushed_at: string | null; pushed_mark: string | null } | null;
  switches: { codes: boolean; portal: boolean; sync: boolean };
};
type PortalLink = { id: string; label: string | null; status: string; created_at: string; last_seen_at: string | null };
type Summary = {
  days: number;
  partners: Array<{ id: string; label: string; views: number; signups: number; dashboards: PortalLink[] }>;
};

const KINDS: Array<[string, string]> = [['CP', 'Creator / publisher'], ['AG', 'Agency'], ['CO', 'Community organisation']];
const PERIODS = [7, 30, 90, 0];
const periodLabel = (d: number) => (d === 0 ? 'All time' : `${d} days`);
const ago = (at: string | null) => (at ? new Date(at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—');

export default function PartnersPage() {
  const { supabase } = useAdmin();
  const [data, setData] = useState<Console | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [days, setDays] = useState(30);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [fresh, setFresh] = useState<{ partner: string; token: string; pin: string } | null>(null);
  const [numbers, setNumbers] = useState<{ partner: string; data: Dashboard } | null>(null);

  const token = useCallback(async () => {
    const { data: s } = await supabase.auth.getSession();
    return s.session?.access_token ?? '';
  }, [supabase]);

  const load = useCallback(async () => {
    setError('');
    const { data: d, error: e } = await supabase.rpc('admin_partner_console');
    if (e) setError(e.message);
    else setData(d as Console);
    if (portalReady()) {
      const res = await portalGet<Summary>(`/admin/summary?days=${days}`, await token());
      if (res.ok) setSummary(res.data);
      else if (res.status !== 401) setError((prev) => prev || `Portal: ${res.error}`);
    }
  }, [supabase, days, token]);

  useEffect(() => { void load(); }, [load]);

  /** One call, named at the call site so it is plain which database function each button runs. */
  async function run(call: () => PromiseLike<{ error: { message: string } | null }>) {
    setBusy(true);
    const { error: e } = await call();
    setBusy(false);
    if (e) { setError(e.message); return false; }
    await load();
    return true;
  }
  const createPartner = (args: Record<string, unknown>) => run(() => supabase.rpc('admin_create_partner', args));
  const createCode = (partnerId: string, code: string, label: string) =>
    run(() => supabase.rpc('admin_create_partner_code', { p_partner: partnerId, p_code: code, p_label: label || null }));
  const setCodeStatus = (code: string, status: string) =>
    run(() => supabase.rpc('admin_set_partner_code_status', { p_code: code, p_status: status }));

  async function link(action: 'create' | 'replace' | 'revoke', body: Record<string, unknown>, partner: string) {
    setBusy(true);
    const res = await portalPost<{ token?: string; pin?: string }>('/admin/link', { action, ...body }, await token());
    setBusy(false);
    if (!res.ok) { setError(`Portal: ${res.error}`); return; }
    if (res.data.token && res.data.pin) setFresh({ partner, token: res.data.token, pin: res.data.pin });
    await load();
  }

  async function showNumbers(id: string) {
    const res = await portalGet<Dashboard>(`/dashboard?partner=${id}&days=${days}`, await token());
    if (res.ok) setNumbers({ partner: id, data: res.data });
    else setError(`Portal: ${res.error}`);
  }

  const portalOf = (id: string) => summary?.partners.find((p) => p.id === id);

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-dark-text">Partners</h1>
          <p className="text-sm text-dark-muted">
            Codes, links and what each partner has brought in.
            {data && (
              <>
                {' '}Codes {data.switches.codes ? 'on' : 'off'} · portal {data.switches.portal ? 'on' : 'off'} ·
                {' '}sync {data.switches.sync ? 'on' : 'off'}
                {data.sync?.pushed_at ? ` (last pushed ${ago(data.sync.pushed_at)})` : ' (never pushed)'}
              </>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-xl border border-dark-border p-1">
            {PERIODS.map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${days === d ? 'bg-dark-border text-dark-text' : 'text-dark-muted'}`}
              >
                {periodLabel(d)}
              </button>
            ))}
          </div>
          <button onClick={load} className="rounded-xl border border-dark-border bg-dark-surface px-3 py-1.5 text-xs font-semibold text-dark-text hover:bg-dark-border">
            Refresh
          </button>
          <button onClick={() => setAdding((v) => !v)} className="rounded-xl bg-primary-solid px-3 py-1.5 text-xs font-semibold text-white">
            {adding ? 'Cancel' : 'Add a partner'}
          </button>
        </div>
      </div>

      {error && <p className="rounded-lg bg-brand-danger/10 px-3 py-2 text-sm text-brand-danger">{error}</p>}
      {!portalReady() && (
        <p className="rounded-lg bg-dark-surface px-3 py-2 text-sm text-dark-muted">
          The portal address is not set in this build, so link views, dashboard links and the numbers are
          not shown. Partners and codes below still work.
        </p>
      )}

      {adding && <AddPartner busy={busy} onAdd={async (a) => { if (await createPartner(a)) setAdding(false); }} />}

      {fresh && (
        <div className="rounded-2xl border border-brand-success/30 bg-brand-success/5 px-5 py-4">
          <p className="font-semibold text-dark-text">Send these two separately — they are shown only once</p>
          <Copyable label="Dashboard link" value={`https://loxymity.com/partner/#${fresh.token}`} />
          <Copyable label="PIN" value={fresh.pin} />
          <p className="mt-2 text-[12px] text-dark-muted">
            Email the link; send the PIN by message or say it on the phone. Anyone with both can see that
            partner&apos;s counts.
          </p>
          <button onClick={() => setFresh(null)} className="mt-3 text-[13px] font-semibold text-primary-soft">I have sent them</button>
        </div>
      )}

      {data?.partners.length === 0 && (
        <p className="rounded-2xl border border-dark-border bg-dark-surface px-5 py-10 text-center text-dark-muted">
          No partners yet.
        </p>
      )}

      {data?.partners.map((p) => {
        const portal = portalOf(p.id);
        return (
          <section key={p.id} className="overflow-hidden rounded-2xl border border-dark-border bg-dark-surface">
            <header className="flex flex-wrap items-start justify-between gap-3 border-b border-dark-border px-5 py-4">
              <div>
                <p className="font-semibold text-dark-text">{p.legal_name}</p>
                <p className="text-[13px] text-dark-muted">
                  {KINDS.find((k) => k[0] === p.kind)?.[1] ?? p.kind} · {p.share_pct}%
                  {p.higher_share_pct ? ` (up to ${p.higher_share_pct}%)` : ''} · {p.terms_ref} · from {p.starts_on}
                  {p.status !== 'active' && ' · ended'}
                </p>
              </div>
              <p className="text-right text-[13px] text-dark-muted">
                {portal ? `${portal.views} opened · ` : ''}{p.credited} credited
                <br />
                <button onClick={() => showNumbers(p.id)} className="font-semibold text-primary-soft hover:underline">
                  See the numbers
                </button>
              </p>
            </header>

            <div className="space-y-4 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-dark-muted">Codes</p>
                <ul className="mt-2 space-y-2">
                  {p.codes.map((c) => (
                    <li key={c.code} className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-sm text-dark-text">{c.code}</span>
                        {c.label && <span className="ml-2 text-[13px] text-dark-muted">{c.label}</span>}
                        {c.status !== 'active' && <span className="ml-2 text-[12px] text-brand-danger">{c.status}</span>}
                      </div>
                      <div className="flex items-center gap-3 text-[13px]">
                        <Copyable inline label="link" value={`https://loxymity.com/p/${c.code}`} />
                        <button
                          onClick={() => setCodeStatus(c.code, c.status === 'active' ? 'paused' : 'active')}
                          className="font-semibold text-primary-soft hover:underline"
                        >
                          {c.status === 'active' ? 'Pause' : 'Resume'}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <AddCode busy={busy} onAdd={(code, label) => createCode(p.id, code, label)} />
              </div>

              {portalReady() && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-dark-muted">Dashboard links</p>
                  <ul className="mt-2 space-y-2">
                    {(portal?.dashboards ?? []).map((d) => (
                      <li key={d.id} className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                        <span className="text-dark-muted">
                          {d.label ?? 'Dashboard'} · made {ago(d.created_at)} · last opened {ago(d.last_seen_at)}
                          {d.status !== 'active' && <span className="ml-2 text-brand-danger">revoked</span>}
                        </span>
                        <span className="flex gap-3">
                          <button onClick={() => link('replace', { id: d.id }, p.id)} className="font-semibold text-primary-soft hover:underline">Replace</button>
                          {d.status === 'active' && (
                            <button onClick={() => link('revoke', { id: d.id }, p.id)} className="font-semibold text-brand-danger hover:underline">Revoke</button>
                          )}
                        </span>
                      </li>
                    ))}
                    {(portal?.dashboards ?? []).length === 0 && <li className="text-[13px] text-dark-muted">No link yet.</li>}
                  </ul>
                  <button
                    onClick={() => link('create', { partner_id: p.id, label: p.legal_name }, p.id)}
                    disabled={busy}
                    className="mt-2 rounded-xl border border-dark-border px-3 py-1.5 text-xs font-semibold text-dark-text hover:bg-dark-border disabled:opacity-40"
                  >
                    Create a dashboard link
                  </button>
                </div>
              )}

              {numbers?.partner === p.id && <Numbers data={numbers.data} onClose={() => setNumbers(null)} />}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Numbers({ data, onClose }: { data: Dashboard; onClose: () => void }) {
  const t = data.funnel.totals;
  const rows: Array<[string, number]> = [
    ['Opened the link', t.views], ['Went to the store', t.store_taps], ['Signed up', t.signup],
    ['Trials', t.trial_start], ['First payments', t.first_payment], ['Renewals', t.renewal],
    ['Refunds', t.refund], ['Code refused', t.refused],
  ];
  return (
    <div className="rounded-xl border border-dark-border px-4 py-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-dark-muted">
          {data.days === 0 ? 'All time' : `Last ${data.days} days`}
        </p>
        <button onClick={onClose} className="text-[13px] text-dark-muted hover:text-dark-text">Close</button>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4">
        {rows.map(([label, n]) => (
          <p key={label} className="text-[13px] text-dark-muted">
            <span className="font-semibold text-dark-text">{(n ?? 0).toLocaleString('en-IN')}</span> {label}
          </p>
        ))}
      </div>
      {data.geo && <div className="mt-3"><CountryMap geo={data.geo} /></div>}
    </div>
  );
}

function Copyable({ label, value, inline }: { label: string; value: string; inline?: boolean }) {
  const [done, setDone] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(value).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); }).catch(() => {});
  };
  if (inline) {
    return <button onClick={copy} className="font-semibold text-dark-muted hover:text-dark-text">{done ? 'copied ✓' : `copy ${label}`}</button>;
  }
  return (
    <div className="mt-2 flex items-center gap-3">
      <span className="w-28 shrink-0 text-[12px] uppercase tracking-wide text-dark-muted">{label}</span>
      <code className="min-w-0 flex-1 truncate rounded-lg bg-dark-bg px-3 py-1.5 text-[13px] text-dark-text">{value}</code>
      <button onClick={copy} className="shrink-0 rounded-lg border border-dark-border px-2.5 py-1 text-xs font-semibold text-dark-text">
        {done ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

function AddCode({ busy, onAdd }: { busy: boolean; onAdd: (code: string, label: string) => void }) {
  const [code, setCode] = useState('');
  const [label, setLabel] = useState('');
  const ok = /^[A-Z0-9]{4,12}$/.test(code);
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <input
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12))}
        placeholder="NEWCODE"
        className="w-36 rounded-lg border border-dark-border bg-dark-bg px-3 py-1.5 font-mono text-sm text-dark-text"
      />
      <input
        value={label}
        onChange={(e) => setLabel(e.target.value.slice(0, 80))}
        placeholder="what it is for (optional)"
        className="w-56 rounded-lg border border-dark-border bg-dark-bg px-3 py-1.5 text-sm text-dark-text"
      />
      <button
        onClick={() => { onAdd(code, label); setCode(''); setLabel(''); }}
        disabled={!ok || busy}
        className="rounded-lg border border-dark-border px-3 py-1.5 text-xs font-semibold text-dark-text disabled:opacity-40"
      >
        Add a code
      </button>
    </div>
  );
}

function AddPartner({ busy, onAdd }: { busy: boolean; onAdd: (args: Record<string, unknown>) => void }) {
  const [kind, setKind] = useState('CP');
  const [name, setName] = useState('');
  const [share, setShare] = useState('25');
  const [higher, setHigher] = useState('');
  const [terms, setTerms] = useState('');
  const ok = name.trim().length > 1 && Number(share) > 0 && Number(share) <= 50 && terms.trim().length > 0;
  const field = 'rounded-lg border border-dark-border bg-dark-bg px-3 py-1.5 text-sm text-dark-text';
  return (
    <div className="space-y-3 rounded-2xl border border-dark-border bg-dark-surface px-5 py-4">
      <p className="font-semibold text-dark-text">New partner</p>
      <div className="flex flex-wrap gap-2">
        <select value={kind} onChange={(e) => setKind(e.target.value)} className={field}>
          {KINDS.map(([k, label]) => <option key={k} value={k}>{label}</option>)}
        </select>
        <input value={name} onChange={(e) => setName(e.target.value.slice(0, 200))} placeholder="Legal name, as on the agreement" className={`${field} w-72`} />
        <input value={share} onChange={(e) => setShare(e.target.value)} placeholder="share %" className={`${field} w-24`} />
        <input value={higher} onChange={(e) => setHigher(e.target.value)} placeholder="higher % (optional)" className={`${field} w-40`} />
        <input value={terms} onChange={(e) => setTerms(e.target.value.slice(0, 60))} placeholder="agreement reference" className={`${field} w-56`} />
      </div>
      <button
        onClick={() => onAdd({
          p_kind: kind, p_legal_name: name.trim(), p_share_pct: Number(share),
          p_higher_share_pct: higher ? Number(higher) : null, p_terms_ref: terms.trim(),
          p_starts_on: new Date().toISOString().slice(0, 10), p_ends_on: null,
        })}
        disabled={!ok || busy}
        className="rounded-xl bg-primary-solid px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
      >
        Create
      </button>
      <p className="text-[12px] text-dark-muted">
        The share and the agreement reference are ours alone — a partner never sees them on their dashboard.
      </p>
    </div>
  );
}
