import type { FeatureFaq } from '../features/_data';

/**
 * The comparison pages (/compare/ and /compare/<slug>/) — competitive AEO pass, 2026-12-20.
 *
 * Why they exist: people ask assistants "Life360 or something else?", "is there a Life360
 * alternative that doesn't sell data?", "Find My doesn't work with my mum's Android — what then?".
 * Assistants answer from pages that compare, and they quote the fair ones. So these pages:
 *  - state facts about the other product ONLY as checked on its own pages (or its store listing),
 *    with the date and the link — never a judgement ("drains battery", "sells your data");
 *  - say plainly where the other product is the better choice;
 *  - compare like with like (a plan with the plan that costs about the same; free with free).
 * This is the ONLY place on the site that describes other products (comparative-advertising rules:
 * ASCI chapter IV in India, CAP 3.33–3.44 in the UK, the Lanham Act / FTC in the US — truthful,
 * verifiable, not denigrating). When you change a fact here, re-check the source and move `checked`.
 * Loxymity facts follow the landing page's rules (app/page.tsx header) and app/for/_data.ts.
 */

export type CompareRow = { label: string; us: string; them: string };

export type Comparison = {
  slug: string;
  /** The other product's name, as its maker writes it. */
  name: string;
  /** One line for the hub card. */
  summary: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** The answer, first. */
  lead: string;
  /** When the other product's facts were checked, for people and for `dateModified`. */
  checked: string;
  checkedIso: string;
  rows: CompareRow[];
  pickUs: string[];
  pickThem: string[];
  faq: FeatureFaq[];
  sources: { label: string; url: string }[];
  /** Use-case pages to link (slugs in ../for/_data). */
  forPages: string[];
};

export type Situation = { situation: string; pick: string; why: string; us: boolean; href?: string };

export const COMPARE_CHECKED = '19–20 December 2026';

export const COMPARE_DISCLAIMER =
  'Product names are trademarks of their owners, who are not connected with Loxymity. Details of other products come from their own websites and store listings on the dates shown, and may have changed since.';

export const COMPARISONS: Comparison[] = [
  {
    slug: 'google-family-link',
    name: 'Google Family Link',
    summary: 'Parental controls for a child’s Android phone, or location sharing for the whole family — two different jobs.',
    metaTitle: 'Loxymity vs Google Family Link — location sharing or parental controls?',
    description:
      'Google Family Link supervises a child’s Google account and Android device: screen time, app approvals, filters and the device’s location. Loxymity is two-way location sharing for families on iPhone and Android, with SOS and arrival alerts. Here is when to use which — or both.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Google Family Link',
    lead:
      'They do different jobs. Google Family Link is Google’s free parental-control app: a parent supervises a child’s Google account and Android device — screen time, app approvals, content filters — and can see where that device is. Loxymity is location sharing for the whole family, both ways, on iPhone and Android, with SOS, crash check and arrival alerts. For a child under 13 or for screen-time rules, Family Link is the right tool. For a teenager with an iPhone, or a family that wants everyone — parents and grandparents too — on one map, Loxymity is. Many families use both.',
    checked: '19–20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'What it is', us: 'Location sharing for families and close friends, both ways', them: 'Parental controls for a child’s Google account and Android device, including its location' },
      { label: 'Price', us: 'Free to start; plans from US$9.99 or ₹299 a month for the whole circle', them: 'Free' },
      { label: 'Ages', us: '13 and over; teenagers join through a parent’s invite', them: 'Children under 13 (supervised accounts) and teenagers' },
      { label: 'The child’s phone', us: 'iPhone or Android, any mix in one circle', them: 'Android (or a Chromebook); Google says a child’s iPhone can’t be supervised' },
      { label: 'Who sees whom', us: 'Everyone in the circle sees each other, and who is in it', them: 'Parents see the child’s device; one device per child' },
      { label: 'Arrival alerts', us: 'Arrive and leave alerts for saved places — 2 free, up to 100 with a plan', them: 'Arrive and leave alerts for a “family place”, with High accuracy location on' },
      { label: 'SOS and crash check', us: 'Free on every plan', them: 'Not part of Family Link' },
      { label: 'Screen time, apps and filters', us: 'No — Loxymity does not control the phone', them: 'Yes: time limits, app approvals and content filters' },
      { label: 'Grandparents and other adults', us: 'Yes — one circle for the whole family, with Simple mode for older members', them: 'No — it is for a parent and their supervised child' },
    ],
    pickUs: [
      'Your child is 13 or older and has an iPhone, or your family mixes iPhone and Android.',
      'You want the whole family — parents, grandparents, cousins abroad — on one map, both ways.',
      'You want SOS, crash check, trips with an arrival time and alerts for many places.',
      'You want sharing a teenager can see and agree to, with their history kept for only 48 hours.',
    ],
    pickThem: [
      'Your child is under 13 — Loxymity has no accounts for younger children.',
      'You need screen time limits, app approvals or content filters.',
      'Your child has an Android phone and you want everything free, from Google.',
    ],
    faq: [
      {
        q: 'Can I use Loxymity and Google Family Link together?',
        text: 'Yes. They do different things: Family Link sets screen time, apps and filters on a child’s Android phone, and Loxymity shares location, arrivals and SOS across the whole family, both ways. A teenager can have both.',
      },
      {
        q: 'Does Google Family Link work with a child’s iPhone?',
        text: 'A parent can use the Family Link app on an iPhone, but Google says it cannot supervise a child’s iPhone, and device location stops working when a child signs into Google apps on an iPhone. Loxymity works the same on iPhone and Android.',
      },
      {
        q: 'Which is better for a 15-year-old?',
        text: 'For screen-time rules, Family Link. For knowing they reached school or home, a help button and an arrival time on the way back, Loxymity — and it works if their phone is an iPhone. Agree with them how you will use either.',
      },
    ],
    sources: [
      { label: 'Google Family Link help — share your child’s location (support.google.com/families/answer/7307202)', url: 'https://support.google.com/families/answer/7307202' },
      { label: 'Google Family Link help — find your child’s device (support.google.com/families/answer/7103413)', url: 'https://support.google.com/families/answer/7103413' },
      { label: 'Google Family Link help — devices that can be supervised (support.google.com/families/answer/9116646)', url: 'https://support.google.com/families/answer/9116646' },
      { label: 'Google Family Link on the App Store', url: 'https://apps.apple.com/us/app/google-family-link/id1150085200' },
    ],
    forPages: ['teenagers', 'privacy-first'],
  },
];

export const COMPARE_BY_SLUG: Record<string, Comparison> = Object.fromEntries(COMPARISONS.map((c) => [c.slug, c]));

export const SITUATIONS: Situation[] = [];

export const HUB_FAQ: FeatureFaq[] = [];
