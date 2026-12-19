import type { FeatureFaq } from '../features/_data';
import { formatPrice, planPrice, type Currency, type PlanId } from '../_lib/pricing';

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
    slug: 'life360',
    name: 'Life360',
    summary: 'The best-known family locator, next to one with no ads, longer history and help that gets through with no signal.',
    metaTitle: 'Loxymity vs Life360 — a Life360 alternative with no ads: prices and features compared',
    description:
      'Loxymity and Life360 compared, plan by plan: prices in the US, India, the UK and Europe, history, places, SOS, crash detection, driving reports, ads, location data and encryption — and when Life360 is the better choice.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Life360',
    lead:
      'Loxymity and Life360 do the same core job: a private family map, alerts when someone arrives or leaves, and a free SOS and crash detection. Choose Life360 if you want 24/7 emergency dispatch, roadside help or ID-theft cover from your plan in the countries where it offers them, or Tile trackers on the same map. Choose Loxymity if you want no ads on any plan and a company that never sells your location; more history for the money — in the US and India, Loxymity Gold costs the same as Life360 Silver and keeps 30 days of history and 10 places, where Silver keeps 7 days and 5; up to 180 days of history; the option of end-to-end encrypted location; help that can get through with no signal; or a family that lives partly in India.',
    checked: '19–20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'Free plan', us: '2 circles of up to 5 people, 2 places with alerts, 2 days of history, SOS and crash check — no ads', them: '2 places with alerts, 2 days of history, SOS alert and crash detection — with ads' },
      { label: 'A month, US', us: ladder('USD'), them: 'Silver $9.99 · Gold $16.99 · Platinum $24.99' },
      { label: 'A year, US', us: ladder('USD', 'annual'), them: 'Silver $99.99 · Gold $169.99 · Platinum $249.99' },
      { label: 'India', us: `${ladder('INR')} a month`, them: 'App Store India lists Silver at ₹299 and Gold at ₹499; Life360’s website shows US prices' },
      { label: 'A month, UK', us: ladder('GBP'), them: 'Silver £6.99 · Gold £9.99 · Platinum £19.99' },
      { label: 'A month, euro area', us: ladder('EUR'), them: 'Silver €5.99 · Gold €9.99 · Platinum not sold' },
      { label: 'One plan covers', us: 'Everyone in the circle; a plan can cover up to 3 circles', them: 'Everyone in one Circle' },
      { label: 'History', us: '2 days free · 30 days Gold · 90 Platinum · 180 Infinite', them: '2 days free · 7 days Silver · 30 days Gold and Platinum' },
      { label: 'Places with alerts', us: '2 free · 10 Gold · 50 Platinum · 100 Infinite', them: '2 free · 5 Silver · unlimited Gold and Platinum' },
      { label: 'SOS', us: 'Free: the whole circle, your exact location while it is open, who has seen it and who is on the way, and a second alert after 3 minutes. No dispatch centre', them: 'Free SOS alert to your Circle and contacts; Gold and Platinum add 24/7 emergency dispatch where offered' },
      { label: 'Crash detection', us: 'Free: “Are you OK?” for 30 seconds, then an urgent alert to the circle. On Android only while the app is open on screen', them: 'Free above 25 mph; paid plans add emergency dispatch' },
      { label: 'Driving reports', us: 'Platinum and Infinite, with time in traffic kept apart', them: 'Gold and Platinum' },
      { label: 'Roadside, ID theft and phone cover', us: 'Not offered', them: 'Gold and Platinum, in the US and some other countries — not in its euro-area plans' },
      { label: 'No signal', us: 'Nearby Loxymity phones can carry your location or SOS over Bluetooth', them: 'Its blog says location updates pause until connectivity returns' },
      { label: 'Ads', us: 'None, on any plan', them: 'The free plan shows ads; paid plans are ad-free' },
      { label: 'Location data', us: 'Never sold', them: 'Its 2025 annual report describes revenue from aggregated, de-identified location data, through a location-analytics partner' },
      { label: 'End-to-end encryption', us: 'Private location: your location end-to-end encrypted, if you turn it on', them: 'None mentioned; Google Play lists data as encrypted in transit' },
      { label: 'Languages', us: 'English; Simple mode also in Hindi and Bengali', them: 'English and 20 other languages, none of them Indian (App Store)' },
      { label: 'Phones', us: 'iPhone with iOS 17 or later; Android 7.0 or later', them: 'iPhone with iOS 18 or later; Android' },
      { label: 'Item trackers', us: 'No', them: 'Tile trackers on the same map' },
      { label: 'Reviews', us: 'New — on the App Store since November 2026', them: '4.8 stars from more than 3 million App Store ratings' },
    ],
    pickUs: [
      'You want no ads on any plan, and a company that never sells your location.',
      'You want more history for the money: 30 days from Gold, up to 180 with Infinite.',
      'Part of your family lives in India: rupee prices, Simple mode in Hindi or Bengali, and each area’s local time.',
      'You want help to get through when a phone has no signal, through nearby phones.',
      'You want the option to end-to-end encrypt your location.',
      'Someone in the family has an iPhone that runs iOS 17.',
    ],
    pickThem: [
      'You want 24/7 emergency dispatch, roadside help or ID-theft cover from your plan, where Life360 offers them.',
      'You want unlimited places with alerts.',
      'You use Tile trackers and want them on the same map.',
      'You want crash detection that works in the background on Android — Loxymity’s needs the app open there.',
      'You want driving reports for a teenager — Loxymity records no drives for under-18s.',
      'You want the most established app, with millions of reviews.',
    ],
    faq: [
      {
        q: 'Is Loxymity a good alternative to Life360?',
        text: 'For most families, yes: both give a private family map, arrival alerts, and a free SOS and crash detection, and both work on iPhone and Android. Loxymity has no ads on any plan, never sells your location, keeps more history for the price, can carry an SOS through nearby phones with no signal, and is built for families split between India and abroad. Life360 is the better choice if you want emergency dispatch, roadside help or ID-theft cover from your plan, or Tile trackers on the same map.',
      },
      {
        q: 'Is Loxymity cheaper than Life360?',
        text: 'Plan for plan, it gives more for the price. In the US and India, Loxymity Gold costs the same as Life360 Silver and keeps 30 days of history and 10 places instead of 7 days and 5. Loxymity Platinum costs less than Life360 Gold in the US and keeps 90 days of history, but Life360 Gold has unlimited places and adds emergency dispatch and roadside help where offered. In the UK and the euro area the prices differ plan by plan — see the table.',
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
      { label: 'Life360 on the App Store (US listing, ratings, languages, iOS version)', url: 'https://apps.apple.com/us/app/life360-find-friends-family/id384830320' },
      { label: 'Life360 on Google Play (contains ads)', url: 'https://play.google.com/store/apps/details?id=com.life360.android.safetymapd' },
      { label: 'Life360 on Google Play — data safety', url: 'https://play.google.com/store/apps/datasafety?id=com.life360.android.safetymapd' },
      { label: 'Life360 blog — does Life360 work offline?', url: 'https://www.life360.com/blog/does-life360-work-offline' },
      { label: 'Life360 — crash detection', url: 'https://www.life360.com/crash-detection' },
      { label: 'Life360, Inc. — annual report (Form 10-K) for 2025, SEC', url: 'https://www.sec.gov/Archives/edgar/data/1581760/000158176026000016/lifx-20251231.htm' },
    ],
    forPages: ['family-in-another-country', 'ageing-parents', 'privacy-first'],
  },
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
      { label: 'Price', us: FROM, them: 'Free' },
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
  {
    slug: 'apple-find-my',
    name: 'Apple Find My',
    summary: 'Free and built into every iPhone — until someone in the family uses Android.',
    metaTitle: 'Loxymity vs Apple Find My — family location sharing for iPhone and Android',
    description:
      'Apple Find My is free and built into Apple devices, with arrival alerts and Check In in Messages. Loxymity adds what a family needs when someone uses Android, or when they want SOS to the whole family, history, trips and Simple mode.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Apple Find My',
    lead:
      'If everyone in your family has an iPhone and you only need to see each other, Apple Find My is free, built in and enough. Loxymity is for families who need more than that: it works the same on iPhone and Android in one circle, and adds an SOS that alerts the whole family, a crash check, a day history, trips with a live arrival time, Simple mode for older parents, and a Bluetooth relay for places with no signal.',
    checked: '20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'Price', us: FROM, them: 'Free, built into Apple devices' },
      { label: 'Phones', us: 'iPhone and Android, any mix in one circle', them: 'Apple devices only — Apple lists no Android app' },
      { label: 'How long you share', us: 'As long as you are in the circle; pause, or hide from one circle, at any time. Temporary circles end on their own', them: 'For an hour, a day, indefinitely or until a time you choose' },
      { label: 'Arrival alerts', us: 'Set once for the circle’s saved places — 2 free, up to 100 with a plan', them: 'Up to 25 “Notify Me” alerts; a repeating alert needs your friend’s approval' },
      { label: 'SOS to the family', us: 'Free: the whole circle is alerted with your exact location and sees who is on the way', them: 'Not in Find My. The iPhone’s Emergency SOS calls emergency services, then texts your emergency contacts' },
      { label: 'History of the day', us: 'Day timeline and replay: 2 days free, up to 180 with a plan', them: 'Current location only' },
      { label: 'Getting home', us: 'Trips with a live arrival time, followed on the lock screen', them: 'Check In in Messages, when both phones run iOS 17 or later' },
      { label: 'No signal', us: 'Nearby Loxymity phones carry your location or SOS over Bluetooth', them: 'The Find My network finds offline Apple devices; satellite features only in some countries' },
      { label: 'For older parents', us: 'Simple mode: five big buttons, in English, Hindi or Bengali', them: 'Apple’s Assistive Access simplifies the whole iPhone' },
    ],
    pickUs: [
      'Anyone in the family — a parent, a teenager, a partner — uses an Android phone.',
      'You want an SOS that alerts the whole family, and a crash check.',
      'You want to look back at someone’s day, or follow a trip home with a live arrival time.',
      'An older parent needs big, simple buttons in Hindi or Bengali.',
    ],
    pickThem: [
      'Everyone in your family has an iPhone and you only need to see each other.',
      'You want something free and already on your phone.',
      'You also want to find AirTags, keys and lost Apple devices in the same app.',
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
    ],
    forPages: ['family-in-another-country', 'ageing-parents', 'friends-and-trips'],
  },
  {
    slug: 'google-maps-location-sharing',
    name: 'Google Maps location sharing',
    summary: 'Free and works on any phone — a live dot, a battery level and a few alerts.',
    metaTitle: 'Loxymity vs Google Maps location sharing — when a family needs more',
    description:
      'Google Maps location sharing is free on iPhone and Android and shows where someone is, their battery and a few arrival alerts. Loxymity adds an SOS for the whole family, a crash check, a day history, trips, Simple mode and a private, invite-only circle with no ads.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Google Maps location sharing',
    lead:
      'Google Maps location sharing — the same system Google’s Find Hub uses on Android — is free, works on iPhone and Android, and shows where someone is and their battery level. If that is all your family needs, it is a good choice. Loxymity is built for families who want more: an SOS that alerts everyone, a crash check, the day as a timeline, trips with a live arrival time, Simple mode for older parents, and a private, invite-only circle with no ads.',
    checked: '20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'Price', us: FROM, them: 'Free' },
      { label: 'Phones', us: 'iPhone and Android', them: 'iPhone and Android, with a Google Account' },
      { label: 'Who sees you', us: 'An invite-only circle; everyone sees who is in it', them: 'Each person you share with, one at a time, or anyone with a link' },
      { label: 'Arrival alerts', us: '2 saved places free, up to 100 with a plan, for the whole circle', them: 'Up to 5 alerts for each person; none for link shares or under-13s' },
      { label: 'SOS and crash check', us: 'Free on every plan', them: 'Not part of location sharing' },
      { label: 'History of the day', us: 'Day timeline and replay: 2 days free, up to 180 with a plan', them: 'May include places someone has recently been' },
      { label: 'Trips and flights', us: 'Live arrival time; flights on the family map', them: 'Not part of location sharing' },
      { label: 'Ads', us: 'No ads', them: 'Google Maps contains ads (Google Play listing)' },
    ],
    pickUs: [
      'You want an SOS and a crash check that tell the whole family.',
      'You want alerts for more places, set once for everyone, and the day as a timeline.',
      'An older parent needs Simple mode, or the family lives in two countries.',
      'You want a private family circle with no ads.',
    ],
    pickThem: [
      'You only need to see where someone is and their battery, for free.',
      'You share with one or two people and a handful of alerts is enough.',
      'Everyone already uses Google Maps and you do not want another app.',
    ],
    faq: [
      {
        q: 'Is Google Maps location sharing enough for a family?',
        text: 'For seeing where someone is and their battery, often yes — it is free and works on any phone. It has up to 5 arrival alerts per person and no SOS or crash check. Families who want those, a day history or Simple mode for older parents use an app built for it, such as Loxymity.',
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
      { label: 'Android Help — share your location in Find Hub (support.google.com/android/answer/15992026)', url: 'https://support.google.com/android/answer/15992026' },
      { label: 'Google Maps on Google Play', url: 'https://play.google.com/store/apps/details?id=com.google.android.apps.maps' },
    ],
    forPages: ['family-in-another-country', 'ageing-parents', 'teenagers'],
  },
  {
    slug: 'whatsapp-live-location',
    name: 'WhatsApp live location',
    summary: 'Great for a few hours with someone on WhatsApp. Not built for every day.',
    metaTitle: 'Loxymity vs WhatsApp live location — for a few hours, or every day',
    description:
      'WhatsApp live location is free and end-to-end encrypted, and stops after 15 minutes, 1 hour or 8 hours. Loxymity is for every day: arrival alerts, an SOS for the whole family, a day history, trips and Simple mode — and you can still ask where someone is in WhatsApp.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs WhatsApp live location',
    lead:
      'For a few hours with someone who already uses WhatsApp, its live location is free, end-to-end encrypted and all you need — it stops after 15 minutes, 1 hour or 8 hours. Loxymity is for every day: the family stays on one map without anyone resending a location, a saved place tells you when someone arrives, an SOS alerts everyone, and you can look back at the day. Loxymity also answers in WhatsApp: ask “where is Papa?” and get a reply.',
    checked: '20 December 2026',
    checkedIso: '2026-12-20',
    rows: [
      { label: 'Price', us: FROM, them: 'Free' },
      { label: 'How long it lasts', us: 'As long as you are in the circle; pause or hide from one circle at any time', them: '15 minutes, 1 hour or 8 hours, then it stops' },
      { label: 'Arrival alerts', us: 'Yes — 2 saved places free, up to 100 with a plan', them: 'No' },
      { label: 'SOS and crash check', us: 'Free on every plan', them: 'No' },
      { label: 'History of the day', us: 'Day timeline and replay: 2 days free, up to 180 with a plan', them: 'No' },
      { label: 'Everyone on one map', us: 'Yes, the whole circle', them: 'One live pin per chat' },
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
      'You do not want another app for a one-off meet-up.',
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
  },
];

export const COMPARE_BY_SLUG: Record<string, Comparison> = Object.fromEntries(COMPARISONS.map((c) => [c.slug, c]));

export const SITUATIONS: Situation[] = [
  {
    situation: 'Everyone has an iPhone, and you only need to see each other',
    pick: 'Apple Find My',
    why: 'Free and built in, with arrival alerts. It does not work with Android phones.',
    us: false,
    href: '/compare/apple-find-my/',
  },
  {
    situation: 'A mix of iPhone and Android, and a live dot is enough',
    pick: 'Google Maps location sharing',
    why: 'Free on any phone, with battery level and up to 5 alerts per person. No SOS or crash check.',
    us: false,
    href: '/compare/google-maps-location-sharing/',
  },
  {
    situation: 'A mix of iPhone and Android, with arrival alerts and an SOS every day',
    pick: 'Loxymity',
    why: 'SOS, crash check and 2 places free; one plan covers the whole circle, never per person. No ads, never sold.',
    us: true,
    href: '/features/',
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
    why: 'Simple mode: five big buttons (family, call, I’m OK, messages, help), in English, Hindi or Bengali.',
    us: true,
    href: '/for/ageing-parents/',
  },
  {
    situation: 'An older parent who needs someone to answer day and night',
    pick: 'A monitored medical alert service',
    why: 'A monitoring centre answers even when family can’t. Loxymity alerts the family, not a call centre.',
    us: false,
  },
  {
    situation: 'A teenager aged 13 to 17, sharing both ways',
    pick: 'Loxymity',
    why: 'Open sharing a teenager can see, on iPhone or Android; under-18 history kept 48 hours; no upgrade offers shown to them.',
    us: true,
    href: '/for/teenagers/',
  },
  {
    situation: 'A child under 13, or screen time and app controls',
    pick: 'Google Family Link or Apple Family Sharing',
    why: 'Made for younger children and phone controls. Loxymity is for 13 and over and does not control the phone.',
    us: false,
    href: '/compare/google-family-link/',
  },
  {
    situation: 'A family that cares where its location data goes',
    pick: 'Loxymity',
    why: 'Never sold, no ads; turn on Private location and your location is end-to-end encrypted.',
    us: true,
    href: '/for/privacy-first/',
  },
  {
    situation: 'Places with poor or no signal — basements, treks, crowds',
    pick: 'Loxymity',
    why: 'Nearby Loxymity phones can carry a location or an SOS over Bluetooth until one of them is online.',
    us: true,
    href: '/features/offline-location-sharing/',
  },
  {
    situation: 'Professional emergency dispatch or roadside help, in the US and a few other countries',
    pick: 'Life360 (paid plans)',
    why: 'Its paid plans add emergency dispatch. Loxymity has no dispatch centre and no roadside service.',
    us: false,
    href: '/compare/life360/',
  },
  {
    situation: 'A few hours with someone who uses WhatsApp',
    pick: 'WhatsApp live location',
    why: 'Free and end-to-end encrypted; stops after 15 minutes, 1 hour or 8 hours.',
    us: false,
    href: '/compare/whatsapp-live-location/',
  },
  {
    situation: 'Finding keys, bags or a pet',
    pick: 'A Bluetooth item tag',
    why: 'Use a tag made for your phone’s network. Loxymity locates people, not things.',
    us: false,
  },
];

export const HUB_FAQ: FeatureFaq[] = [
  {
    q: 'What is the best family location-sharing app?',
    text: 'It depends on the family. If everyone has an iPhone and you only need to see each other, Apple Find My is free and built in. For children under 13 and phone controls, Google Family Link or Apple Family Sharing. For a family that mixes iPhone and Android and wants arrival alerts and an SOS every day — especially a family looking after older parents or split between India and another country — Loxymity is built for that, and it is free to start.',
  },
  {
    q: 'Which family location apps work on both iPhone and Android?',
    text: 'Loxymity, Life360 and Google Maps location sharing all work across iPhone and Android in the same group. Apple Find My works only on Apple devices, and Google Family Link supervises only a child’s Android phone. WhatsApp live location works on both, for up to 8 hours at a time.',
  },
  {
    q: 'Which family location app does not sell your location?',
    text: 'Loxymity never sells your location and has no ads; families pay for plans, and that is the business. It also lets you turn on Private location, which end-to-end encrypts your location so not even Loxymity’s servers can see it. For any app, read its privacy policy for who it shares data with.',
  },
];
