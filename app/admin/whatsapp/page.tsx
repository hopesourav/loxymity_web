'use client';

/**
 * WhatsApp inbox: what people send the number +91 81002 47770 (Loxymity migration 0540).
 *
 * Read through admin_whatsapp_inbox() (SECURITY DEFINER, refused unless is_current_user_admin() — an aal2
 * session). Stored files (photos, stickers, voice notes, audio, video, PDF) live in the private Storage
 * bucket `whatsapp-inbox`; only an aal2 admin may sign a link to one (its read policy). Three actions need
 * WhatsApp's token, which never reaches a browser, so they go through the edge function `whatsapp-inbox`:
 * Try again (fetch a file again), Download original (any file, never stored, while WhatsApp still holds it
 * — 7 days), and Reply (text, within WhatsApp's 24-hour window).
 *
 * People's messages and files are rendered as React text and plain <img>/<audio>/<video> elements (never
 * HTML, never linkified), nothing is logged to the console, nothing is sent anywhere else. Messages,
 * replies and files are deleted after 30 days (privacy page: "Content 30 days").
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAdmin } from '../_lib/adminContext';

type MediaState = 'pending' | 'stored' | 'skipped_type' | 'skipped_size' | 'failed' | 'expired' | 'deleted';

type Reply = { body: string | null; sent_at: string; sent_by: string | null; ok: boolean; error: string | null };

/** One element of admin_whatsapp_inbox (0540) — exactly the keys the function builds. */
type Msg = {
  id: string;
  wa_message_id: string;
  from_phone: string;
  sender_name: string | null;
  received_at: string;
  msg_type: string | null;
  body: string | null;
  caption: string | null;
  handled_as: string;
  reply_text: string | null;
  reply_sent: boolean;
  media_state: MediaState | null;
  media_mime: string | null;
  media_bytes: number | null;
  media_path: string | null;
  media_checksum: 'ok' | 'mismatch' | 'none' | null;
  media_error: string | null;
  raw: Record<string, any> | null;
  reply_until: string;
  replies: Reply[];
};

const PAGE = 100;
const BUCKET = 'whatsapp-inbox';
/** WhatsApp keeps a received file downloadable this long (Meta's media docs). */
const META_HOLDS_MS = 7 * 86_400_000;
/** Signed links last an hour; Refresh signs them again. */
const LINK_SECONDS = 3600;

const TYPE_LABEL: Record<string, string> = {
  text: 'Text',
  image: 'Photo',
  sticker: 'Sticker',
  audio: 'Audio',
  video: 'Video',
  document: 'File',
  location: 'Location',
  contacts: 'Contact',
  reaction: 'Reaction',
  unsupported: 'Not passed on by WhatsApp',
  interactive: 'Button reply',
  button: 'Button reply',
};

const STATE_TEXT: Record<MediaState, string> = {
  pending: 'Saving the file…',
  stored: 'Saved',
  skipped_type: 'Not kept: this kind of file is not stored.',
  skipped_size: 'Not kept: larger than 16 MB.',
  failed: 'Could not be saved.',
  expired: 'WhatsApp no longer holds this file (it keeps them 7 days).',
  deleted: 'Deleted after 30 days.',
};

function errorText(code: string): string {
  switch (code) {
    case 'not_admin':
      return 'Not allowed: this session is not a verified admin. Sign out and sign in again with your authenticator code.';
    case 'window_closed':
      return 'WhatsApp only allows a reply within 24 hours of their last message.';
    case 'gone_at_meta':
      return 'WhatsApp no longer holds this file (it keeps them 7 days).';
    case 'already_stored':
      return 'That file is already saved. The list has been refreshed.';
    case 'not_configured':
      return 'The WhatsApp token is not set on the server.';
    case 'too_large':
      return 'The file is larger than WhatsApp allows (100 MB).';
    case 'text':
      return 'Write a reply of 1 to 4,096 characters.';
    case 'not_found':
      return 'That message no longer exists. The list has been refreshed.';
    default:
      return code;
  }
}

/** The error code a whatsapp-inbox answer carries (FunctionsHttpError keeps the response). */
async function functionError(error: unknown): Promise<string> {
  const res = (error as { context?: Response })?.context;
  if (res) {
    try {
      const j = await res.clone().json();
      if (typeof j?.error === 'string' && j.error) return j.error;
    } catch { /* not JSON */ }
    return `HTTP ${res.status}`;
  }
  return 'Network error — try again.';
}

function bytesText(n: number | null): string {
  if (n == null) return '';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

/** A safe file name for "Download original": WhatsApp's own name for a document, else a plain one. */
function originalName(m: Msg): string {
  const own = String(m.raw?.document?.filename ?? '').replace(/[^A-Za-z0-9._ -]/g, '_').replace(/^\.+/, '').trim().slice(0, 120);
  return own || `whatsapp-${m.id.slice(0, 8)}`;
}

/** What a message that is not a file says, in words (location, contact, reaction, …). */
function Details({ m }: { m: Msg }) {
  const r = m.raw ?? {};
  const type = m.msg_type ?? '';
  if (type === 'location' && r.location) {
    const { latitude, longitude, name, address } = r.location;
    const lat = Number(latitude);
    const lng = Number(longitude);
    const ok = Number.isFinite(lat) && Number.isFinite(lng);
    return (
      <p className="text-sm text-dark-text">
        {[name, address].filter(Boolean).join(' · ') || 'A shared location'}
        {ok && <span className="text-dark-muted"> ({lat.toFixed(5)}, {lng.toFixed(5)}) </span>}
        {ok && (
          <a
            href={`https://www.google.com/maps?q=${lat},${lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary text-xs underline"
          >
            Open in Maps
          </a>
        )}
      </p>
    );
  }
  if (type === 'contacts' && Array.isArray(r.contacts)) {
    return (
      <div className="text-sm text-dark-text space-y-0.5">
        {r.contacts.map((c: any, i: number) => (
          <p key={i}>
            {String(c?.name?.formatted_name ?? 'A contact')}
            {Array.isArray(c?.phones) && c.phones.length > 0 && (
              <span className="text-dark-muted"> · {c.phones.map((p: any) => String(p?.phone ?? '')).filter(Boolean).join(', ')}</span>
            )}
          </p>
        ))}
      </div>
    );
  }
  if (type === 'reaction') {
    return <p className="text-sm text-dark-text">Reacted {String(r.reaction?.emoji ?? '')} to a message{r.reaction?.emoji ? '' : ' (removed a reaction)'}</p>;
  }
  if (type === 'unsupported') {
    const what = r.unsupported?.type ? String(r.unsupported.type) : 'unknown';
    return (
      <p className="text-sm text-dark-muted">
        WhatsApp does not pass this kind of message on (it said: <span className="text-dark-text font-mono">{what}</span>).
        They were asked to send it again as a normal photo or as text.
      </p>
    );
  }
  if ((type === 'interactive' || type === 'button')) {
    const t = r.interactive?.button_reply?.title ?? r.interactive?.list_reply?.title ?? r.button?.text;
    if (t) return <p className="text-sm text-dark-text">Pressed: {String(t)}</p>;
  }
  return null;
}

function MediaView({ m, url, busy, now, onRetry, onOriginal }: {
  m: Msg;
  url: string | undefined;
  busy: boolean;
  now: number;
  onRetry: () => void;
  onOriginal: () => void;
}) {
  if (!m.media_state) return null;
  const metaHolds = now - new Date(m.received_at).getTime() < META_HOLDS_MS;
  const mime = m.media_mime ?? '';
  const stored = m.media_state === 'stored';
  return (
    <div className="space-y-2">
      {stored && url && (
        mime.startsWith('image/') ? (
          // Signed Storage link; never our origin.
          <img src={url} alt="Sent to the WhatsApp number" className="max-h-80 max-w-full rounded-xl border border-dark-border" />
        ) : mime.startsWith('audio/') ? (
          <audio controls preload="none" src={url} className="w-full max-w-md" />
        ) : mime.startsWith('video/') ? (
          <video controls preload="none" src={url} className="max-h-80 max-w-full rounded-xl border border-dark-border" />
        ) : (
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary text-sm underline">Open the file ({mime})</a>
        )
      )}
      {stored && !url && <p className="text-xs text-dark-muted">Could not sign a link to the file — Refresh.</p>}
      <p className="text-xs text-dark-muted">
        {STATE_TEXT[m.media_state]}
        {m.media_mime ? ` · ${m.media_mime}` : ''}
        {m.media_bytes != null ? ` · ${bytesText(m.media_bytes)}` : ''}
        {m.media_checksum === 'mismatch' ? ' · checksum did not match WhatsApp’s' : ''}
        {m.media_error && m.media_state === 'failed' ? ` · ${m.media_error}` : ''}
      </p>
      {metaHolds && !stored && m.media_state !== 'deleted' && (
        <div className="flex flex-wrap gap-2">
          {(m.media_state === 'failed' || m.media_state === 'pending') && (
            <button
              onClick={onRetry}
              disabled={busy}
              className="px-3 py-1.5 bg-dark-surface border border-dark-border text-dark-text text-xs font-semibold rounded-xl hover:bg-dark-border disabled:opacity-40"
            >
              {busy ? 'Working…' : 'Try again'}
            </button>
          )}
          <button
            onClick={onOriginal}
            disabled={busy}
            className="px-3 py-1.5 bg-dark-surface border border-dark-border text-dark-text text-xs font-semibold rounded-xl hover:bg-dark-border disabled:opacity-40"
            title="Downloads the original from WhatsApp; it is not stored. Open files from strangers with care."
          >
            {busy ? 'Working…' : 'Download original'}
          </button>
        </div>
      )}
    </div>
  );
}

export default function WhatsAppPage() {
  const { supabase } = useAdmin();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [links, setLinks] = useState<Record<string, string>>({});
  const [phone, setPhone] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  /** False when the last read failed: never show "No messages" for a list we could not read. */
  const [listOk, setListOk] = useState(true);
  const [more, setMore] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [now, setNow] = useState(() => Date.now());

  const sign = useCallback(async (rows: Msg[]) => {
    const paths = rows.filter((m) => m.media_state === 'stored' && m.media_path).map((m) => m.media_path as string);
    if (paths.length === 0) return {};
    const { data, error: e } = await supabase.storage.from(BUCKET).createSignedUrls(paths, LINK_SECONDS);
    if (e || !data) return {};
    const out: Record<string, string> = {};
    for (const d of data) if (d.path && d.signedUrl && !d.error) out[d.path] = d.signedUrl;
    return out;
  }, [supabase]);

  const load = useCallback(async (opts: { before?: string } = {}) => {
    setError('');
    const { data, error: e } = await supabase.rpc('admin_whatsapp_inbox', {
      p_before: opts.before ?? null,
      p_phone: phone,
      p_limit: PAGE,
    });
    if (e) {
      setError(errorText(/not_admin/.test(e.message) ? 'not_admin' : e.message));
      if (!opts.before) setListOk(false);
      setLoading(false);
      return;
    }
    const rows = (Array.isArray(data) ? data : []) as Msg[];
    const signed = await sign(rows);
    if (opts.before) {
      setMsgs((old) => [...old, ...rows]);
      setLinks((old) => ({ ...old, ...signed }));
    } else {
      setMsgs(rows);
      setLinks(signed);
    }
    setMore(rows.length >= PAGE);
    setListOk(true);
    setNow(Date.now());
    setLoading(false);
  }, [supabase, phone, sign]);

  useEffect(() => { setLoading(true); load(); }, [load]);

  // Keeps "reply until" honest while the page stays open.
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  /** The newest message of each person in the list carries their reply box. */
  const newestOfPhone = useMemo(() => {
    const seen = new Set<string>();
    const out = new Set<string>();
    for (const m of msgs) {
      if (!seen.has(m.from_phone)) { seen.add(m.from_phone); out.add(m.id); }
    }
    return out;
  }, [msgs]);

  async function invoke(m: Msg, body: Record<string, unknown>) {
    setBusyId(m.id);
    setError('');
    setNotice('');
    const res = await supabase.functions.invoke('whatsapp-inbox', { body: { ...body, id: m.id } });
    return res;
  }

  async function retry(m: Msg) {
    const { data, error: e } = await invoke(m, { action: 'retry' });
    const code = e ? await functionError(e) : '';
    await load();
    if (e) setError(errorText(code));
    else if (data?.state && data.state !== 'stored') setNotice(STATE_TEXT[data.state as MediaState] ?? String(data.state));
    setBusyId(null);
  }

  async function original(m: Msg) {
    const { data, error: e } = await invoke(m, { action: 'original' });
    if (e || !(data instanceof Blob)) {
      setError(errorText(e ? await functionError(e) : 'The download was empty.'));
      setBusyId(null);
      return;
    }
    const url = URL.createObjectURL(data);
    const a = document.createElement('a');
    a.href = url;
    a.download = originalName(m);
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    setBusyId(null);
  }

  async function reply(m: Msg) {
    const text = (drafts[m.id] ?? '').trim();
    if (!text) return;
    const { data, error: e } = await invoke(m, { action: 'reply', text: text.slice(0, 4096) });
    const code = e ? await functionError(e) : '';
    if (!e && data?.ok) setDrafts((d) => { const next = { ...d }; delete next[m.id]; return next; });
    await load();
    if (e) setError(errorText(code));
    else if (data?.ok) setNotice('Reply sent.');
    setBusyId(null);
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-dark-text">WhatsApp</h1>
          <p className="text-dark-muted text-sm">
            What people send +91 81002 47770 — text, photos, voice notes, files. Kept 30 days, then deleted.
          </p>
        </div>
        <button
          onClick={() => { setLoading(true); load(); }}
          className="shrink-0 px-3 py-1.5 bg-dark-surface border border-dark-border text-dark-text text-xs font-semibold rounded-xl hover:bg-dark-border transition-colors"
        >
          Refresh
        </button>
      </div>

      <div className="bg-dark-surface border border-dark-border rounded-2xl px-5 py-4 text-sm text-dark-muted space-y-1.5">
        <p>
          <span className="text-dark-text">Saved when they arrive:</span> photos, stickers, voice notes and other
          audio, videos and PDFs up to 16 MB. Other files (Word, spreadsheets, .apk…) are not stored —
          Download original fetches them from WhatsApp, which keeps them for 7 days. Open files from strangers with care.
        </p>
        <p>
          <span className="text-dark-text">Replying:</span> WhatsApp allows a reply only within 24 hours of the
          person’s last message. Loxy already answers text automatically; your reply is sent as the number.
        </p>
      </div>

      {phone && (
        <p className="text-sm text-dark-muted">
          Showing only <span className="text-dark-text font-mono">{phone}</span> ·{' '}
          <button onClick={() => setPhone(null)} className="text-primary underline">Show everyone</button>
        </p>
      )}

      {error && <p className="text-sm text-brand-danger bg-brand-danger/10 rounded-lg px-3 py-2">{error}</p>}
      {notice && <p className="text-sm text-brand-success bg-brand-success/10 rounded-lg px-3 py-2">{notice}</p>}

      <div className="bg-dark-surface border border-dark-border rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-6 h-6 border-2 border-dark-border border-t-primary rounded-full animate-spin" />
          </div>
        ) : !listOk ? (
          <div className="px-5 py-14 text-center">
            <p className="text-dark-text font-semibold">Could not read the messages</p>
            <p className="text-dark-muted text-sm mt-1">See the message above, then Refresh.</p>
          </div>
        ) : msgs.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <p className="text-dark-text font-semibold">No messages</p>
            <p className="text-dark-muted text-sm mt-1">Messages from the last 90 days appear here (their content for 30).</p>
          </div>
        ) : (
          <div className="divide-y divide-dark-border">
            {msgs.map((m) => {
              const type = m.msg_type ?? (m.body == null ? null : 'text');
              const open = new Date(m.reply_until).getTime() > now;
              const busy = busyId === m.id;
              const isText = type === 'text';
              return (
                <div key={m.id} className="px-5 py-5 space-y-3">
                  <div className="flex items-start gap-2 flex-wrap">
                    <p className="font-semibold text-dark-text flex-1 min-w-0">
                      {m.sender_name ?? 'Unknown name'}
                      <span className="text-dark-muted font-normal text-sm font-mono"> {m.from_phone}</span>
                      {!phone && (
                        <button onClick={() => setPhone(m.from_phone)} className="ml-2 text-primary text-xs font-normal underline">
                          Only this person
                        </button>
                      )}
                    </p>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-dark-bg text-dark-muted border-dark-border">
                      {type ? (TYPE_LABEL[type] ?? type) : 'Content deleted'}
                    </span>
                    <span className="text-xs text-dark-muted">{new Date(m.received_at).toLocaleString()}</span>
                  </div>

                  {isText && m.body != null && (
                    <p className="text-sm text-dark-text whitespace-pre-wrap break-words bg-dark-bg border border-dark-border rounded-xl px-3 py-2">{m.body}</p>
                  )}
                  {m.caption && (
                    <p className="text-sm text-dark-text whitespace-pre-wrap break-words">{m.caption}</p>
                  )}
                  <Details m={m} />
                  <MediaView
                    m={m}
                    url={m.media_path ? links[m.media_path] : undefined}
                    busy={busyId !== null && busy}
                    now={now}
                    onRetry={() => retry(m)}
                    onOriginal={() => original(m)}
                  />

                  {(m.reply_text || m.replies.length > 0) && (
                    <div className="space-y-1">
                      {m.reply_text && (
                        <p className="text-xs text-dark-muted whitespace-pre-wrap break-words">
                          <span className="text-dark-text">Automatic answer{m.reply_sent ? '' : ' (not sent)'}:</span> {m.reply_text}
                        </p>
                      )}
                      {m.replies.map((r, i) => (
                        <p key={i} className="text-xs text-dark-muted whitespace-pre-wrap break-words">
                          <span className="text-dark-text">{r.ok ? 'You replied' : 'Reply failed'} · {new Date(r.sent_at).toLocaleString()}:</span>{' '}
                          {r.body ?? '(text deleted after 30 days)'}
                          {!r.ok && r.error ? ` — ${r.error}` : ''}
                        </p>
                      ))}
                    </div>
                  )}

                  {newestOfPhone.has(m.id) && (
                    open ? (
                      <div className="space-y-2">
                        <textarea
                          value={drafts[m.id] ?? ''}
                          onChange={(e) => setDrafts((d) => ({ ...d, [m.id]: e.target.value }))}
                          placeholder={`Reply to ${m.sender_name ?? m.from_phone} on WhatsApp (until ${new Date(m.reply_until).toLocaleString()})`}
                          maxLength={4096}
                          rows={2}
                          className="w-full bg-dark-bg border border-dark-border rounded-xl px-3 py-2 text-sm text-dark-text placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <button
                          onClick={() => reply(m)}
                          disabled={busyId !== null || !(drafts[m.id] ?? '').trim()}
                          className="px-3 py-1.5 bg-primary-solid text-white text-xs font-semibold rounded-xl hover:opacity-90 disabled:opacity-40"
                        >
                          {busy ? 'Sending…' : 'Send reply'}
                        </button>
                      </div>
                    ) : (
                      <p className="text-xs text-dark-muted">
                        Reply window closed — WhatsApp allows replies only within 24 hours of their last message.
                      </p>
                    )
                  )}

                  {m.raw && (
                    <details>
                      <summary className="cursor-pointer text-xs text-dark-muted">WhatsApp’s data for this message</summary>
                      <pre className="mt-2 text-xs text-dark-muted whitespace-pre-wrap break-all bg-dark-bg border border-dark-border rounded-xl px-3 py-2">
                        {JSON.stringify(m.raw, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {!loading && listOk && more && (
        <button
          onClick={() => load({ before: msgs[msgs.length - 1]?.received_at })}
          className="px-3 py-1.5 bg-dark-surface border border-dark-border text-dark-text text-xs font-semibold rounded-xl hover:bg-dark-border"
        >
          Older messages
        </button>
      )}
    </div>
  );
}
