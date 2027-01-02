import type { Metadata } from 'next';
import { APP_STORE_URL, PLAY_URL } from './appLinks';
import { BUSINESS_EMAIL } from './business';
import { formatPrice, planPrice } from './pricing';

/**
 * Search and AI-answer metadata, in ONE place (SEO/AEO pass, 2026-11-23).
 *
 * Why it matters: search engines and AI assistants (ChatGPT search, Gemini / Google AI Mode,
 * Perplexity, Claude, Copilot) describe Loxymity from what they can read here. So every page states
 * the same facts about the same entity:
 *  - `ORG_NODE`  — who makes Loxymity. `name` is the BRAND (what people search for); the LLP is the
 *    `legalName`. Its `sameAs` lists our own profiles, so an engine can tie them to this site.
 *  - `APP_NODE`  — the app itself; `sameAs` are the two store listings.
 *  - `pageMeta()` — canonical URL + a social preview with THIS page's title. Next.js replaces the
 *    root layout's `openGraph` object instead of merging it, so a page that set only a title used to
 *    share as the home page.
 *
 * Claims rules are the landing page's (app/page.tsx header): only what a shipped build does today,
 * "Never sold. No ads." — never "never used to train AI". Facts about other apps live ONLY in
 * app/compare/_data.ts, dated and sourced (2026-12-20).
 */

export const SITE_URL = 'https://loxymity.com';

/** Our own public profiles. Shown in the footer and listed as the organisation's `sameAs`. */
export const SOCIAL_LINKS = {
  youtube: 'https://www.youtube.com/@Loxymity',
  instagram: 'https://www.instagram.com/loxymity/',
  facebook: 'https://www.facebook.com/loxymity',
} as const;

export const SUPPORT_EMAIL = 'support@loxymity.com';

/** One sentence that says what Loxymity is. Reused wherever a page needs the short description. */
export const ONE_LINE =
  'Loxymity is a private, real-time location-sharing app for families and close friends, on iPhone and Android.';

export const ORG_ID = `${SITE_URL}/#org`;
export const APP_ID = `${SITE_URL}/#app`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const ORG_NODE = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Loxymity',
  legalName: 'AMSEK RESEARCH LABS LLP',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.png` },
  description: `${ONE_LINE} Free to start. Your location is never sold, and there are no ads.`,
  email: SUPPORT_EMAIL,
  address: { '@type': 'PostalAddress', addressRegion: 'West Bengal', addressCountry: 'IN' },
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'customer support', email: SUPPORT_EMAIL, availableLanguage: ['English'] },
    { '@type': 'ContactPoint', contactType: 'sales', email: BUSINESS_EMAIL, availableLanguage: ['English'] },
  ],
  sameAs: [SOCIAL_LINKS.youtube, SOCIAL_LINKS.instagram, SOCIAL_LINKS.facebook],
};

export const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: 'Loxymity',
  inLanguage: 'en',
  publisher: { '@id': ORG_ID },
};

/** What a shipped build does today (same list as the landing page's feature tiles). */
const FEATURES = [
  'Live, private family map',
  'Arrival and leave alerts for saved places',
  'SOS alert to the whole circle',
  'Care alerts when a phone runs low, stops updating or seems to have switched off',
  'Crash check with an "Are you OK?" countdown',
  'Location and SOS relayed by nearby phones when there is no signal',
  'Driving reports with time in traffic kept apart',
  'Circle chat, messages and calls',
  'Ask where someone is in WhatsApp',
  'Trip sharing and share links for people without the app',
  'Day timeline and replay',
  'Private location: location end-to-end encrypted, if you turn it on',
  'Simple mode: big buttons for older family members, in English, Hindi or Bengali',
  'Each area’s local time when the family lives in more than one country',
  'Hide your location from one circle',
  'Trips, LIVE sharing and SOS on the lock screen',
];

export const APP_NODE = {
  '@type': 'MobileApplication',
  '@id': APP_ID,
  name: 'Loxymity',
  alternateName: 'Loxymity: Family & Friends Map',
  url: SITE_URL,
  operatingSystem: 'iOS 17 or later, Android 7.0 or later',
  applicationCategory: 'LifestyleApplication',
  description: 'Private, real-time location sharing for families and close friends.',
  featureList: FEATURES,
  inLanguage: 'en',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: `Free to download and free to start. Paid plans cover a whole circle, from ${formatPrice(planPrice('gold', 1, 'monthly', 'USD'), 'USD')} or ${formatPrice(planPrice('gold', 1, 'monthly', 'INR'), 'INR')} a month.`,
  },
  publisher: { '@id': ORG_ID },
  sameAs: [APP_STORE_URL, PLAY_URL].filter(Boolean),
};

/** schema.org BreadcrumbList: Home, then each level given (paths start and end with a slash). */
export function breadcrumbTrail(levels: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...levels].map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: l.name,
      item: `${SITE_URL}${l.path}`,
    })),
  };
}

/** schema.org BreadcrumbList for a page one level below the home page. */
export function breadcrumb(name: string, path: string) {
  return breadcrumbTrail([{ name, path }]);
}

/** schema.org FAQPage from question/answer pairs (answers as plain text). */
export function faqPage(items: { q: string; text: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, text }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  };
}

/**
 * Metadata for a page other than the home page: title, description, canonical URL and a social
 * preview of its own. `path` starts and ends with a slash (the site uses trailing slashes).
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: 'Loxymity',
      type: 'website',
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Loxymity. Your people, close — wherever they are.' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og.jpg'],
    },
  };
}
