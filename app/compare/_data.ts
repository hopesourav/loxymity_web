import type { FeatureFaq } from '../features/_data';
import { TRIAL, formatPrice, planPrice, type Currency, type PlanId } from '../_lib/pricing';

/** Loxymity's own prices, from the catalogue — never typed by hand here. */
const lx = (tier: PlanId, c: Currency, period: 'monthly' | 'annual' = 'monthly') => formatPrice(planPrice(tier, 1, period, c), c);
const ladder = (c: Currency, period: 'monthly' | 'annual' = 'monthly') =>
  `Gold ${lx('gold', c, period)} · Platinum ${lx('platinum', c, period)} · Infinite ${lx('infinite', c, period)}`;
const FROM = `Free to start; plans from ${lx('gold', 'USD')} or ${lx('gold', 'INR')} a month for the whole circle`;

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
  /** One sentence: which to choose, and for whom (marketing pass, 2026-12-30). Every reason in it must
   *  be shown in `rows`; scope it to a use case — never a bare "best" or "only". */
  verdict?: string;
  /** "Why families choose Loxymity over X": 3–6 short cards, each a fact checkable in `rows`. */
  advantages?: { title: string; text: string }[];
  /** Labels of `rows` where Loxymity is plainly ahead on the facts shown in that row. They are listed
   *  first and tagged "Loxymity advantage". Only objective rows (no ads vs ads, 180 days vs 14). */
  edgeRows?: string[];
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
  /** The other product's own website — named in the page's schema.org `mentions`, so an engine
   *  ties the page to the right product (several apps share names like "Family Locator"). */
  officialUrl?: string;
  /** A few one-line facts, each complete on its own, shown under the answer ("In short"). An
   *  assistant can lift any one of them without the rest; keep each one checkable in `rows`. */
  keyFacts?: string[];
  /** For someone who uses — or pays for — the other product today (2026-12-30). What changes if
   *  they move, said both ways: what they gain, and what they would give up. */
  switching?: { intro: string; gain: string[]; giveUp: string[] };
};

export type Situation = { situation: string; pick: string; why: string; us: boolean; href?: string };

export const COMPARE_CHECKED = '19–30 December 2026';

export const COMPARE_DISCLAIMER =
  'Life360, Apple, Find My, Google, Google Maps, Family Link, WhatsApp, iSharing, Familo, Familonet, GeoZilla, Find My Kids, Findmykids, Pingo, FamiSafe, Wondershare, Snapchat and Snap Map are trademarks of their respective owners. None of these companies is connected with or endorses Loxymity. Details of other products come from the sources listed on each page, on the dates shown, and may have changed since. If something is wrong, tell us at support@loxymity.com and we will correct it.';

export const COMPARISONS: Comparison[] = [
  {
    slug: 'life360',
    name: 'Life360',
    summary: 'No ads on any plan, a location that is never sold and up to 180 days of history — compared with the best-known family locator.',
    metaTitle: 'Loxymity vs Life360 — a Life360 alternative with no ads: prices and features compared',
    description:
      'Loxymity and Life360 compared, plan by plan: prices in the US, India, the UK, Germany, France and Ireland, history, places, SOS, crash detection, driving reports, ads, location data and encryption — and when Life360 is the better choice.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Life360',
    verdict:
      'Loxymity is the better choice for a family that wants no ads on any plan, a location that is never sold, longer history, and an SOS that nearby Loxymity phones can pass on when yours has no signal. Life360 remains the pick if you rely on its paid emergency dispatch or roadside help.',
    advantages: [
      { title: 'No ads, on any plan', text: 'Life360’s free plan shows ads. Loxymity shows none, free or paid — and never sells your location.' },
      { title: 'Longer history and more places at the same US price', text: `In the US both cost ${lx('gold', 'USD')} a month: Loxymity Gold keeps 30 days of history and 10 places; Life360 Silver keeps 7 days and 5.` },
      { title: 'Up to 180 days of history', text: 'Six months of days you can replay with Infinite. Life360 keeps up to 30.' },
      { title: 'An SOS that can find a way', text: 'With no signal, another Loxymity phone close by can pass on your SOS or location over Bluetooth. Life360’s own blog says updates pause until you reconnect.' },
      { title: 'Location only your family can open', text: 'Turn on Private location, free for adults, and your location is end-to-end encrypted — not even Loxymity’s servers can see it, except during your own SOS.' },
      { title: 'Built for older parents and families abroad', text: 'Simple mode in English, Hindi or Bengali, each area’s local time, and prices set for India.' },
    ],
    edgeRows: [
      'Ads',
      'Location data',
      'History',
      'No signal',
      'End-to-end encryption',
      'Phones',
    ],
    lead:
      `Loxymity covers what families use Life360 for every day — a private live map on iPhone and Android, arrival and leave alerts, and a free SOS — with no ads on any plan and a company that never sells your location. At the same US price, ${lx('gold', 'USD')} a month, Loxymity Gold keeps 30 days of history and 10 places where Life360 Silver keeps 7 days and 5; Infinite keeps 180 days, Life360 at most 30. Loxymity also lets nearby Loxymity phones pass on your SOS when yours has no signal, lets you end-to-end encrypt your location, and gives older parents Simple mode in English, Hindi or Bengali. Life360’s paid plans add 24/7 emergency dispatch, roadside help and ID-theft cover where it offers them, and it shows Tile trackers on the same map.`,
    checked: '19–20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'Free plan', us: '2 circles of up to 5 people, 2 places with alerts, 2 days of history, SOS and crash check — no ads', them: '2 places with alerts, 2 days of history, SOS alert and crash detection — with ads' },
      { label: 'A month, US', us: ladder('USD'), them: 'Silver $9.99 · Gold $16.99 · Platinum $24.99' },
      { label: 'A year, US', us: ladder('USD', 'annual'), them: 'Silver $99.99 · Gold $169.99 · Platinum $249.99' },
      { label: 'India', us: `${ladder('INR')} a month`, them: 'App Store India lists Silver at ₹299 and Gold at ₹499, without a billing period; Life360’s website shows US prices' },
      { label: 'A month, UK', us: ladder('GBP'), them: 'Silver £6.99 · Gold £9.99 · Platinum £19.99' },
      { label: 'A month, Germany, France, Ireland', us: ladder('EUR'), them: 'Silver €5.99 · Gold €9.99 · Platinum not sold (its websites); the German and French App Stores list Gold at €7.99' },
      { label: 'One plan covers', us: 'Everyone in the circle; one plan can cover up to 3 circles, each extra circle at extra cost', them: 'Everyone in your Circle' },
      { label: 'History', us: '2 days free · 30 days Gold · 90 Platinum · 180 Infinite', them: '2 days free · 7 days Silver · 30 days Gold and Platinum' },
      { label: 'Places with alerts', us: '2 free · 10 Gold · 50 Platinum · 100 Infinite', them: '2 free · 5 Silver · unlimited Gold and Platinum' },
      { label: 'SOS', us: 'Free: the whole circle, your exact location while it is open, who has seen it and who is on the way, and a second alert after 3 minutes. No dispatch centre', them: 'Free SOS alert to your Circle and contacts; paid plans add 24/7 emergency dispatch in some countries' },
      { label: 'Crash detection', us: 'Free: “Are you OK?” for 30 seconds, then an urgent alert to the circle. On Android only while the app is open on screen', them: 'Free above 25 mph (40 km/h in some countries), working in the background; Gold and Platinum add emergency dispatch where offered' },
      { label: 'Driving reports', us: 'Platinum and Infinite, with time in traffic kept apart', them: 'Family driving summary free; individual driver reports with Gold and Platinum' },
      { label: 'Roadside, ID theft and phone cover', us: 'Not offered', them: 'Roadside help and ID-theft cover with Gold and Platinum in the US, the UK and some other countries; stolen-phone cover from Silver (US). Not listed on its German, French or Irish plan pages' },
      { label: 'No signal', us: 'Another Loxymity phone within Bluetooth range can carry your location or SOS; in the background an iPhone reaches only other iPhones', them: 'Its blog says location updates pause until connectivity returns' },
      { label: 'Ads', us: 'None, on any plan', them: 'The free plan shows ads; paid plans are ad-free' },
      { label: 'Location data', us: 'Never sold', them: 'Its 2025 annual report says a location-analytics partner may “commercialize certain aggregated and de-identified data”, including “aggregated data related to place visits”' },
      { label: 'End-to-end encryption', us: 'Private location: your location end-to-end encrypted, if you turn it on', them: 'We found no end-to-end encryption claim on its plans pages or store listings; Google Play lists data as encrypted in transit' },
      { label: 'Languages', us: 'English; Simple mode also in Hindi and Bengali', them: 'English and 20 other languages, none of them Indian (App Store)' },
      { label: 'Phones', us: 'iPhone with iOS 17 or later; Android 7.0 or later', them: 'iPhone with iOS 18 or later; Android' },
      { label: 'Item trackers', us: 'No', them: 'Tile trackers on the same map' },
      { label: 'Reviews', us: 'New — on the App Store since November 2026, with no ratings yet', them: '4.8 stars from more than 3 million US App Store ratings' },
    ],
    pickUs: [
      'You want no ads on any plan, and a company that never sells your location.',
      'You want longer history: 30 days with Gold, up to 180 with Infinite.',
      'Part of your family lives in India: Simple mode in Hindi or Bengali, each area’s local time, and prices set for India.',
      'Your family is often together where signal drops: another Loxymity phone close by can pass on an SOS or a location.',
      'You want the option to end-to-end encrypt your location.',
      'Someone in the family has an iPhone that runs iOS 17.',
    ],
    pickThem: [
      'You rely on 24/7 emergency dispatch, roadside help or ID-theft cover from a paid plan.',
      'You want Tile trackers or an Apple Watch app on the same map.',
      'You need unlimited places, crash detection in the background on Android, or driving reports for a teenager.',
    ],
    faq: [
      {
        q: 'Is Loxymity a good alternative to Life360?',
        text: 'For many families, yes. Both give a private family map, arrival alerts and a free SOS, and both work on iPhone and Android. Loxymity has no ads on any plan, never sells your location, keeps longer history on its plans, can pass an SOS through another Loxymity phone close by when yours has no signal, and is built for families split between India and abroad. Life360 is the better choice if you want emergency dispatch, roadside help or ID-theft cover from your plan, crash detection that runs in the background on Android, or Tile trackers on the same map.',
      },
      {
        q: 'How do Loxymity and Life360 plans compare?',
        text: 'They are built differently. Life360’s paid plans add services such as emergency dispatch, roadside help and identity-theft cover in some countries. Loxymity’s plans add longer history (30, 90 or 180 days), more places and calls, with no ads on any plan. The table above shows each country’s prices.',
      },
      {
        q: 'Can I move my family from Life360 to Loxymity?',
        text: 'Yes. Create a circle in Loxymity and invite everyone with a link or QR code — it works the same on iPhone and Android. History from Life360 does not come across, so keep Life360 until you no longer need it.',
      },
    ],
    sources: [
      { label: 'Life360 — plans and pricing, US (life360.com/plans-pricing)', url: 'https://www.life360.com/plans-pricing' },
      { label: 'Life360 — plans and pricing, UK', url: 'https://www.life360.com/en-gb/plans-pricing' },
      { label: 'Life360 — plans and pricing, Germany', url: 'https://www.life360.com/de-de/plans-pricing' },
      { label: 'Life360 — plans and pricing, France', url: 'https://www.life360.com/en-fr/plans-pricing' },
      { label: 'Life360 — plans and pricing, Ireland', url: 'https://www.life360.com/en-ie/plans-pricing' },
      { label: 'Life360 on the App Store, India (in-app purchase prices)', url: 'https://apps.apple.com/in/app/life360-family-safety-gps/id384830320' },
      { label: 'Life360 on the App Store (US listing, ratings, languages, iOS version)', url: 'https://apps.apple.com/us/app/life360-find-friends-family/id384830320' },
      { label: 'Life360 on Google Play (contains ads)', url: 'https://play.google.com/store/apps/details?id=com.life360.android.safetymapd' },
      { label: 'Life360 on Google Play — data safety', url: 'https://play.google.com/store/apps/datasafety?id=com.life360.android.safetymapd' },
      { label: 'Life360 blog — does Life360 work offline?', url: 'https://www.life360.com/blog/does-life360-work-offline' },
      { label: 'Life360 — crash detection', url: 'https://www.life360.com/crash-detection' },
      { label: 'Life360, Inc. — annual report (Form 10-K) for 2025, SEC', url: 'https://www.sec.gov/Archives/edgar/data/1581760/000158176026000016/lifx-20251231.htm' },
    ],
    forPages: ['family-in-another-country', 'ageing-parents', 'privacy-first'],
    officialUrl: 'https://www.life360.com/',
    keyFacts: [
      'Loxymity shows no ads on any plan and never sells your location; Life360’s free plan shows ads.',
      `In the US, Loxymity Gold and Life360 Silver both cost ${lx('gold', 'USD')} a month: Gold keeps 30 days of history and 10 places, Silver 7 days and 5.`,
      'Loxymity keeps up to 180 days of history; Life360 keeps up to 30.',
      'Both work on iPhone and Android with a free SOS; Life360’s paid plans add emergency dispatch and roadside help in some countries.',
    ],
    switching: {
      intro:
        'If you pay for Life360 Silver, Gold or Platinum today, this is what changes when the family moves to Loxymity. In both, one person pays and the whole circle gets the plan.',
      gain: [
        'No ads even on the free plan, so nobody in the family sees ads whoever pays — and a company that never sells your location.',
        'Longer history: 30 days with Gold, 90 with Platinum, up to 180 with Infinite. Life360 keeps 7 days on Silver and 30 on Gold and Platinum.',
        `At the same US price, ${lx('gold', 'USD')} a month, Loxymity Gold keeps 30 days and 10 places where Life360 Silver keeps 7 days and 5.`,
        'The option to end-to-end encrypt your location with Private location, free on every plan.',
        'An SOS that another Loxymity phone close by can pass on when yours has no signal, and Simple mode for an older parent in English, Hindi or Bengali.',
      ],
      giveUp: [
        '24/7 emergency dispatch, roadside help, ID-theft and stolen-phone cover, where your Life360 plan includes them. Loxymity has none of these.',
        'Unlimited places on Life360 Gold and Platinum. Loxymity’s plans stop at 10, 50 and 100.',
        'Crash detection in the background on Android (Loxymity’s needs the app open there), Tile trackers and an Apple Watch app.',
        'Driving reports for a teenager: Loxymity records no drives for under-18s.',
        'Your Life360 history. It does not come across, so keep Life360 until you no longer need it.',
      ],
    },
  },
  {
    slug: 'google-family-link',
    name: 'Google Family Link',
    summary: 'For teenagers, iPhones and the whole family on one map — next to Google’s parental controls for younger children.',
    metaTitle: 'Loxymity vs Google Family Link — location sharing or parental controls?',
    description:
      'Google Family Link supervises a child’s Google account and Android device: screen time, app approvals, filters and the device’s location. Loxymity is two-way location sharing for families on iPhone and Android, with SOS and arrival alerts. Here is when to use which — or both.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Google Family Link',
    verdict:
      'Loxymity is the better choice for sharing location with teenagers aged 13 and over — including any teenager with an iPhone — and for a whole family sharing both ways. Family Link is the right tool for children under 13 and for screen-time controls.',
    advantages: [
      { title: 'Works with a teenager’s iPhone', text: 'Google says Family Link can’t supervise a child’s iPhone. Loxymity’s location sharing, SOS and place alerts work on iPhone and Android alike.' },
      { title: 'The whole family, both ways', text: 'Parents, grandparents and cousins abroad in one circle — and your teenager sees you too.' },
      { title: 'An SOS and arrival alerts', text: 'An SOS the whole circle gets, free, and alerts for up to 100 places with a plan.' },
      { title: 'Made for teenagers', text: 'Everyone sees who is in the circle, and the server keeps an under-18’s history for only 48 hours.' },
    ],
    edgeRows: [
      'The child’s phone',
      'SOS and crash check',
      'Grandparents and other adults',
    ],
    lead:
      'Loxymity brings the whole family onto one map — parents, teenagers and grandparents, on iPhone and Android, everyone seeing each other — with an SOS the whole circle gets, alerts when someone reaches home or school, and a teenager’s history kept on the server for only 48 hours. Google Family Link does a different job: free parental controls for a child’s Google account and Android device, including its location. For a child under 13 or for screen-time rules, use Family Link; for a teenager — especially one with an iPhone — and for the rest of the family, Loxymity. Many families use both.',
    checked: '19–20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'What it is', us: 'Location sharing for families and close friends, both ways', them: 'Parental controls for a child’s Google account and Android device, including its location' },
      { label: 'Price', us: FROM, them: 'Free' },
      { label: 'Ages', us: '13 and over; teenagers join through a parent’s invite', them: 'Children under 13 (supervised accounts) and teenagers' },
      { label: 'The child’s phone', us: 'iPhone or Android, any mix in one circle', them: 'An Android phone (or a compatible Fitbit); Google says a child’s iPhone can’t be supervised' },
      { label: 'Who sees whom', us: 'Everyone in the circle sees each other, and who is in it', them: 'Parents see the child’s device; one device per child' },
      { label: 'Arrival alerts', us: 'Arrive and leave alerts for saved places — 2 free, up to 100 with a plan', them: 'Arrive and leave alerts for a “family place”, with High accuracy location on' },
      { label: 'SOS and crash check', us: 'SOS free on every plan; crash check too (on Android only while the app is open)', them: 'Not part of Family Link (Android’s own Emergency SOS works separately)' },
      { label: 'Screen time, apps and filters', us: 'No — Loxymity does not control the phone', them: 'Yes: time limits, app approvals and content filters' },
      { label: 'Grandparents and other adults', us: 'Yes — one circle for the whole family, with Simple mode for older members', them: 'No — it is for a parent and their supervised child' },
    ],
    pickUs: [
      'Your child is 13 or older and has an iPhone, or your family mixes iPhone and Android.',
      'You want the whole family — parents, grandparents, cousins abroad — on one map, both ways.',
      'You want an SOS, trips with an arrival time and alerts for many places.',
      'You want sharing that goes both ways — your teenager sees you too — with their history kept for only 48 hours.',
    ],
    pickThem: [
      'Your child is under 13 — Loxymity has no accounts for younger children.',
      'You need screen time limits, app approvals or content filters.',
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
      { label: 'Google Family Link (families.google/familylink)', url: 'https://families.google/familylink/' },
      { label: 'Google Family Link on the App Store', url: 'https://apps.apple.com/us/app/google-family-link/id1150085200' },
    ],
    forPages: ['teenagers', 'privacy-first'],
    officialUrl: 'https://families.google/familylink/',
    keyFacts: [
      'Loxymity is two-way location sharing for the whole family, aged 13 and over, on iPhone and Android.',
      'Google Family Link is free parental control for a child’s Google account and Android device; Google says it can’t supervise a child’s iPhone.',
      'For a child under 13 or screen-time rules, Family Link; for teenagers and the rest of the family, Loxymity — the two work side by side.',
    ],
  },
  {
    slug: 'apple-find-my',
    name: 'Apple Find My',
    summary: 'What a family needs that Find My can’t do: Android phones in the same circle, an SOS for the whole family, and the day as a timeline.',
    metaTitle: 'Loxymity vs Apple Find My — family location sharing for iPhone and Android',
    description:
      'Apple Find My is free and built into Apple devices, with arrival alerts and Check In in Messages. Loxymity adds what a family needs when someone uses Android, or when they want SOS to the whole family, history, trips and Simple mode.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Apple Find My',
    verdict:
      'Loxymity is the better choice as soon as anyone in your family uses Android, or when you want an SOS for the whole family, the day as a timeline and trips home with a live arrival time. If everyone has an iPhone, Find My is free and built in, with arrival alerts and Check In.',
    advantages: [
      { title: 'iPhone and Android together', text: 'Apple lists no Find My app for Android. Loxymity puts everyone in one circle, whatever their phone.' },
      { title: 'An SOS the whole family gets', text: 'Your exact location goes to the whole circle, with who has seen it and who is on the way. Find My has no family SOS.' },
      { title: 'The whole day, not just a dot', text: 'A day timeline you can replay, and trips home with a live arrival time. Find My shows current location only.' },
      { title: 'Alerts set once for everyone', text: 'Saved places tell the circle whenever anyone arrives or leaves — no alerts to request one at a time.' },
      { title: 'Simple mode for older parents', text: 'Big buttons for family, calls, I’m OK, messages and help, in English, Hindi or Bengali.' },
    ],
    edgeRows: [
      'Phones',
      'SOS to the family',
      'History of the day',
    ],
    lead:
      'Loxymity does what Find My can’t: it works the same on iPhone and Android in one circle, sends an SOS to the whole family with your exact location and who is on the way, shows the day as a timeline with trips and a live arrival time, and gives older parents Simple mode in English, Hindi or Bengali. If everyone in your family has an iPhone, Find My is free and built in, with arrival alerts and Check In — and you can keep it for AirTags and devices alongside Loxymity.',
    checked: '20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'Price', us: FROM, them: 'Free, built into Apple devices' },
      { label: 'Phones', us: 'iPhone and Android, any mix in one circle', them: 'Apple devices only — Apple lists no Android app' },
      { label: 'How long you share', us: 'As long as you are in the circle; pause, or hide from one circle, at any time. Temporary circles end on their own', them: 'For an hour, a day, indefinitely or until a time you choose' },
      { label: 'Arrival alerts', us: 'Set once for the circle’s saved places — 2 free, up to 100 with a plan', them: 'Up to 25 “Notify Me” alerts; a repeating alert needs your friend’s approval' },
      { label: 'SOS to the family', us: 'Free: the whole circle is alerted with your exact location and sees who is on the way', them: 'Not in Find My. The iPhone’s Emergency SOS calls emergency services, then texts your emergency contacts' },
      { label: 'Crash detection', us: '“Are you OK?” for 30 seconds, then an alert to the circle; on Android only while the app is open', them: 'iPhone 14 or later: calls emergency services, then messages your emergency contacts' },
      { label: 'History of the day', us: 'Day timeline and replay: 2 days free, up to 180 with a plan', them: 'Current location only' },
      { label: 'Getting home', us: 'Trips with a live arrival time, followed on the lock screen', them: 'Check In in Messages, when both phones run iOS 17 or later' },
      { label: 'No signal', us: 'Another Loxymity phone within Bluetooth range can carry your location or SOS; in the background an iPhone reaches only other iPhones', them: 'The Find My network finds offline Apple devices; satellite features only in some countries' },
      { label: 'For older parents', us: 'Simple mode: big buttons for family, calls, I’m OK, messages and help, in English, Hindi or Bengali', them: 'Apple’s Assistive Access simplifies the whole iPhone' },
    ],
    pickUs: [
      'Anyone in the family — a parent, a teenager, a partner — uses an Android phone.',
      'You want an SOS that alerts the whole family at once.',
      'You want to look back at someone’s day, or follow a trip home with a live arrival time.',
      'An older parent needs big, simple buttons in Hindi or Bengali.',
    ],
    pickThem: [
      'Everyone in your family has an iPhone, and Find My’s arrival alerts and Check In are all you need — it is free and built in.',
      'You want AirTags, keys and Apple devices in the same app.',
    ],
    faq: [
      {
        q: 'Can Apple Find My share location with an Android phone?',
        text: 'Apple lists no Find My app for Android, so someone on Android cannot join your Find My people. Loxymity works the same on iPhone and Android, in one circle.',
      },
      {
        q: 'Can I use Find My and Loxymity at the same time?',
        text: 'Yes. Many iPhone owners keep Find My for their devices and AirTags, and use Loxymity for the family — especially when someone in it uses Android.',
      },
      {
        q: 'Does Find My have an SOS button for the family?',
        text: 'Not in Find My itself. The iPhone’s Emergency SOS calls emergency services and then texts your emergency contacts. Loxymity’s SOS goes to your whole circle at once, shows your exact location while it is open, and shows who has seen it and who is on the way.',
      },
    ],
    sources: [
      { label: 'Apple — Find My (apple.com/icloud/find-my)', url: 'https://www.apple.com/icloud/find-my/' },
      { label: 'iPhone User Guide — share your location in Find My', url: 'https://support.apple.com/guide/iphone/share-your-location-iph01954dc44/ios' },
      { label: 'iPhone User Guide — get notified about a friend’s location', url: 'https://support.apple.com/guide/iphone/iph843dd79b6/ios' },
      { label: 'Apple Support — use Emergency SOS on your iPhone', url: 'https://support.apple.com/102262' },
      { label: 'Apple Support — use Crash Detection on iPhone or Apple Watch', url: 'https://support.apple.com/104959' },
    ],
    forPages: ['family-in-another-country', 'ageing-parents', 'friends-and-trips'],
    officialUrl: 'https://www.apple.com/icloud/find-my/',
    keyFacts: [
      'Loxymity works on iPhone and Android in one circle; Apple lists no Find My app for Android.',
      'Loxymity sends an SOS to the whole circle and shows who is on the way; Find My has no family SOS.',
      'Loxymity shows the day as a timeline and trips with a live arrival time; Find My shows current location only.',
      'You can keep Find My for AirTags and devices and use Loxymity for the family.',
    ],
    switching: {
      intro:
        'You don’t have to stop using Find My: it stays on every iPhone for your devices and AirTags. What changes is where the family shares its location — usually because someone in it has an Android phone.',
      gain: [
        'Family members on Android join the same circle as everyone on iPhone.',
        'An SOS that alerts the whole circle at once, with your exact location while it is open and who is on the way.',
        'Arrival alerts set once for the circle’s places, instead of one alert at a time.',
        'The day as a timeline you can replay, and trips home with a live arrival time.',
        'Simple mode for an older parent, in English, Hindi or Bengali.',
      ],
      giveUp: [
        'Free: Find My costs nothing. Loxymity is free for 2 places and 2 days of history; more needs a plan.',
        'One app for people, AirTags and Apple devices together.',
        'Nothing on your iPhone itself — Emergency SOS and Crash Detection on an iPhone 14 or later keep working whichever app shares your location.',
      ],
    },
  },
  {
    slug: 'google-maps-location-sharing',
    name: 'Google Maps location sharing',
    summary: 'An SOS, alerts for every saved place set once for everyone, and the day as a timeline — beyond free live location with 5 alerts per person.',
    metaTitle: 'Loxymity vs Google Maps location sharing — when a family needs more',
    description:
      'Google Maps location sharing is free on iPhone and Android and shows where someone is, their battery and a few arrival alerts. Loxymity adds an SOS for the whole family, a day history, alerts for more places, Simple mode, and one family circle where everyone sees who is in it.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Google Maps location sharing',
    verdict:
      'Loxymity is the better choice for a family that wants an SOS, alerts for its places set once for everyone, and a look back at the day. Google Maps sharing is free, with live location, battery and up to 5 alerts per person.',
    advantages: [
      { title: 'An SOS for the whole circle', text: 'One press alerts everyone, with your exact location and who is on the way. Google Maps sharing has no SOS.' },
      { title: 'Places for everyone, set once', text: 'Saved places tell the whole circle when anyone arrives or leaves — up to 100 with a plan, not 5 alerts per person.' },
      { title: 'The day as a timeline', text: 'Look back at someone’s day and replay it: 2 days free, up to 180 with a plan.' },
      { title: 'A private family circle', text: 'Invite-only, and everyone sees who is in it — with Simple mode for older parents.' },
    ],
    edgeRows: [
      'SOS and crash check',
      'History of the day',
    ],
    lead:
      'Loxymity turns location sharing into family safety: an SOS that alerts the whole circle, saved places that tell everyone when someone arrives or leaves — up to 100 with a plan, where Google Maps allows up to 5 alerts for each person — the day as a timeline you can replay, and Simple mode for older parents, all in one private circle where everyone sees who is in it. Google Maps location sharing is free on any phone, with live location, battery level and up to 5 alerts per person.',
    checked: '20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'Price', us: FROM, them: 'Free' },
      { label: 'Phones', us: 'iPhone and Android', them: 'iPhone and Android, with a Google Account' },
      { label: 'Who sees you', us: 'An invite-only circle; everyone sees who is in it', them: 'People you choose, or anyone with a link' },
      { label: 'Arrival alerts', us: '2 saved places free, up to 100 with a plan, for the whole circle', them: 'Up to 5 alerts for each person; none for link shares or under-13s' },
      { label: 'SOS and crash check', us: 'SOS free on every plan; crash check too (on Android only while the app is open)', them: 'Not part of location sharing' },
      { label: 'History of the day', us: 'Day timeline and replay: 2 days free, up to 180 with a plan', them: 'May include places someone has recently been' },
      { label: 'Trips and flights', us: 'Trips with a live arrival time; flights on the family map', them: 'Share trip progress while navigating sends your destination, arrival time and live location until you arrive. No flights on the map' },
    ],
    pickUs: [
      'You want an SOS that tells the whole family at once.',
      'You want alerts for more places, set once for everyone, and the day as a timeline.',
      'An older parent needs Simple mode, or the family lives in two countries.',
      'You want one family circle where everyone sees who is in it.',
    ],
    pickThem: [
      'You only need live location, a battery level and a few alerts, for free.',
      'You share with one or two people and don’t want another app.',
    ],
    faq: [
      {
        q: 'Is Google Maps location sharing enough for a family?',
        text: 'For seeing where someone is and their battery, often yes — it is free and works on any phone. It has up to 5 arrival alerts per person and no SOS. Families who want an SOS, alerts for more places, a day history or Simple mode for older parents use an app built for it, such as Loxymity.',
      },
      {
        q: 'Does Google Maps tell me when my child arrives at school?',
        text: 'It can send up to 5 arrival or departure alerts for each person who shares with you, but not for someone under 13 or a link share. In Loxymity, a saved place alerts the circle whenever anyone arrives or leaves — 2 places free, up to 100 with a plan — for anyone 13 or older.',
      },
      {
        q: 'Can I share my location with someone who doesn’t have the app?',
        text: 'Both can do it: Google Maps sends a link, and Loxymity’s share links open in a browser for up to 24 hours.',
      },
    ],
    sources: [
      { label: 'Google Maps Help — share your real-time location (support.google.com/maps/answer/7326816)', url: 'https://support.google.com/maps/answer/7326816' },
      { label: 'Google Maps Help — location sharing notifications (support.google.com/maps/answer/11966807)', url: 'https://support.google.com/maps/answer/11966807' },
      { label: 'Google Maps Help — share trip progress while navigating (support.google.com/maps/answer/3273406)', url: 'https://support.google.com/maps/answer/3273406' },
      { label: 'Android Help — share your location in Find Hub (support.google.com/android/answer/15992026)', url: 'https://support.google.com/android/answer/15992026' },
    ],
    forPages: ['family-in-another-country', 'ageing-parents', 'teenagers'],
    officialUrl: 'https://www.google.com/maps/about/',
    keyFacts: [
      'Loxymity adds an SOS for the whole circle, alerts for up to 100 places set once for everyone, and a day timeline.',
      'Google Maps location sharing is free on iPhone and Android, with up to 5 arrival alerts per person and no SOS.',
      'You can keep Google Maps for directions and use Loxymity for the family.',
    ],
    switching: {
      intro:
        'Google Maps location sharing is free, so moving to Loxymity is about what a family gets, not what it saves. Many families keep both.',
      gain: [
        'An SOS that alerts the whole circle at once.',
        'Saved places that tell the circle when anyone arrives or leaves — 2 free, up to 100 with a plan — instead of up to 5 alerts per person.',
        'The day as a timeline you can replay.',
        'One circle where everyone sees who is in it, and Simple mode for older parents.',
      ],
      giveUp: [
        'Free: more than 2 places and 2 days of history needs a Loxymity plan.',
        'Sharing from inside an app everyone already has — Loxymity is one more app to install.',
      ],
    },
  },
  {
    slug: 'whatsapp-live-location',
    name: 'WhatsApp live location',
    summary: 'The family on one map every day, with arrival alerts and an SOS — not a share that stops after 8 hours.',
    metaTitle: 'Loxymity vs WhatsApp live location — for a few hours, or every day',
    description:
      'WhatsApp live location is free and end-to-end encrypted, and stops after 15 minutes, 1 hour or 8 hours. Loxymity is for every day: arrival alerts, an SOS for the whole family, a day history, trips and Simple mode — and you can still ask where someone is in WhatsApp.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs WhatsApp live location',
    verdict:
      'Loxymity is the better choice for the family every day — arrival alerts, an SOS and a look back at the day. WhatsApp live location suits a meet-up of a few hours.',
    advantages: [
      { title: 'On until you pause', text: 'The family stays on the map as long as they are in the circle. WhatsApp live location stops after at most 8 hours.' },
      { title: 'Know when they arrive', text: 'Saved places tell you when someone reaches home, school or the clinic. WhatsApp has no arrival alerts.' },
      { title: 'An SOS and the day’s timeline', text: 'An SOS the whole circle gets, and a look back at the day. WhatsApp live location has neither.' },
      { title: 'Still in WhatsApp', text: 'Link your number and ask Loxymity “where is Asha?” in WhatsApp.' },
    ],
    edgeRows: [
      'How long it lasts',
      'Arrival alerts',
      'SOS and crash check',
      'History of the day',
      'Everyone on one map',
    ],
    lead:
      'Loxymity keeps the family on one map every day, with nobody resending a location: a saved place tells you when someone reaches home, school or the clinic, an SOS alerts everyone at once, and you can look back at the day. You can even ask Loxymity “where is Papa?” in WhatsApp. WhatsApp’s own live location is free and end-to-end encrypted, and it stops after 15 minutes, 1 hour or 8 hours — good for a meet-up.',
    checked: '20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'Price', us: FROM, them: 'Free' },
      { label: 'How long it lasts', us: 'As long as you are in the circle; pause or hide from one circle at any time', them: '15 minutes, 1 hour or 8 hours, then it stops' },
      { label: 'Arrival alerts', us: 'Yes — 2 saved places free, up to 100 with a plan', them: 'No' },
      { label: 'SOS and crash check', us: 'SOS free on every plan; crash check too (on Android only while the app is open)', them: 'No' },
      { label: 'History of the day', us: 'Day timeline and replay: 2 days free, up to 180 with a plan', them: 'No' },
      { label: 'Everyone on one map', us: 'Yes, the whole circle', them: 'In a group chat, everyone who is sharing shows on one map, each for up to 8 hours' },
      { label: 'Encryption', us: 'Encrypted on the way; turn on Private location and your location is end-to-end encrypted', them: 'End-to-end encrypted' },
      { label: 'Who needs what', us: 'Loxymity to share; a share link opens in any browser', them: 'Both people need WhatsApp' },
    ],
    pickUs: [
      'You want the family on one map every day, without anyone resending a location.',
      'You want to know when someone reaches home, school or the clinic.',
      'You want an SOS that alerts everyone, and a look back at the day.',
    ],
    pickThem: [
      'You need to share for a few hours with someone who already uses WhatsApp.',
    ],
    faq: [
      {
        q: 'Why not just send my live location on WhatsApp?',
        text: 'For a meet-up, that works. It stops after at most 8 hours, there are no arrival alerts or SOS, and nobody sees the day afterwards. Loxymity keeps the family on one map every day, with alerts when someone arrives.',
      },
      {
        q: 'Can I ask Loxymity where someone is from WhatsApp?',
        text: 'Yes. Link your WhatsApp number in Loxymity and ask in plain words, such as “where is Asha?”. It answers only about people who share with you, never names sensitive places, and respects ghost mode, pauses and blocks.',
      },
      {
        q: 'Is WhatsApp live location end-to-end encrypted?',
        text: 'WhatsApp says it is. In Loxymity, your location is encrypted on the way and protected on our servers — and if you turn on Private location, it is end-to-end encrypted too.',
      },
    ],
    sources: [
      { label: 'WhatsApp blog — share your live location (17 October 2017, still the official description)', url: 'https://blog.whatsapp.com/share-your-live-location' },
      { label: 'Tom’s Guide — how to share your live location in WhatsApp', url: 'https://www.tomsguide.com/how-to/how-to-share-your-live-location-in-whatsapp' },
      { label: 'WhatsApp on the App Store', url: 'https://apps.apple.com/us/app/whatsapp-messenger/id310633997' },
    ],
    forPages: ['friends-and-trips', 'family-in-another-country'],
    officialUrl: 'https://www.whatsapp.com/',
    keyFacts: [
      'Loxymity keeps the family on one map every day, with arrival alerts, an SOS and a day timeline.',
      'WhatsApp live location is free and end-to-end encrypted, and stops after 15 minutes, 1 hour or 8 hours.',
      'With Loxymity you can still ask “where is Papa?” in WhatsApp.',
    ],
  },
  {
    slug: 'isharing',
    name: 'iSharing',
    summary: 'No ads, a location that is never sold and an SOS the whole circle gets — next to iSharing’s year of history on its top plan.',
    metaTitle: 'Loxymity vs iSharing — an iSharing alternative with no ads: plans, history and privacy compared',
    description:
      'Loxymity and iSharing compared: free and paid plans, US and India prices, history, places, SOS, ads, what each says about sharing location data — and when iSharing is the better choice.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs iSharing',
    verdict:
      'Loxymity is the better choice for families who want no ads, a company that never sells their location, a free crash check (on Android while the app is open) and an SOS that nearby Loxymity phones can pass on. iSharing’s top plan suits anyone who needs a full year of history.',
    advantages: [
      { title: 'No ads, on any plan', text: 'iSharing’s store listings say its app contains ads. Loxymity shows none, free or paid.' },
      { title: 'Your location is never sold', text: 'iSharing’s privacy policy says precise location data may be shared with advertising and data companies, with ways to opt out. Loxymity never sells it.' },
      { title: 'More on the free plan', text: '2 places and everyone’s last 2 days of history — iSharing’s free plan has 1 place alert and your own history.' },
      { title: 'A free crash check', text: '“Are you OK?” for 30 seconds, then an urgent alert to the circle (on Android while the app is open). We found no crash detection in iSharing.' },
      { title: 'An SOS that can find a way', text: 'The whole circle sees who is on the way, and with no signal another Loxymity phone close by can pass it on.' },
    ],
    edgeRows: [
      'Free plan',
      'One plan covers',
      'Crash detection',
      'Ads',
      'Location data',
    ],
    lead:
      'Loxymity gives you a family map with no ads on any plan — iSharing’s store listings say its app contains ads — and a company that never sells your location, where iSharing’s privacy policy says precise location data may be shared with third parties, including advertising and data companies, and explains how to opt out. Loxymity’s free plan does more — 2 places and everyone’s last 2 days, against iSharing’s 1 place alert and your own history — and adds a free crash check (on Android while the app is open), an SOS that nearby Loxymity phones can pass on when yours has no signal, Simple mode for older parents and the option to end-to-end encrypt your location. iSharing’s top plan keeps a full year of history.',
    checked: '30 December 2026',
    checkedIso: '2026-12-30',
    rows: [
      { label: 'Free plan', us: '2 circles of up to 5 people, 2 places with alerts, 2 days of everyone’s history, SOS and crash check (on Android while the app is open) — no ads', them: 'Live location sharing, messaging and groups, 1 place alert and your own history only; the app contains ads' },
      { label: 'Paid plans', us: 'Gold, Platinum, Infinite', them: 'Silver, Gold, Platinum' },
      { label: 'A month or year, US', us: `${ladder('USD')} a month, or ${ladder('USD', 'annual')} a year`, them: 'The US App Store lists iSharing Gold at $10.99 a month or $79.99 a year, and “Premium Service” at $7.99 to $10.99 a month or $69.99 a year, among others; its website shows no prices' },
      { label: 'India', us: `${ladder('INR')} a month`, them: 'The India App Store lists iSharing Gold at ₹149 a month or ₹1,599 a year, and iSharing Platinum at ₹269 a month, among others' },
      { label: 'One plan covers', us: 'Everyone in the circle, at every level; one plan can cover up to 3 circles', them: 'Gold and Platinum, says its FAQ: “When one person subscribes, all members invited to the group can use the plan’s features together”' },
      { label: 'History', us: '2 days free · 30 days Gold · 90 Platinum · 180 Infinite', them: 'Your own history free · 7 days Silver · 90 days Gold · 1 year Platinum' },
      { label: 'Places with alerts', us: '2 free · 10 Gold · 50 Platinum · 100 Infinite', them: '1 free · 5 Silver · unlimited Gold and Platinum' },
      { label: 'SOS', us: 'Free: the whole circle, your exact location while it is open, who has seen it and who is on the way, and a second alert after 3 minutes', them: 'A one-tap panic alert in its feature list; “SOS with sound” from Silver' },
      { label: 'Crash detection', us: 'Free: “Are you OK?” for 30 seconds, then an urgent alert to the circle. On Android only while the app is open on screen', them: 'We found no crash detection on its plans page or App Store listing' },
      { label: 'Driving reports', us: 'Platinum and Infinite, with time in traffic kept apart', them: 'Your own reports free · 7 days Silver · 90 Gold · 1 year Platinum; driving and high-speed alerts from Gold' },
      { label: 'Ads', us: 'None, on any plan', them: 'Google Play and the App Store say the app contains ads' },
      { label: 'Location data', us: 'Never sold', them: 'Its privacy policy (revised 21 May 2026) says device data, identifiers and precise location data “may be shared with third parties including advertising and data companies, brands, and analytics” organisations, names a location-data partner, and explains how to opt out' },
      { label: 'End-to-end encryption', us: 'Private location: your location end-to-end encrypted, if you turn it on', them: 'Its App Store description mentions “end-to-end encryption and advanced app security”' },
      { label: 'Phones', us: 'iPhone with iOS 17 or later; Android 7.0 or later', them: 'iPhone and iPad with iOS 15.1 or later, and Android; iPad, desktop and web access with Platinum (its plans page)' },
      { label: 'Languages', us: 'English; Simple mode also in Hindi and Bengali', them: 'English and 30 other languages, including Hindi (App Store)' },
      { label: 'Also', us: 'Trips with a live arrival time, flights on the family map, calls, share links for people without the app', them: 'Finds a lost phone, meet-ups joined by link or QR code, sharing with people without the app' },
      { label: 'Reviews', us: 'New — on the App Store since November 2026, with no ratings yet', them: '4.8 stars from 37,000 US App Store ratings; 4.5 stars from 256,000 Google Play reviews' },
    ],
    pickUs: [
      'You want no ads for anyone in the family, on any plan, and a company that never sells your location.',
      'You want a useful free plan: 2 places and the last 2 days of everyone’s history.',
      'You want a crash check, and an SOS that another Loxymity phone close by can pass on when yours has no signal.',
      'An older parent needs Simple mode, or the family lives partly in India and partly abroad.',
      'You want the option to end-to-end encrypt your location.',
    ],
    pickThem: [
      'You want a full year of history (iSharing Platinum).',
      'You want unlimited places, or the family on the web or an iPad (Platinum).',
      'You want the whole app in Hindi or another of its 31 languages.',
    ],
    faq: [
      {
        q: 'Is Loxymity a good alternative to iSharing?',
        text: 'For families who want no ads and a company that never sells location, yes. Both share location on iPhone and Android with arrival alerts and an emergency alert. Loxymity has no ads on any plan, a free plan with 2 places and everyone’s last 2 days, a free crash check, an SOS that nearby Loxymity phones can pass on without signal, and Simple mode for older parents. iSharing is the better choice if you want a full year of history, unlimited places or a web map.',
      },
      {
        q: 'Does iSharing show ads?',
        text: 'Its Google Play and App Store listings say the app contains ads. Loxymity shows no ads on any plan, including the free one.',
      },
      {
        q: 'Can I move my family from iSharing to Loxymity?',
        text: 'Yes. Create a circle in Loxymity and invite everyone with a link or QR code — it works the same on iPhone and Android. History from iSharing does not come across, so keep iSharing until you no longer need it, then cancel its subscription where you bought it.',
      },
    ],
    sources: [
      { label: 'iSharing — new subscription plans (isharingsoft.com, 24 November 2025)', url: 'https://isharingsoft.com/isharing-plans-recommendation-friends-partners-families' },
      { label: 'iSharing — privacy policy (revised 21 May 2026)', url: 'https://isharingsoft.com/privacy_policy/' },
      { label: 'iSharing on the App Store, US (prices, languages, ratings, iOS version)', url: 'https://apps.apple.com/us/app/id416436167' },
      { label: 'iSharing on the App Store, India (prices)', url: 'https://apps.apple.com/in/app/id416436167' },
      { label: 'iSharing on Google Play (contains ads, ratings)', url: 'https://play.google.com/store/apps/details?id=com.isharing.isharing' },
      { label: 'iSharing on Google Play — data safety', url: 'https://play.google.com/store/apps/datasafety?id=com.isharing.isharing' },
    ],
    forPages: ['privacy-first', 'ageing-parents', 'family-in-another-country'],
    officialUrl: 'https://isharingsoft.com/',
    keyFacts: [
      'Loxymity shows no ads on any plan and never sells your location; iSharing’s store listings say its app contains ads.',
      'iSharing’s privacy policy says precise location data may be shared with third parties, including advertising and data companies, and explains how to opt out.',
      'Loxymity’s free plan has 2 places and everyone’s last 2 days of history; iSharing’s free plan has 1 place alert and your own history.',
      'iSharing’s top plan keeps a year of history; Loxymity keeps up to 180 days.',
    ],
    switching: {
      intro: 'If your family uses iSharing, free or paid, this is what changes when you move to Loxymity.',
      gain: [
        'No ads on any plan, including the free one, and a company that never sells your location.',
        'One plan covers everyone in the circle, whichever plan you choose.',
        'A free plan with 2 places and everyone’s last 2 days of history.',
        'A free crash check, and an SOS that alerts the whole circle with who has seen it and who is on the way.',
        'An SOS or location passed on by another Loxymity phone close by when yours has no signal.',
        'Simple mode for an older parent, and the option to end-to-end encrypt your location.',
      ],
      giveUp: [
        'A full year of history: Loxymity keeps up to 180 days.',
        'Unlimited places: Loxymity’s plans stop at 10, 50 and 100.',
        'Web and iPad access (Platinum), and support for iPhones on iOS 15 or 16.',
        'The whole app in Hindi or 30 other languages — Loxymity is in English, with Simple mode also in Hindi and Bengali.',
        'Your iSharing history. It does not come across.',
      ],
    },
  },
  {
    slug: 'familo',
    name: 'Familo',
    summary: 'One plan billed monthly or yearly — never weekly — with no ads, an SOS that shows who is coming and up to 180 days of history.',
    metaTitle: 'Loxymity vs Familo (Familonet) — a Familo alternative with no ads and no weekly billing',
    description:
      'Loxymity and Familo, now listed as Familonet: GPS Find My Phone, compared — free versions, weekly and yearly prices, ads, SOS, history, location data and who makes each — and when Familo fits better.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Familo',
    verdict:
      'Loxymity is the better choice for a family that wants one plan billed monthly or yearly — never weekly — with no ads, an SOS that shows who is on the way, a crash check (on Android while the app is open) and up to 180 days of history.',
    advantages: [
      { title: 'Never billed by the week', text: 'Monthly or yearly, for the whole circle. 6 of the 10 subscriptions on Familo’s US App Store listing are weekly.' },
      { title: 'No ads, on any plan', text: 'Familo shows ads to anyone without a subscription. Loxymity shows none, free or paid.' },
      { title: 'An SOS that shows who is coming', text: 'The whole circle gets your exact location, and you see who has seen it and who is on the way.' },
      { title: 'A free crash check', text: '“Are you OK?” for 30 seconds, then an urgent alert to the circle (on Android while the app is open).' },
      { title: 'Up to 180 days of history', text: 'Familo’s privacy policy says location data is stored for up to 2 weeks.' },
    ],
    edgeRows: [
      'Billed',
      'Crash detection',
      'Ads',
    ],
    lead:
      'Loxymity gives your family more, billed simply: one monthly or yearly plan for the whole circle, never weekly, with no ads on any plan and a company that never sells your location. You get an SOS that shows the whole circle who is on the way, history of up to 180 days, Simple mode for older parents and the option to end-to-end encrypt your location. Familo — now listed as “Familonet: GPS Find My Phone”, sold by SAFETIX LTD of Cyprus — shares locations with arrival alerts, a panic button and chat; its free version shows ads, and 6 of the 10 subscriptions on its US App Store listing are weekly, from $4.99 to $11.99 a week.',
    checked: '30 December 2026',
    checkedIso: '2026-12-30',
    rows: [
      { label: 'Free version', us: '2 circles of up to 5 people, 2 places with alerts, 2 days of history, SOS and crash check — no ads', them: 'Live family map, arrival and leave alerts, panic button and family chat — its listing does not say which are free; ads for anyone without a subscription (its privacy policy)' },
      { label: 'Prices, US', us: `${ladder('USD')} a month, or ${ladder('USD', 'annual')} a year`, them: 'Of the 10 subscriptions its US App Store listing shows: 6 weekly ($4.99 to $11.99 a week), 1 monthly ($9.99), 1 quarterly ($39.99) and 2 yearly ($19.99 and $59.99). Its website shows no prices' },
      { label: 'India', us: `${ladder('INR')} a month`, them: 'Its India App Store listing shows weekly subscriptions from ₹389 to ₹1,099, 3-month ones at ₹1,599 and ₹3,599, and “Invisible mode” at ₹499, among others' },
      { label: 'Billed', us: 'Monthly or yearly — never weekly', them: 'Weekly, monthly, every 3 months or yearly' },
      { label: 'One plan covers', us: 'Everyone in the circle; one plan can cover up to 3 circles', them: 'We found no statement on its listing or website' },
      { label: 'History', us: '2 days free · 30 days Gold · 90 Platinum · 180 Infinite', them: 'Its privacy policy says location data is stored for up to 2 weeks' },
      { label: 'SOS', us: 'Free: the whole circle, your exact location while it is open, who has seen it and who is on the way', them: 'Panic button: “Sends parents the child’s current location so they can offer help fast” (App Store); “Use the SOS button for emergency location sharing” (Google Play)' },
      { label: 'Crash detection', us: 'Free: “Are you OK?” for 30 seconds, then an urgent alert to the circle. On Android only while the app is open on screen', them: 'We found none on its website or store listings' },
      { label: 'Ads', us: 'None, on any plan', them: '“Familonet shows ads from third-party advertising partners to users without an active subscription” (its privacy policy); Google Play says the app contains ads' },
      { label: 'Location data', us: 'Never sold', them: 'Its privacy policy says messages, photos and location history “are never shared with advertising partners”; Google Play lists approximate location as shared for analytics and advertising or marketing' },
      { label: 'End-to-end encryption', us: 'Private location: your location end-to-end encrypted, if you turn it on', them: 'We found no end-to-end encryption claim; its privacy policy says data is sent to its servers over HTTPS' },
      { label: 'Phones', us: 'iPhone with iOS 17 or later; Android 7.0 or later', them: 'iPhone with iOS 17 or later; Android' },
      { label: 'Languages', us: 'English; Simple mode also in Hindi and Bengali', them: 'English and 37 other languages (App Store)' },
      { label: 'Who makes it', us: 'AMSEK RESEARCH LABS LLP, West Bengal, India', them: 'SAFETIX LTD, Limassol, Cyprus (its privacy policy, 17 November 2026)' },
      { label: 'Reviews', us: 'New — on the App Store since November 2026, with no ratings yet', them: '4.4 stars from 18,000 US App Store ratings; 4.4 stars from 728,000 Google Play reviews' },
    ],
    pickUs: [
      'You want a plan billed monthly or yearly, never weekly, that covers the whole circle.',
      'You want no ads for anyone in the family, and a company that never sells your location.',
      'You want an SOS that shows who has seen it and who is on the way, and a crash check.',
      'You want to look back further than 2 weeks: 30, 90 or 180 days with a plan.',
      'An older parent needs Simple mode, or you want the option to end-to-end encrypt your location.',
    ],
    pickThem: [
      'You only need a subscription for a week or two.',
      'You want a mode that shares your location only at saved places, or the app in one of its 38 languages.',
    ],
    faq: [
      {
        q: 'Is Familo the same app as Familonet?',
        text: 'Yes. The app Familo is now listed on the App Store and Google Play as “Familonet: GPS Find My Phone”, sold by SAFETIX LTD, a company in Limassol, Cyprus, according to its privacy policy of 17 November 2026.',
      },
      {
        q: 'Does Familo charge by the week?',
        text: 'Many of its plans are weekly: 6 of the 10 subscriptions on its US App Store listing are weekly, from $4.99 to $11.99 a week, beside monthly, quarterly and yearly ones. Check the price and billing period before you subscribe. Loxymity plans are billed monthly or yearly, never weekly.',
      },
      {
        q: 'Can I move my family from Familo to Loxymity?',
        text: 'Yes. Create a circle in Loxymity and invite everyone with a link or QR code — it works the same on iPhone and Android. Then cancel the Familo subscription where you bought it: deleting an app does not cancel its subscription.',
      },
    ],
    sources: [
      { label: 'Familonet — privacy policy and terms (terms.familo.net, 17 November 2026)', url: 'https://terms.familo.net/terms' },
      { label: 'Familonet on the App Store, US (prices, seller, languages, ratings)', url: 'https://apps.apple.com/us/app/id638696816' },
      { label: 'Familonet on the App Store, India (prices)', url: 'https://apps.apple.com/in/app/id638696816' },
      { label: 'Familonet on Google Play (contains ads, ratings)', url: 'https://play.google.com/store/apps/details?id=net.familo.android' },
      { label: 'Familonet on Google Play — data safety', url: 'https://play.google.com/store/apps/datasafety?id=net.familo.android' },
    ],
    forPages: ['ageing-parents', 'privacy-first', 'family-in-another-country'],
    officialUrl: 'https://www.familo.net/',
    keyFacts: [
      'Loxymity is billed monthly or yearly, never weekly; 6 of the 10 subscriptions on Familo’s US App Store listing are weekly.',
      'Loxymity shows no ads on any plan; Familo shows ads to anyone without a subscription.',
      'Loxymity keeps up to 180 days of history; Familo’s privacy policy says location data is stored for up to 2 weeks.',
      'Familo is now listed as “Familonet: GPS Find My Phone”, sold by SAFETIX LTD of Cyprus.',
    ],
    switching: {
      intro: 'If you pay Familo by the week, the month or the year, this is what changes when the family moves to Loxymity.',
      gain: [
        'One price a month or a year for the whole circle, never a weekly charge.',
        'No ads on any plan, including the free one, and a company that never sells your location.',
        'An SOS that alerts the whole circle, shows your exact location while it is open, and shows who is on the way; and a free crash check.',
        'History of 30, 90 or 180 days with a plan, as a day timeline you can replay.',
        'Simple mode for an older parent, and the option to end-to-end encrypt your location.',
      ],
      giveUp: [
        'Short weekly subscriptions, if you only need a plan for a trip.',
        'A mode that shares your location only at saved places — Loxymity lets you pause, or hide from one circle.',
        'The whole app in 38 languages.',
        'Your Familo history and chats. They do not come across.',
      ],
    },
  },
  {
    slug: 'geozilla',
    name: 'GeoZilla',
    summary: 'Up to 180 days of history instead of 2 weeks, no ads, and no weekly billing.',
    metaTitle: 'Loxymity vs GeoZilla — a GeoZilla alternative with longer history and no ads',
    description:
      'Loxymity and GeoZilla compared: free and Premium features, weekly, monthly and yearly prices, history, SOS, crash detection, driving, ads and location data — and when GeoZilla is the better choice.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs GeoZilla',
    verdict:
      'Loxymity is the better choice for longer history — up to 180 days against GeoZilla Premium’s 2 weeks — with no ads, billing that is never weekly, and an SOS that shows the whole circle who is on the way.',
    advantages: [
      { title: 'Up to 180 days of history', text: 'GeoZilla Premium keeps 2 weeks. Loxymity keeps 30, 90 or 180 days with a plan.' },
      { title: 'No ads, on any plan', text: 'The App Store lists GeoZilla as containing advertising. Loxymity shows none.' },
      { title: 'Never billed by the week', text: 'One monthly or yearly plan for the whole circle.' },
      { title: 'An SOS that can find a way', text: 'The whole circle sees who is on the way, and with no signal a nearby Loxymity phone can pass it on.' },
      { title: 'Simple mode and Private location', text: 'Big buttons for older parents in English, Hindi or Bengali — and the option to end-to-end encrypt your location.' },
    ],
    edgeRows: [
      'History',
      'No signal',
      'Ads',
      'End-to-end encryption',
    ],
    lead:
      'Loxymity remembers more and charges simply: history of 30, 90 or 180 days against GeoZilla Premium’s 2 weeks, no ads on any plan, and one plan billed monthly or yearly — GeoZilla’s US App Store listing shows weekly, monthly, quarterly and yearly subscriptions. You also get an SOS that shows the whole circle who is on the way, a Bluetooth relay through nearby Loxymity phones when yours has no signal, Simple mode for older parents and the option to end-to-end encrypt your location. GeoZilla has an Apple Watch app and wearable trackers, and neither company sells your location.',
    checked: '30 December 2026',
    checkedIso: '2026-12-30',
    rows: [
      { label: 'Free version', us: '2 circles of up to 5 people, 2 places with alerts, 2 days of history, SOS and crash check — no ads', them: 'Its App Store listing says “you can get the complete functionality with a free version”; Premium adds unlimited location alerts, unlimited circles, driver protection for the family and 2 weeks of history, among others' },
      { label: 'Prices, US', us: `${ladder('USD')} a month, or ${ladder('USD', 'annual')} a year`, them: 'Its US App Store listing shows weekly subscriptions from $5.99 to $11.99, monthly $19.99, quarterly $39.99 and yearly $49.99, among others; its website sells 3 months of Premium for $59.99 with a 30-day money-back guarantee' },
      { label: 'India', us: `${ladder('INR')} a month`, them: 'Its India App Store listing shows weekly subscriptions from ₹309 to ₹1,199, monthly ₹1,699 and yearly ₹2,499 or ₹3,949, among others' },
      { label: 'History', us: '2 days free · 30 days Gold · 90 Platinum · 180 Infinite', them: '2 weeks for all family members with Premium' },
      { label: 'Places with alerts', us: '2 free · 10 Gold · 50 Platinum · 100 Infinite', them: 'Unlimited location alerts with Premium' },
      { label: 'SOS', us: 'Free: the whole circle, your exact location while it is open, who has seen it and who is on the way, and a second alert after 3 minutes', them: '“Emergency Alert” — “instantly notifies the family when one of the members is in danger”' },
      { label: 'Crash detection', us: 'Free: “Are you OK?” for 30 seconds, then an urgent alert to the circle. On Android only while the app is open on screen', them: '“Crash Detection alerts your Emergency Contacts” (its website)' },
      { label: 'Driving', us: 'Driving reports with Platinum and Infinite, with time in traffic kept apart', them: 'Driver protection with Premium: “Know if they are speeding or using their phone while driving”' },
      { label: 'No signal', us: 'Another Loxymity phone within Bluetooth range can carry your location or SOS', them: 'We found nothing on sharing without a connection' },
      { label: 'Ads', us: 'None, on any plan', them: 'The App Store lists the app as containing advertising' },
      { label: 'Location data', us: 'Never sold', them: 'Its privacy policy says “We do not sell your personal information” and that it does not share it for cross-context behavioural advertising' },
      { label: 'End-to-end encryption', us: 'Private location: your location end-to-end encrypted, if you turn it on', them: 'We found no end-to-end encryption claim; its privacy policy says it uses encryption in transit' },
      { label: 'Phones and devices', us: 'iPhone with iOS 17 or later; Android 7.0 or later', them: 'iPhone with iOS 17 or later, Apple Watch, Android; wearable trackers on its website' },
      { label: 'Languages', us: 'English; Simple mode also in Hindi and Bengali', them: 'English and 38 other languages (App Store)' },
      { label: 'Reviews', us: 'New — on the App Store since November 2026, with no ratings yet', them: '4.5 stars from 52,000 US App Store ratings; 4.2 stars from 789,000 Google Play reviews' },
    ],
    pickUs: [
      'You want history longer than 2 weeks: 30, 90 or 180 days with a plan.',
      'You want no ads for anyone, and a plan billed monthly or yearly that covers the whole circle.',
      'You want an SOS that shows who has seen it and who is on the way, passed on by nearby Loxymity phones when yours has no signal.',
      'An older parent needs Simple mode, or the family lives partly in India and partly abroad.',
      'You want the option to end-to-end encrypt your location.',
    ],
    pickThem: [
      'You want an Apple Watch app or a wearable tracker on the same map.',
      'You want unlimited places, or the app in one of its 39 languages.',
    ],
    faq: [
      {
        q: 'Is Loxymity a good alternative to GeoZilla?',
        text: 'For families who want longer history and no ads, yes. Both share location on iPhone and Android with arrival alerts, an emergency alert and crash detection. Loxymity keeps up to 180 days of history against GeoZilla Premium’s 2 weeks, shows no ads, and adds an SOS that shows who is on the way and Simple mode for older parents. GeoZilla is the better choice for an Apple Watch app, wearable trackers or unlimited places.',
      },
      {
        q: 'How long does GeoZilla keep location history?',
        text: 'Its App Store listing says Premium includes “2 weeks of location history for all family members”, and its privacy policy says it keeps precise location history for a relatively short period, for example the past 2 weeks. Loxymity keeps 2 days free, and 30, 90 or 180 days with a plan.',
      },
      {
        q: 'Can I move my family from GeoZilla to Loxymity?',
        text: 'Yes. Create a circle in Loxymity and invite everyone with a link or QR code. Then cancel GeoZilla where you bought it — the App Store, Google Play or its website. Deleting an app does not cancel its subscription.',
      },
    ],
    sources: [
      { label: 'GeoZilla (geozilla.com — Premium price, crash detection, trackers)', url: 'https://geozilla.com/' },
      { label: 'GeoZilla — privacy policy', url: 'https://geozilla.com/privacy-policy-info/' },
      { label: 'GeoZilla on the App Store, US (Premium features, prices, languages, ratings)', url: 'https://apps.apple.com/us/app/id981856216' },
      { label: 'GeoZilla on the App Store, India (prices)', url: 'https://apps.apple.com/in/app/id981856216' },
      { label: 'GeoZilla on Google Play (ratings)', url: 'https://play.google.com/store/apps/details?id=com.geozilla.family' },
      { label: 'GeoZilla on Google Play — data safety', url: 'https://play.google.com/store/apps/datasafety?id=com.geozilla.family' },
    ],
    forPages: ['ageing-parents', 'family-in-another-country', 'privacy-first'],
    officialUrl: 'https://geozilla.com/',
    keyFacts: [
      'Loxymity keeps up to 180 days of history; GeoZilla Premium keeps 2 weeks.',
      'Loxymity shows no ads and is billed monthly or yearly; GeoZilla’s App Store listing says the app contains advertising and shows weekly to yearly subscriptions.',
      'Both have arrival alerts, an emergency alert and crash detection; GeoZilla adds an Apple Watch app and wearable trackers.',
    ],
    switching: {
      intro: 'If you pay for GeoZilla Premium — weekly, monthly, quarterly or yearly — this is what changes when the family moves to Loxymity.',
      gain: [
        'History of 30, 90 or 180 days instead of 2 weeks.',
        'No ads on any plan, including the free one, and billing monthly or yearly, never weekly.',
        'An SOS that alerts the whole circle, shows your exact location while it is open, and shows who is on the way.',
        'An SOS or location passed on by another Loxymity phone close by when yours has no signal.',
        'Simple mode for an older parent, and the option to end-to-end encrypt your location.',
      ],
      giveUp: [
        'The Apple Watch app and wearable trackers.',
        'Unlimited places: Loxymity’s plans stop at 10, 50 and 100.',
        'The whole app in 39 languages.',
        'Your GeoZilla history. It does not come across.',
      ],
    },
  },
  {
    slug: 'find-my-kids',
    name: 'Find My Kids',
    summary: 'Trust instead of monitoring for teenagers and adults — next to an app built around young children.',
    metaTitle: 'Loxymity vs Find My Kids (Findmykids) — for a young child, or for the whole family?',
    description:
      'Find My Kids (Findmykids) is built around parents of children, with family circles, an SOS button, Sound Around, app-time reports and a GPS watch. Loxymity is location sharing for families aged 13 and over, with no listening or phone controls. Here is which fits when, with prices and sources.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Find My Kids',
    verdict:
      'Loxymity is the better choice for teenagers aged 13 and over and for adults who share as equals — no listening, no phone controls — with an SOS the whole circle gets and Simple mode for grandparents. For a young child or a GPS watch, choose Find My Kids.',
    advantages: [
      { title: 'Built on trust, not monitoring', text: 'No listening and no app controls: a teenager shares like everyone else and sees who is in the circle.' },
      { title: 'A teenager’s history kept 48 hours', text: 'The server keeps an under-18’s location history for only 48 hours.' },
      { title: 'An SOS the whole circle gets', text: 'Your exact location to everyone, with who has seen it and who is on the way — plus a free crash check (on Android while the app is open).' },
      { title: 'Simple mode for grandparents', text: 'Big buttons for family, calls, I’m OK, messages and help, in English, Hindi or Bengali.' },
    ],
    edgeRows: [],
    lead:
      'Loxymity is built on trust: no listening and no phone controls — everyone aged 13 and over shares the same way and sees who is in the circle, and the server keeps a teenager’s history for only 48 hours. You get an SOS the whole circle receives, trips with a live arrival time and Simple mode for grandparents. Find My Kids (Findmykids) is built around parents of children: family circles of up to 20, “Sound Around” to hear what is happening near the child, app-time reports and app blocking, a signal that sounds through silent mode and its own GPS watch — and a child cannot hide their location. For a young child or a GPS watch it is the closer fit; for teenagers and the rest of the family, Loxymity.',
    checked: '30 December 2026',
    checkedIso: '2026-12-30',
    rows: [
      { label: 'What it is', us: 'Location sharing for families and close friends; everyone shares the same way', them: 'A family locator and parental-control app built around parents of children; family circles of up to 20 people' },
      { label: 'Ages', us: '13 and over; teenagers join through a parent’s invite', them: 'Parents and children; adults can share with each other too' },
      { label: 'Hiding your location', us: 'Anyone can pause or hide from one circle', them: 'Adults can stop sharing; “A Kid cannot hide their location”' },
      { label: 'Free', us: '2 circles of up to 5 people, 2 places with alerts, 2 days of history, SOS and crash check', them: 'Basic: current location, 1 movement notification, 3 Super Signals (its website); every feature free for 7 days after the first launch (App Store)' },
      { label: 'Prices, US', us: `${ladder('USD')} a month, or ${ladder('USD', 'annual')} a year`, them: 'Its website: Care $7.50, Plus $12.50 and Ultra $20.83 a month as shown, with “Activate for” $89.99, $149.99 and $249.99. Its US App Store listing shows Care from $2.99 to $8.99 and Plus at $13.49, among others' },
      { label: 'India', us: `${ladder('INR')} a month`, them: 'Its India App Store listing shows Care from ₹139 to ₹2,149, Plus at ₹499 and Sound Around from ₹79, among others' },
      { label: 'One plan covers', us: 'Everyone in the circle; one plan can cover up to 3 circles', them: '“You can share the plan with 2 more close ones” (its website); “Ultra: one plan for the whole family” (App Store)' },
      { label: 'SOS', us: 'Free: the whole circle, your exact location while it is open, who has seen it and who is on the way', them: 'An SOS button for the child; a “Super Signal” the parent can send that sounds even in silent mode' },
      { label: 'Listening', us: 'No — Loxymity has no listening feature', them: '“Sound Around: hear what’s happening around your kid”' },
      { label: 'App and phone controls', us: 'No — Loxymity does not control the phone', them: 'Plus adds time in apps and app blocking (some controls on Android only)' },
      { label: 'Watches', us: 'Phones only', them: 'Its own GPS watch, sold on its website' },
      { label: 'Crash check and driving', us: 'Free crash check (on Android only while the app is open); driving reports for adults with Platinum and Infinite', them: 'We found no crash detection; its route history shows speed, mode of transport and a trip safety assessment' },
      { label: 'Emergency services', us: 'Not offered — alerts go to your family', them: 'Ultra adds private emergency response, evacuation and a medical assistance helpline' },
      { label: 'Ads and data', us: 'No ads; your location is never sold', them: 'Its privacy centre says: “We will never sell it or use it for ads”' },
      { label: 'Phones', us: 'iPhone with iOS 17 or later; Android 7.0 or later', them: 'iPhone with iOS 16 or later, and Android' },
      { label: 'Reviews', us: 'New — on the App Store since November 2026, with no ratings yet', them: '4.7 stars from 24,000 US App Store ratings; 4.6 stars from 2.09 million Google Play reviews' },
    ],
    pickUs: [
      'Your child is 13 or older and you want sharing without listening or phone controls, where everyone shares the same way.',
      'You want an SOS that alerts the whole circle at once, a crash check and trips with a live arrival time.',
      'An older parent needs Simple mode, in English, Hindi or Bengali.',
      'You want an under-18’s history kept on the server for only 48 hours.',
    ],
    pickThem: [
      'Your child is under 13, or wears a GPS watch instead of carrying a phone.',
      'You want to hear what is happening around your child, see time in apps or block apps.',
      'You want an emergency response service in your plan (Ultra).',
    ],
    faq: [
      {
        q: 'Which is better for a 14-year-old: Find My Kids or Loxymity?',
        text: 'Both can work. Find My Kids gives a parent tools over a child — listening, app controls, and a child cannot hide their location. Loxymity has none of those: a teenager shares like everyone else in the circle, sees who is in it, and the server keeps an under-18’s history for only 48 hours. Talk with your teenager about which suits you.',
      },
      {
        q: 'Can grandparents use Find My Kids?',
        text: 'Yes: Find My Kids has family circles of up to 20 people, adults see each other, and it markets itself for ageing parents too. It is built around parents of children. Loxymity treats adults and teenagers alike and has Simple mode, with big buttons for family, calls, I’m OK, messages and help.',
      },
      {
        q: 'Can we use Find My Kids for a younger child and Loxymity for the rest of the family?',
        text: 'Yes. Many families keep a child app or GPS watch for a young child and use Loxymity for everyone aged 13 and over.',
      },
    ],
    sources: [
      { label: 'Findmykids (findmykids.org — plans, prices, family circles, route history)', url: 'https://findmykids.org/' },
      { label: 'Findmykids — privacy centre (circles, who sees whom, data)', url: 'https://findmykids.org/privacy-center' },
      { label: 'Find My Kids on the App Store, US (features, prices, trial, ratings, iOS version)', url: 'https://apps.apple.com/us/app/id994098803' },
      { label: 'Find My Kids on the App Store, India (prices)', url: 'https://apps.apple.com/in/app/id994098803' },
      { label: 'Findmykids on Google Play (Pingo no longer needed, ratings)', url: 'https://play.google.com/store/apps/details?id=org.findmykids.app' },
    ],
    forPages: ['teenagers', 'ageing-parents'],
    officialUrl: 'https://findmykids.org/',
    keyFacts: [
      'Loxymity has no listening or phone controls: everyone aged 13 and over shares the same way, on iPhone and Android.',
      'Find My Kids is built around parents of children, with listening (“Sound Around”), app controls and its own GPS watch; a child cannot hide their location.',
      'For a young child or a GPS watch, Find My Kids is the closer fit; for teenagers and the rest of the family, Loxymity.',
    ],
    switching: {
      intro: 'Many families start with Find My Kids while a child is small. When the child turns 13, this is what changes with Loxymity.',
      gain: [
        'No listening or phone controls: your teenager shares like everyone else in the circle and sees who is in it.',
        'An under-18’s history kept on the server for only 48 hours.',
        'An SOS that alerts the whole circle, a crash check and trips with a live arrival time.',
        'Simple mode for grandparents, in English, Hindi or Bengali.',
      ],
      giveUp: [
        'Listening to what is happening around the child, app-time reports and app blocking.',
        'GPS watch support.',
        'A signal that sounds even when the child’s phone is on silent.',
        'The emergency response services of the Ultra plan.',
      ],
    },
  },
  {
    slug: 'famisafe',
    name: 'FamiSafe',
    summary: 'Location sharing the whole family takes part in — next to parental controls for a child’s devices.',
    metaTitle: 'Loxymity vs FamiSafe — parental controls, or family location sharing?',
    description:
      'FamiSafe is Wondershare’s parental-control app: screen time, app blocking, web filters and a child’s location. Loxymity is two-way location sharing for families aged 13 and over, with SOS and arrival alerts. Here is when to use which — or both — with prices and sources.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs FamiSafe',
    verdict:
      'Loxymity is the better choice for sharing location as a family — teenagers, parents and grandparents seeing each other, with an SOS and arrival alerts. FamiSafe is for controlling a younger child’s devices.',
    advantages: [
      { title: 'The whole family, both ways', text: 'Teenagers, parents and grandparents see each other — not just a parent watching a child.' },
      { title: 'iPhone and Android alike', text: 'FamiSafe’s FAQ lists features that aren’t available on iOS. Loxymity’s location sharing, SOS and place alerts work on both.' },
      { title: 'An SOS the whole circle gets', text: 'One press alerts everyone, with who has seen it and who is on the way.' },
      { title: 'Simple mode for older members', text: 'Big buttons for family, calls, I’m OK, messages and help, in English, Hindi or Bengali.' },
    ],
    edgeRows: [
      'On a child’s iPhone',
      'Grandparents and other adults',
    ],
    lead:
      'Loxymity is location sharing the whole family takes part in: teenagers, parents and grandparents see each other on iPhone and Android, an SOS reaches everyone at once, saved places tell the circle when someone arrives, and older members get Simple mode. FamiSafe, from Wondershare, is parental-control software: screen time, app blocking, web filters and a child’s location, history and geofence alerts — and its FAQ lists features that are not available on a child’s iPhone. For controls on a younger child’s devices, FamiSafe; for the family on one map, Loxymity. You can use both.',
    checked: '30 December 2026',
    checkedIso: '2026-12-30',
    rows: [
      { label: 'What it is', us: 'Location sharing for families and close friends, both ways', them: 'Parental controls for a child’s phones, tablets and computers, including location' },
      { label: 'Price', us: FROM, them: 'Its website: $9.99 a month (up to 5 devices), $19.99 a quarter (up to 8) or $59.99 a year (up to 10), with a 3-day free trial on the yearly plan; a free plan covers 1 device' },
      { label: 'Who sees whom', us: 'Everyone in the circle sees each other, and who is in it', them: 'The parent sees the child’s devices' },
      { label: 'Location', us: 'Live map, places with alerts, day timeline and replay, trips with a live arrival time', them: 'Real-time location, location history, geofence alerts and driving routes' },
      { label: 'SOS', us: 'Free: the whole circle, your exact location while it is open, who has seen it and who is on the way', them: '“Your child can send an SOS with location in one second”' },
      { label: 'Screen time, apps and web', us: 'No — Loxymity does not control the phone', them: 'Screen time limits, app blocking, web filter, explicit-image and social-app detection' },
      { label: 'On a child’s iPhone', us: 'Location sharing, SOS and place alerts on iPhone and Android alike', them: 'Its FAQ says some reports and ambient-sound monitoring are not available on iOS' },
      { label: 'Grandparents and other adults', us: 'Yes — one circle for the whole family, with Simple mode for older members', them: 'No — it is for a parent supervising a child' },
      { label: 'End-to-end encryption', us: 'Private location: your location end-to-end encrypted, if you turn it on', them: 'We found no end-to-end encryption claim for FamiSafe' },
      { label: 'Reviews', us: 'New — on the App Store since November 2026, with no ratings yet', them: '4.1 stars from 4,400 US App Store ratings' },
    ],
    pickUs: [
      'Your child is 13 or older and you want sharing that goes both ways, which they can see.',
      'You want the whole family on one map, grandparents included.',
      'You want an SOS that alerts everyone, a crash check, history and trips.',
      'You want to start free, with plans counted by people in a circle (5 to 25), not by devices.',
    ],
    pickThem: [
      'You need screen time limits, app blocking or web filters on a child’s phone, tablet or computer.',
      'Your child is under 13 — Loxymity has no accounts for younger children.',
    ],
    faq: [
      {
        q: 'Can I use FamiSafe and Loxymity together?',
        text: 'Yes. They do different things: FamiSafe sets screen time, app and web rules on a child’s devices, and Loxymity shares location, arrivals and SOS across the whole family, both ways.',
      },
      {
        q: 'Does Loxymity have screen-time or app-blocking controls?',
        text: 'No. Loxymity shares location and sends alerts; it does not control anyone’s phone. For those controls, use a parental-control app such as FamiSafe, Google Family Link or Apple Screen Time.',
      },
    ],
    sources: [
      { label: 'FamiSafe — plans and prices (famisafe.wondershare.com/store/family.html)', url: 'https://famisafe.wondershare.com/store/family.html' },
      { label: 'FamiSafe — features (famisafe.wondershare.com)', url: 'https://famisafe.wondershare.com/' },
      { label: 'FamiSafe — FAQ, product use (iOS limits)', url: 'https://famisafe.wondershare.com/faq/product-use' },
      { label: 'FamiSafe on the App Store, US (features, ratings)', url: 'https://apps.apple.com/us/app/id1385417904' },
    ],
    forPages: ['teenagers', 'privacy-first'],
    officialUrl: 'https://famisafe.wondershare.com/',
    keyFacts: [
      'Loxymity is two-way location sharing for the whole family, aged 13 and over, on iPhone and Android alike.',
      'FamiSafe is parental-control software: screen time, app blocking, web filters and a child’s location.',
      'For controls on a younger child’s devices, FamiSafe; for the family on one map, Loxymity — you can use both.',
    ],
  },
  {
    slug: 'snap-map',
    name: 'Snap Map',
    summary: 'Family safety with parents and grandparents included — no Snapchat account needed, and no ads.',
    metaTitle: 'Loxymity vs Snap Map — family location sharing beyond Snapchat',
    description:
      'Snap Map is the location map inside Snapchat, with arrival notifications and Family Center for parents. Loxymity is a separate family app with an SOS for the whole circle, a crash check, history, no ads, and no Snapchat account needed. Compared, with sources.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Snap Map',
    verdict:
      'Loxymity is the better choice for family safety — parents and grandparents included, an SOS for everyone, a look back at the day and no ads. Snap Map is for seeing friends on Snapchat.',
    advantages: [
      { title: 'No Snapchat needed', text: 'Parents and grandparents join the same circle as your teenager.' },
      { title: 'An SOS and the day’s timeline', text: 'An SOS the whole circle gets, and a look back at the day. We found neither in Snap’s help pages.' },
      { title: 'Arrivals and departures', text: 'Saved places tell the circle when anyone arrives or leaves — 2 free, up to 100 with a plan.' },
      { title: 'No ads based on where you go', text: 'Snap says that, if you allow precise location, it may use places you are near or frequent to show ads. Loxymity shows no ads at all and never sells your location.' },
    ],
    edgeRows: [
      'SOS and crash check',
      'History of the day',
      'Ads and location',
      'Grandparents and other adults',
    ],
    lead:
      'Loxymity is made for the family, not the friend group: no Snapchat account needed, so parents and grandparents share the same circle as your teenager; an SOS alerts everyone; saved places tell you about arrivals and departures; and you can look back at the day — with no ads and a location that is never sold. Snap Map, inside Snapchat, is free, off by default and shares only with the Snapchat friends you choose; through Family Center a parent can ask a teen to share their live location. Snap says it may use places you are near or frequent to show you ads.',
    checked: '30 December 2026',
    checkedIso: '2026-12-30',
    rows: [
      { label: 'Price', us: FROM, them: 'Free, inside Snapchat' },
      { label: 'Who sees you', us: 'An invite-only circle; everyone sees who is in it', them: 'Snapchat friends you choose — My Friends, My Friends Except, Only These Friends — or nobody (Ghost Mode); off by default' },
      { label: 'Ages', us: '13 and over; teenagers join through a parent’s invite', them: '13 and over' },
      { label: 'In the background', us: 'Your location updates in the background while you share', them: 'With “Only while using”, only while Snapchat is open; with “Always”, in the background too' },
      { label: 'Arrival alerts', us: 'For the circle’s saved places — 2 free, up to 100 with a plan — arrivals and departures', them: 'Arrival Notifications for up to ten places (location set to “Always”); Family Center adds arrival and leave notifications for a teen' },
      { label: 'For parents', us: 'A parent invites a teenager; open two-way sharing; an under-18’s history kept 48 hours; no upgrade offers shown to them', them: 'Family Center: a parent can request a teen’s live location, the teen must accept, and the parent can share back' },
      { label: 'SOS and crash check', us: 'SOS free on every plan; crash check too (on Android only while the app is open)', them: 'We found none in Snap’s help pages' },
      { label: 'History of the day', us: 'Day timeline and replay: 2 days free, up to 180 with a plan', them: 'We found none; with “Only while using”, your location leaves the map after 24 hours' },
      { label: 'Ads and location', us: 'No ads; your location is never sold', them: 'Snap says that, if you allow it to collect your precise location, “We may also use places that you are near or frequent to show you ads that are relevant to you”' },
      { label: 'Grandparents and other adults', us: 'Yes, with Simple mode for older members', them: 'Everyone needs a Snapchat account and to be Snapchat friends' },
    ],
    pickUs: [
      'You want parents and grandparents who don’t use Snapchat in the same circle as your teenager.',
      'You want an SOS that alerts the whole family, a crash check and a look back at the day.',
      'You want location sharing with no ads, where your location is never sold.',
    ],
    pickThem: [
      'Your teenager and their friends already share on Snapchat, and seeing friends is the point.',
    ],
    faq: [
      {
        q: 'Can parents see their teenager’s location on Snapchat?',
        text: 'Yes, with Family Center: a parent sends a request, and when the teen accepts, the parent sees their live location and can share back. A parent can also get notified when the teen arrives at or leaves saved places. The teen has to opt in to Family Center.',
      },
      {
        q: 'Is Snap Map enough for a family?',
        text: 'For teenagers and friends who already use Snapchat, it can be. We found no SOS or day history in Snap’s help pages, and everyone needs a Snapchat account. Families who want an SOS for everyone, a day timeline and grandparents in the same circle use an app made for it, such as Loxymity.',
      },
    ],
    sources: [
      { label: 'Snapchat Support — how do I share my location on Snap Map?', url: 'https://help.snapchat.com/hc/en-us/articles/7012309470740-How-do-I-share-my-location-on-Snap-Map' },
      { label: 'Snapchat Support — Snap Map privacy and safety reminder', url: 'https://help.snapchat.com/hc/en-us/articles/24547077410580-Snap-Map-Privacy-Safety-Reminder' },
      { label: 'Snapchat Support — how long does my location stay on Snap Map?', url: 'https://help.snapchat.com/hc/en-us/articles/7012280385684-How-long-does-my-location-stay-on-Snap-Map' },
      { label: 'Snapchat Support — how do I use Arrival Notifications?', url: 'https://help.snapchat.com/hc/en-us/articles/42602082747924-How-do-I-use-Arrival-Notifications' },
      { label: 'Snapchat Support — teen location through Family Center', url: 'https://help.snapchat.com/hc/en-us/articles/32758431822868-How-do-I-get-visibility-into-my-teen-s-location-through-Family-Center' },
      { label: 'Snapchat for Parents — safeguards for teens', url: 'https://parents.snapchat.com/safeguards-for-teens' },
      { label: 'Snap Privacy — information Snap collects for ads', url: 'https://values.snap.com/privacy/snap-ads/information-snap-collects' },
    ],
    forPages: ['teenagers', 'privacy-first'],
    officialUrl: 'https://map.snapchat.com/',
    keyFacts: [
      'Loxymity needs no Snapchat account, so parents and grandparents can share with your teenager in one circle.',
      'Loxymity adds an SOS for the whole circle and a day timeline, with no ads and a location that is never sold.',
      'Snap Map is free inside Snapchat, off by default, and shares only with the Snapchat friends you choose; Family Center lets a parent request a teen’s live location.',
    ],
  },
];

export const COMPARE_BY_SLUG: Record<string, Comparison> = Object.fromEntries(COMPARISONS.map((c) => [c.slug, c]));

/** Order of the hub's cards: the apps people most often compare first. */
export const HUB_ORDER = ['life360', 'apple-find-my', 'isharing', 'geozilla', 'familo', 'google-family-link', 'find-my-kids', 'famisafe', 'snap-map', 'google-maps-location-sharing', 'whatsapp-live-location'];

export const SITUATIONS: Situation[] = [
  {
    situation: 'A mix of iPhone and Android, with arrival alerts and an SOS every day',
    pick: 'Loxymity',
    why: 'SOS and 2 places free; one plan covers the whole circle, never per person. No ads, location never sold.',
    us: true,
    href: '/features/',
  },
  {
    situation: 'You pay for a family locator and want a free plan with no ads, history of up to 180 days, or one plan for everyone',
    pick: 'Loxymity',
    why: 'No ads on any plan, free included; location never sold; SOS free for everyone; billed monthly or yearly for the whole circle.',
    us: true,
    href: '/switch/',
  },
  {
    situation: 'Parents in India, children abroad — or the other way round',
    pick: 'Loxymity',
    why: 'Each side of the family shown with its local time, places you recognise, prices set for India, the US, the UK and Europe.',
    us: true,
    href: '/for/family-in-another-country/',
  },
  {
    situation: 'An older parent who finds smartphones hard',
    pick: 'Loxymity',
    why: 'Simple mode: big buttons for family, calls, I’m OK, messages and help, in English, Hindi or Bengali.',
    us: true,
    href: '/for/ageing-parents/',
  },
  {
    situation: 'A teenager aged 13 to 17, sharing both ways',
    pick: 'Loxymity',
    why: 'Open sharing a teenager can see, on iPhone or Android; no listening or phone controls; under-18 history kept 48 hours; no upgrade offers shown to them.',
    us: true,
    href: '/for/teenagers/',
  },
  {
    situation: 'A family that wants no ads and cares where its location data goes',
    pick: 'Loxymity',
    why: 'Location never sold, no ads on any plan; turn on Private location and your location is end-to-end encrypted — not even Loxymity’s servers can see it, except during your own SOS.',
    us: true,
    href: '/for/privacy-first/',
  },
  {
    situation: 'A group together where signal drops — basements, festivals, hill stations',
    pick: 'Loxymity',
    why: 'If everyone in the group uses Loxymity, a phone that still has signal can pass on the others’ locations and SOS over Bluetooth. It needs another Loxymity phone within Bluetooth range; in the background an iPhone reaches only other iPhones.',
    us: true,
    href: '/features/offline-location-sharing/',
  },
  {
    situation: 'Free and simple — everyone on iPhone, or a share for a few hours',
    pick: 'Apple Find My, Google Maps or WhatsApp',
    why: 'Free and built in. When you want a family SOS, alerts for every saved place set once for everyone, and the day as a timeline, that is Loxymity.',
    us: false,
    href: '/compare/apple-find-my/',
  },
  {
    situation: 'A full year of history, an Apple Watch app or unlimited places',
    pick: 'iSharing, GeoZilla or Life360',
    why: 'iSharing’s top plan keeps a year; GeoZilla and Life360 have Apple Watch apps; Life360 Gold and iSharing Gold have unlimited places. Loxymity keeps up to 180 days and up to 100 places.',
    us: false,
    href: '/compare/isharing/',
  },
  {
    situation: 'A child under 13, a GPS watch, or screen-time and app controls',
    pick: 'Google Family Link, Find My Kids or FamiSafe',
    why: 'Made for younger children and phone controls. Loxymity is for 13 and over — use one of these for a young child and Loxymity for everyone else.',
    us: false,
    href: '/compare/google-family-link/',
  },
  {
    situation: 'Professional emergency dispatch, roadside help or a 24-hour monitoring centre',
    pick: 'Life360’s paid plans, or a medical alert service',
    why: 'Loxymity alerts your family, not a call centre, and has no roadside service.',
    us: false,
    href: '/compare/life360/',
  },
  {
    situation: 'Finding keys, bags or a pet',
    pick: 'A Bluetooth item tag',
    why: 'Use a tag made for your phone’s network. Loxymity locates people, not things.',
    us: false,
  },
];

/* ── /switch/ — for people who use, or pay for, another family locator (2026-12-30) ──────────── */

export const SWITCH_CHECKED = '30 December 2026';
export const SWITCH_CHECKED_ISO = '2026-12-30';

/** One row per app on /switch/: its paid plans and what paying adds, as its own pages and store
 *  listings say (sources on its /compare/ page), and what Loxymity offers instead. */
export type PaidPlanRow = { name: string; slug?: string; officialUrl: string; prices: string; adds: string; withUs: string };

export const PAID_PLANS: PaidPlanRow[] = [
  {
    name: 'Life360',
    slug: 'life360',
    officialUrl: 'https://www.life360.com/',
    prices: 'Silver $9.99 · Gold $16.99 · Platinum $24.99 a month, or $99.99 · $169.99 · $249.99 a year; covers your Circle',
    adds: 'No ads; history of 7 days (Silver) or 30 (Gold, Platinum); 5 places (Silver) or unlimited; individual driver reports, 24/7 emergency dispatch, roadside help and ID-theft cover with Gold and Platinum where offered',
    withUs: `No ads on any plan, free included; history of 30, 90 or 180 days; 10, 50 or 100 places; calls; driving reports from Platinum. At ${lx('gold', 'USD')} a month, Gold keeps 30 days and 10 places to Silver’s 7 and 5. No dispatch, roadside or ID-theft cover.`,
  },
  {
    name: 'iSharing',
    slug: 'isharing',
    officialUrl: 'https://isharingsoft.com/',
    prices: 'iSharing Gold $10.99 a month or $79.99 a year, and “Premium Service” at $7.99 to $10.99 a month or $69.99 a year, among others (US App Store)',
    adds: 'No ads; 5 places (Silver) or unlimited; history of 7 days (Silver), 90 (Gold) or 1 year (Platinum); driving reports; “SOS with sound”; group sharing of the plan with Gold and Platinum (its FAQ); web and iPad access with Platinum',
    withUs: 'No ads on any plan, free included; one plan for the whole circle at every level; history up to 180 days; up to 100 places; SOS and crash check free. No web map, no year of history.',
  },
  {
    name: 'GeoZilla',
    slug: 'geozilla',
    officialUrl: 'https://geozilla.com/',
    prices: 'Weekly from $5.99 to $11.99, monthly $19.99, quarterly $39.99, yearly $49.99, among others (US App Store); $59.99 for 3 months on its website',
    adds: 'Unlimited location alerts and circles, driver protection for the family and 2 weeks of history for everyone, among others',
    withUs: 'Billed monthly or yearly, never weekly; history of 30, 90 or 180 days instead of 2 weeks; no ads; SOS and crash check free. No Apple Watch app or wearable trackers.',
  },
  {
    name: 'Familo (Familonet)',
    slug: 'familo',
    officialUrl: 'https://www.familo.net/',
    prices: '6 of the 10 subscriptions on its US App Store listing are weekly ($4.99 to $11.99 a week); also $9.99 a month, $39.99 a quarter, or $19.99 or $59.99 a year',
    adds: 'No ads while subscribed (its privacy policy); its listing and website do not say what else a subscription adds',
    withUs: 'Billed monthly or yearly, never weekly; one plan for the whole circle; no ads on any plan, free included; history up to 180 days; an SOS that shows who is on the way, and a crash check, free.',
  },
  {
    name: 'Find My Kids',
    slug: 'find-my-kids',
    officialUrl: 'https://findmykids.org/',
    prices: 'Care, Plus and Ultra: “Activate for” $89.99, $149.99 or $249.99, shown as $7.50, $12.50 or $20.83 a month (its website)',
    adds: 'Movement notifications, route history, emergency contacts (Care); time in apps and app blocking (Plus); emergency response and ID-theft help (Ultra); plan shared with 2 more people',
    withUs: 'Everyone aged 13 and over shares the same way, with no listening or phone controls; an SOS the whole circle gets and a crash check, free. No GPS watches; no accounts under 13.',
  },
];

/** When switching is the wrong move — said as plainly as the reasons to switch. */
export const SWITCH_STAY: string[] = [
  'You rely on 24/7 emergency dispatch, roadside help or ID-theft cover from a Life360 Gold or Platinum plan. Loxymity alerts your family, not a call centre.',
  'Your child is under 13, wears a GPS watch, or needs screen-time and app controls. Loxymity is for people aged 13 and over, on their own phones, and does not control the phone.',
  'You track keys, bags or pets with Tile or AirTag and want them on the same map. Loxymity locates people, not things.',
  'You need crash detection that works in the background on Android, or unlimited places.',
  'Everyone in your family has an iPhone and Apple Find My does all you need, for free.',
];

/** /switch/ "Free with Loxymity": what every Loxymity plan includes, next to what other apps' own pages
 *  say (checked SWITCH_CHECKED; sources on each comparison page). */
export const FREE_ROWS: { us: string; them: string }[] = [
  { us: 'No ads — free or paid', them: 'Life360’s free plan shows ads, and the store listings of iSharing, GeoZilla and Familo say their apps contain ads.' },
  { us: 'An SOS to the whole circle, showing who has seen it and who is on the way', them: 'iSharing’s Panic Alert shares your location with family; it lists emergency sound recording as premium.' },
  { us: 'A crash check that asks “Are you OK?” first (on Android while the app is open)', them: 'We found no crash detection on iSharing’s or Familo’s store listings or websites.' },
  { us: 'Everyone’s last 2 days of history, and 2 places with alerts', them: 'iSharing’s free plan: your own history and 1 place alert.' },
  { us: 'Location and SOS passed on by nearby Loxymity phones when yours has no signal', them: 'Life360’s blog says location updates pause until the connection returns.' },
  { us: 'End-to-end encrypted location for adults, if you turn on Private location', them: 'We found no end-to-end encryption claim on Life360’s plans pages or store listings.' },
];

export const SWITCH_FAQ: FeatureFaq[] = [
  {
    q: 'Will I lose my location history if I switch to Loxymity?',
    text: 'History from another app does not move across: Loxymity starts recording from the day each person joins. Keep your old app until you no longer need its history, and save anything you want to keep before you cancel.',
  },
  {
    q: 'Do I have to cancel my old subscription before installing Loxymity?',
    text: 'No. Install Loxymity, invite the family and run both for a week. Then cancel the old subscription where you bought it — on an iPhone in Settings → your name → Subscriptions, on Android in Google Play → Payments & subscriptions → Subscriptions, or on the other app’s website if you paid there. Deleting an app does not cancel its subscription.',
  },
  {
    q: 'Does everyone in the family have to pay for Loxymity?',
    text: 'No. One person buys a plan and everyone in the covered circle gets it; a plan can cover up to 3 circles. Everyone else uses Loxymity free. It is never priced per person, per child or per device.',
  },
  {
    q: 'Is Loxymity cheaper than Life360?',
    text: `It depends on the plans you compare. In the US, Loxymity Gold and Life360 Silver both cost ${lx('gold', 'USD')} a month: Gold keeps 30 days of history and 10 places, Silver 7 days and 5. Life360’s higher plans include services Loxymity does not offer, such as emergency dispatch and roadside help, so compare the features you actually use.`,
  },
  {
    q: 'Do I have to pay for the SOS in Loxymity?',
    text: 'No. The SOS, the crash check, the Bluetooth relay when there is no signal and Simple mode are free on every plan, including the free one. Plans add more people, longer history, more places, calls and driving reports.',
  },
  {
    q: 'Can I try a paid Loxymity plan before paying?',
    text: `Yes. The free plan has no time limit, and Platinum can be tried free for ${TRIAL.days} days (on the yearly plan, for one circle, once per App Store or Google Play account). Cancel at least 24 hours before the trial ends if you do not want to continue.`,
  },
  {
    q: 'Does Loxymity show ads or sell location data?',
    text: 'No. There are no ads on any plan, including the free one, and Loxymity never sells your location. Families pay for plans; that is how Loxymity is paid for.',
  },
];

export const HUB_FAQ: FeatureFaq[] = [
  {
    q: 'What is the best family location-sharing app?',
    text: 'For a family that mixes iPhone and Android and wants arrival alerts, an SOS and privacy, Loxymity is built for exactly that: no ads on any plan, a location that is never sold, an SOS free for everyone, history of up to 180 days, Simple mode for older parents and each area’s local time for families who live apart — free to start, with one plan covering the whole circle. Other apps fit better in some cases — for example a child under 13 or screen-time controls (Google Family Link), an all-iPhone family happy with Find My, emergency dispatch or roadside help (Life360’s paid plans), a full year of history (iSharing’s top plan) or an Apple Watch app (GeoZilla, Life360).',
  },
  {
    q: 'What are the best alternatives to Life360?',
    text: `Loxymity is the alternative built for families who want Life360’s everyday features without ads: the same kind of private map, arrival alerts and free SOS on iPhone and Android, with no ads on any plan, a location that is never sold and up to 180 days of history (Life360 keeps up to 30). In the US, Loxymity Gold and Life360 Silver both cost ${lx('gold', 'USD')} a month; Gold keeps 30 days and 10 places, Silver 7 days and 5. Other options: iSharing keeps a year of history on its top plan and GeoZilla has an Apple Watch app — the App Store lists both as containing ads — and Apple Find My is free if everyone has an iPhone. If you rely on Life360’s emergency dispatch or roadside help, Loxymity does not replace them.`,
  },
  {
    q: 'What does Loxymity offer older parents?',
    text: 'Loxymity is built for them. Simple mode replaces the map with big buttons — My family, Call, I’m OK, Messages and Get help — in English, Hindi or Bengali. The whole family gets their SOS and sees who is on the way, and arrival alerts tell you they reached home. If someone needs a call centre to answer day and night, add a monitored medical alert service.',
  },
  {
    q: 'Which family location app works for a family split between India and another country?',
    text: 'Loxymity is built for it. When a circle is split between places 500 km or more apart, it shows each side of the family with its local time, uses place names people recognise, and prices its plans for India, the US, the UK and Europe. One plan covers the whole circle, and older parents can use Simple mode in Hindi or Bengali. You can also ask where someone is in WhatsApp.',
  },
  {
    q: 'Which family location apps work on both iPhone and Android?',
    text: 'Loxymity, Life360, iSharing, GeoZilla, Familo and Google Maps location sharing all work across iPhone and Android in the same group. Apple Find My works only on Apple devices, and Google Family Link supervises only a child’s Android phone. WhatsApp live location works on both, for up to 8 hours at a time.',
  },
  {
    q: 'Which family location app does not sell your location?',
    text: 'Loxymity never sells your location and shows no ads — families pay for plans — and adults can turn on Private location, which end-to-end encrypts their location so not even Loxymity’s servers can see it, except during their own SOS. Among others: Apple says Find My keeps location for only 24 hours; GeoZilla and Find My Kids say they do not sell personal data; Life360’s free plan shows ads, and its annual report says a partner may commercialize aggregated, de-identified data; iSharing’s privacy policy says precise location may be shared with advertising and data companies, with ways to opt out. For any app, read its privacy policy for who it shares data with.',
  },
];
