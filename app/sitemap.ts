import type { MetadataRoute } from 'next';
import { COMPARISONS } from './compare/_data';
import { FEATURES } from './features/_data';
import { USE_CASES } from './for/_data';

// Static export: written to out/sitemap.xml at build time. Public pages only.
export const dynamic = 'force-static';

const BASE = 'https://loxymity.com';

/**
 * `lastModified` = the day the page's CONTENT last changed (Bing and Google use it to decide what
 * to re-crawl). Set it by hand when you change a page — never to the build time, which would tell
 * every crawler that every page changed on every deploy.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/pricing/`, lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/help/`, lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/help/alexa/`, lastModified: '2026-12-24', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/help/telegram/`, lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/about/`, lastModified: '2026-12-20', changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/features/`, lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.8 },
    // Who it's for, and how it compares (competitive AEO pass, 2026-12-20). Comparison pages carry
    // their own checked date: re-check the other product's pages, then move the date with the content.
    { url: `${BASE}/for/`, lastModified: '2026-12-20', changeFrequency: 'monthly', priority: 0.8 },
    ...USE_CASES.map((u) => ({
      url: `${BASE}/for/${u.slug}/`,
      lastModified: u.slug === 'ageing-parents' ? '2026-12-30' : '2026-12-20',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${BASE}/compare/`, lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/switch/`, lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.8 },
    ...COMPARISONS.map((c) => ({
      url: `${BASE}/compare/${c.slug}/`,
      // Marketing pass 2026-12-30 rewrote every comparison page; facts keep their own checked date.
      lastModified: c.checkedIso > '2026-12-30' ? c.checkedIso : '2026-12-30',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    // Feature pages: one date for all while they change together; give a page its own when it changes alone.
    ...FEATURES.map((f) => ({
      url: `${BASE}/features/${f.slug}/`,
      lastModified: f.slug === 'care-alerts' ? '2026-12-30' : '2026-12-20',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${BASE}/business/`, lastModified: '2026-12-20', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/privacy/`, lastModified: '2026-12-27', changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/terms/`, lastModified: '2026-12-27', changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/delete-account/`, lastModified: '2026-12-27', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/places/suggest/`, lastModified: '2026-11-16', changeFrequency: 'yearly', priority: 0.3 },
  ];
}
