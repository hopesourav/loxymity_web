#!/usr/bin/env node
/**
 * Tell Bing (and the other IndexNow engines: Yandex, Seznam, Naver, Yep) that pages on loxymity.com
 * changed, so they re-crawl them now instead of on their own schedule. ChatGPT search and Microsoft
 * Copilot answer from Bing's index, so this is the fastest way for a new or changed page to reach
 * them. Google does not use IndexNow — submit the sitemap in Search Console instead.
 *
 * The key below is public by design: IndexNow checks that https://loxymity.com/<key>.txt holds it,
 * which proves the submitter controls the site. Never delete that file while this key is in use.
 *
 * Usage (Node 18+, no dependencies):
 *   node scripts/indexnow.mjs --since 2026-12-30     # every sitemap URL whose lastmod is on/after
 *   node scripts/indexnow.mjs --all                  # every URL in the live sitemap
 *   node scripts/indexnow.mjs https://loxymity.com/switch/ https://loxymity.com/compare/
 *   add --dry-run to print the list without sending it.
 *
 * Run it after a deploy is live (it reads the LIVE sitemap). Submit only pages that really
 * changed: engines lower trust in hosts that resubmit unchanged URLs.
 */

const HOST = 'loxymity.com';
const KEY = '4289f268974880c12291e9db809e03ac';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const all = args.includes('--all');
const sinceIdx = args.indexOf('--since');
const since = sinceIdx >= 0 ? args[sinceIdx + 1] : null;
const explicit = args.filter((a, i) => /^https?:\/\//.test(a) && args[i - 1] !== '--since');

async function sitemapUrls() {
  const res = await fetch(`https://${HOST}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: (m[1].match(/<loc>(.*?)<\/loc>/) || [])[1],
    lastmod: (m[1].match(/<lastmod>(.*?)<\/lastmod>/) || [])[1] || '',
  }));
}

async function main() {
  if (!explicit.length && !all && !since) {
    console.error('Say which pages: --since YYYY-MM-DD, --all, or a list of URLs. Add --dry-run to preview.');
    process.exit(2);
  }
  if (since && !/^\d{4}-\d{2}-\d{2}$/.test(since)) throw new Error('--since needs a date like 2026-12-30');

  let urls = explicit;
  if (!urls.length) {
    const entries = await sitemapUrls();
    urls = entries.filter((e) => all || e.lastmod.slice(0, 10) >= since).map((e) => e.loc);
  }
  urls = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
  if (!urls.length) {
    console.log('Nothing to submit.');
    return;
  }

  const key = await fetch(KEY_LOCATION).then((r) => (r.ok ? r.text() : ''));
  if (key.trim() !== KEY) throw new Error(`${KEY_LOCATION} does not hold the key — deploy it first`);

  console.log(`${urls.length} URL(s):\n  ${urls.join('\n  ')}`);
  if (dryRun) {
    console.log('(dry run — nothing sent)');
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
  });
  // 200 = accepted; 202 = accepted, key check still pending; 403 = key not valid; 422 = URLs not
  // on this host; 429 = too many requests.
  const text = await res.text();
  console.log(`IndexNow answered HTTP ${res.status}${text ? `: ${text.slice(0, 300)}` : ''}`);
  if (res.status !== 200 && res.status !== 202) process.exit(1);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
