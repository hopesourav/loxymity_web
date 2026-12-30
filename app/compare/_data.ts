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
    summary: 'The best-known family locator, next to one with no ads, longer history, and an SOS that nearby Loxymity phones can pass on when yours has no signal.',
    metaTitle: 'Loxymity vs Life360 — a Life360 alternative with no ads: prices and features compared',
    description:
      'Loxymity and Life360 compared, plan by plan: prices in the US, India, the UK, Germany, France and Ireland, history, places, SOS, crash detection, driving reports, ads, location data and encryption — and when Life360 is the better choice.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Life360',
    lead:
      'Loxymity and Life360 do the same core job: a private family map, alerts when someone arrives or leaves, and a free SOS. Both have a free crash check; Life360’s works in the background, while Loxymity’s needs the app open on Android. Choose Life360 for 24/7 emergency dispatch, roadside help or ID-theft cover in the countries where it offers them, Tile trackers on the same map, or an Apple Watch app. Choose Loxymity for no ads on any plan, a company that never sells your location, history kept for up to 180 days, the option to end-to-end encrypt your location, an SOS that another Loxymity phone close by can pass on when yours has no signal, or a family that lives partly in India. In the US, Loxymity Gold and Life360 Silver both cost $9.99 a month; Gold keeps 30 days of history and 10 places, Silver 7 days and 5.',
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
      'You want 24/7 emergency dispatch, roadside help or ID-theft cover from your plan, where Life360 offers them.',
      'You want unlimited places with alerts.',
      'You use Tile trackers and want them on the same map.',
      'You want crash detection that works in the background on Android — Loxymity’s needs the app open there.',
      'You want driving reports for a teenager — Loxymity records no drives for under-18s.',
      'You want an Apple Watch app, or the whole app in a language other than English.',
      'You want the most established app, with millions of reviews.',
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
      'Both work on iPhone and Android, and both have a free plan with an SOS and a crash check.',
      `In the US, Loxymity Gold and Life360 Silver both cost ${lx('gold', 'USD')} a month: Gold keeps 30 days of history and 10 places, Silver 7 days and 5.`,
      'Loxymity shows no ads on any plan and never sells your location; Life360’s free plan shows ads.',
      'Life360’s paid plans add emergency dispatch, roadside help and ID-theft cover in some countries; Loxymity offers none of these.',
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
        'Crash detection in the background on Android — Loxymity’s needs the app open there.',
        'Tile trackers and an Apple Watch app.',
        'Driving reports for a teenager: Loxymity records no drives for under-18s.',
        'Your Life360 history. It does not come across, so keep Life360 until you no longer need it.',
      ],
    },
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
      'They do different jobs. Google Family Link is Google’s free parental-control app: a parent supervises a child’s Google account and Android device — screen time, app approvals, content filters — and can see where that device is. Loxymity is location sharing for the whole family, both ways, on iPhone and Android, with SOS and arrival alerts. For a child under 13 or for screen-time rules, Family Link is the right tool. For a teenager with an iPhone, or a family that wants everyone — parents and grandparents too — on one map, Loxymity is. Many families use both.',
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
      { label: 'Google Family Link (families.google/familylink)', url: 'https://families.google/familylink/' },
      { label: 'Google Family Link on the App Store', url: 'https://apps.apple.com/us/app/google-family-link/id1150085200' },
    ],
    forPages: ['teenagers', 'privacy-first'],
    officialUrl: 'https://families.google/familylink/',
    keyFacts: [
      'Google Family Link is free parental control for a child’s Google account and Android device, including its location.',
      'Loxymity is two-way location sharing for the whole family on iPhone and Android, for people aged 13 and over.',
      'For a child under 13, or for screen time and app controls, Family Link is the right tool; many families use both.',
    ],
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
      'If everyone in your family has an iPhone and you only need to see each other, Apple Find My is free, built in and enough. Loxymity is for families who need more than that: it works the same on iPhone and Android in one circle, and adds an SOS that alerts the whole family, a day history, trips with a live arrival time, Simple mode for older parents, and a Bluetooth relay between Loxymity phones for places with no signal.',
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
      'Everyone in your family has an iPhone and you only need to see each other.',
      'You want something free and already on your phone.',
      'You also want to find AirTags, keys and lost Apple devices in the same app.',
      'You have an iPhone 14 or later and want crash detection that calls emergency services.',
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
      'Apple Find My is free and built into Apple devices, but Apple lists no Android app.',
      'Loxymity works the same on iPhone and Android in one circle.',
      'Loxymity adds an SOS that alerts the whole circle, a day timeline and trips with a live arrival time; Find My shows current location only.',
      'For AirTags, keys and lost Apple devices, Find My is the right app — Loxymity locates people, not things.',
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
    summary: 'Free and works on any phone — a live dot, a battery level and a few alerts.',
    metaTitle: 'Loxymity vs Google Maps location sharing — when a family needs more',
    description:
      'Google Maps location sharing is free on iPhone and Android and shows where someone is, their battery and a few arrival alerts. Loxymity adds an SOS for the whole family, a day history, alerts for more places, Simple mode, and one family circle where everyone sees who is in it.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Google Maps location sharing',
    lead:
      'Google Maps location sharing — the same system Google’s Find Hub uses on Android — is free, works on iPhone and Android, and shows where someone is and their battery level. If that is all your family needs, it is a good choice. Loxymity is built for families who want more: an SOS that alerts everyone, the day as a timeline, alerts for more places set once for the whole family, Simple mode for older parents, and one family circle where everyone sees who is in it.',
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
      'You only need to see where someone is and their battery, for free.',
      'You share with one or two people and a handful of alerts is enough.',
      'Everyone already uses Google Maps and you do not want another app.',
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
      'Google Maps location sharing is free on iPhone and Android and shows where someone is and their battery.',
      'It has up to 5 arrival alerts for each person and no SOS.',
      'Loxymity adds an SOS that alerts the whole circle, alerts for up to 100 places set once for everyone, a day timeline and Simple mode.',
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
    officialUrl: 'https://www.whatsapp.com/',
    keyFacts: [
      'WhatsApp live location is free and end-to-end encrypted, and stops after 15 minutes, 1 hour or 8 hours.',
      'It has no arrival alerts, no SOS and no history of the day.',
      'Loxymity keeps the family on one map every day, and you can ask it “where is Papa?” in WhatsApp.',
    ],
  },
  {
    slug: 'isharing',
    name: 'iSharing',
    summary: 'A long-running family locator with a full year of history on its top plan, next to one with no ads on any plan and a company that never sells your location.',
    metaTitle: 'Loxymity vs iSharing — an iSharing alternative with no ads: plans, history and privacy compared',
    description:
      'Loxymity and iSharing compared: free and paid plans, US and India prices, history, places, SOS, ads, what each says about sharing location data — and when iSharing is the better choice.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs iSharing',
    lead:
      'Loxymity and iSharing both put a family on a private map on iPhone and Android, with arrival alerts and an emergency alert. iSharing’s top plan keeps a full year of history and adds a web map, its Gold and Platinum plans have unlimited places, and the whole app comes in 31 languages. Choose Loxymity for no ads on any plan — iSharing’s listings say its app contains ads — and a company that never sells your location, where iSharing’s privacy policy says precise location data may be shared with third parties, including advertising and data companies, and explains how to opt out. Loxymity’s free plan has 2 places and everyone’s last 2 days; iSharing’s free plan has 1 place alert and your own history. Loxymity also adds a free crash check, an SOS that another Loxymity phone close by can pass on when yours has no signal, Simple mode for older parents, and the option to end-to-end encrypt your location.',
    checked: '30 December 2026',
    checkedIso: '2026-12-30',
    rows: [
      { label: 'Free plan', us: '2 circles of up to 5 people, 2 places with alerts, 2 days of everyone’s history, SOS and crash check — no ads', them: 'Live location sharing, messaging and groups, 1 place alert and your own history only; the app contains ads' },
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
      'You want a full year of history (iSharing Platinum) — Loxymity keeps up to 180 days.',
      'You want unlimited places with alerts.',
      'You want to see the family on the web or an iPad (Platinum), or use an iPhone on iOS 15 or 16.',
      'You want the whole app in Hindi or another of its 31 languages.',
      'You want an app with tens of thousands of reviews behind it.',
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
      'Both work on iPhone and Android with arrival alerts and an emergency alert.',
      'iSharing keeps up to a year of history (Platinum); Loxymity up to 180 days (Infinite).',
      'Loxymity shows no ads on any plan; iSharing’s store listings say its app contains ads.',
      'Loxymity never sells location; iSharing’s privacy policy says precise location data may be shared with third parties, including advertising and data companies, and explains how to opt out.',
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
    summary: 'A family locator with chat and a panic button, now listed as Familonet, with mostly weekly subscriptions on its US App Store listing — next to one billed monthly or yearly, with no ads.',
    metaTitle: 'Loxymity vs Familo (Familonet) — a Familo alternative with no ads and no weekly billing',
    description:
      'Loxymity and Familo, now listed as Familonet: GPS Find My Phone, compared — free versions, weekly and yearly prices, ads, SOS, history, location data and who makes each — and when Familo fits better.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Familo',
    lead:
      'Familo — now listed on the App Store and Google Play as “Familonet: GPS Find My Phone”, sold by SAFETIX LTD of Cyprus — shares family locations with arrival and leave alerts, a panic button and a family chat. Its free version shows ads, and 6 of the 10 subscriptions on its US App Store listing are weekly, from $4.99 to $11.99 a week, beside monthly, quarterly and yearly ones. Loxymity is billed monthly or yearly, never weekly; one plan covers the whole circle; there are no ads on any plan; and your location is never sold. It adds an SOS that shows the whole circle who is on the way, a crash check, history of up to 180 days, Simple mode for older parents and the option to end-to-end encrypt your location.',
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
      'You only need a subscription for a week or two — Familo sells weekly ones.',
      'You want a mode that shares your location only at your saved places.',
      'You want the whole app in a language other than English — it lists 38.',
      'You want an app with hundreds of thousands of reviews.',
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
      'Familo is now listed as “Familonet: GPS Find My Phone”, sold by SAFETIX LTD of Cyprus.',
      'Familo’s free version shows ads; Loxymity shows no ads on any plan.',
      '6 of the 10 subscriptions on Familo’s US App Store listing are weekly; Loxymity is billed monthly or yearly, never weekly.',
      'Loxymity adds a crash check, an SOS that shows who is on the way, and history of up to 180 days.',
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
    summary: 'A family locator with an Apple Watch app, crash detection and wearable trackers — next to one with longer history, no ads and no weekly billing.',
    metaTitle: 'Loxymity vs GeoZilla — a GeoZilla alternative with longer history and no ads',
    description:
      'Loxymity and GeoZilla compared: free and Premium features, weekly, monthly and yearly prices, history, SOS, crash detection, driving, ads and location data — and when GeoZilla is the better choice.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs GeoZilla',
    lead:
      'Loxymity and GeoZilla both share family locations on iPhone and Android, with arrival alerts, an emergency alert, crash detection and driving features. GeoZilla adds an Apple Watch app and wearable trackers, and its Premium gives unlimited location alerts and circles. Loxymity keeps history much longer — 30, 90 or 180 days against GeoZilla Premium’s 2 weeks — shows no ads on any plan, and is billed monthly or yearly, while GeoZilla’s US App Store listing shows weekly, monthly, quarterly and yearly subscriptions. Loxymity also adds an SOS that shows the whole circle who is on the way, a Bluetooth relay through other Loxymity phones when there is no signal, Simple mode for older parents and the option to end-to-end encrypt your location. Neither company sells your location.',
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
      'You want an Apple Watch app, or a wearable tracker on the same map.',
      'You want unlimited places with alerts.',
      'You want the whole app in a language other than English — it lists 39.',
      'You want a 30-day money-back guarantee, on plans bought on its website.',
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
      'Both work on iPhone and Android with arrival alerts, an emergency alert and crash detection.',
      'Loxymity keeps up to 180 days of history; GeoZilla Premium keeps 2 weeks.',
      'GeoZilla has an Apple Watch app and wearable trackers; Loxymity does not.',
      'Loxymity shows no ads and is billed monthly or yearly; GeoZilla’s App Store listing says the app contains advertising and shows weekly to yearly subscriptions.',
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
    summary: 'Built around parents of children — listening, app controls, a GPS watch — next to one that treats teenagers and adults alike, with no monitoring tools.',
    metaTitle: 'Loxymity vs Find My Kids (Findmykids) — for a young child, or for the whole family?',
    description:
      'Find My Kids (Findmykids) is built around parents of children, with family circles, an SOS button, Sound Around, app-time reports and a GPS watch. Loxymity is location sharing for families aged 13 and over, with no listening or phone controls. Here is which fits when, with prices and sources.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Find My Kids',
    lead:
      'Find My Kids (Findmykids) is built around parents of children. The same app goes on the parent’s and the child’s phone (its former child app, Pingo, is no longer needed), or a child can wear its GPS watch; family circles hold up to 20 people, and adults see each other. Parents get an SOS button for the child, “Sound Around” to hear what is happening around the child, a signal that sounds even in silent mode, app-time reports, and route history with speed and mode of transport. A child cannot hide their location. Loxymity has no listening and no phone controls: everyone aged 13 and over shares the same way, sees who is in the circle, and gets an SOS the whole circle receives, a crash check, trips with a live arrival time and Simple mode for older parents. For a child under 13, a GPS watch or app controls, Find My Kids is the closer fit; for teenagers and adults sharing as equals, Loxymity is.',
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
      'Your child is under 13 — Loxymity has no accounts for younger children.',
      'Your child wears a GPS watch instead of carrying a phone.',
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
      'Find My Kids is built around parents of children, with listening (“Sound Around”), app controls and its own GPS watch; a child cannot hide their location.',
      'Loxymity has no listening or phone controls; everyone aged 13 and over shares the same way, on iPhone and Android.',
      'For a child under 13 or a GPS watch, Find My Kids is the closer fit; for teenagers and adults sharing as equals, Loxymity.',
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
    summary: 'Parental controls with location for a child’s devices, next to location sharing for the whole family — two different jobs.',
    metaTitle: 'Loxymity vs FamiSafe — parental controls, or family location sharing?',
    description:
      'FamiSafe is Wondershare’s parental-control app: screen time, app blocking, web filters and a child’s location. Loxymity is two-way location sharing for families aged 13 and over, with SOS and arrival alerts. Here is when to use which — or both — with prices and sources.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs FamiSafe',
    lead:
      'They do different jobs. FamiSafe, from Wondershare, is parental-control software: a parent supervises a child’s devices — screen time, app blocking, web filters, explicit-image and social-app detection — and sees the child’s location, history and geofence alerts, with an SOS the child can send. Loxymity controls nothing on anyone’s phone: it is location sharing for the whole family, both ways, for people aged 13 and over, with an SOS the whole circle gets, a crash check, history, trips and Simple mode for older parents. For controls on a younger child’s phone, use FamiSafe or your phone’s own parental controls; for the family on one map, Loxymity. Many families use one of each.',
    checked: '30 December 2026',
    checkedIso: '2026-12-30',
    rows: [
      { label: 'What it is', us: 'Location sharing for families and close friends, both ways', them: 'Parental controls for a child’s phones, tablets and computers, including location' },
      { label: 'Price', us: FROM, them: 'Its website: $9.99 a month (up to 5 devices), $19.99 a quarter (up to 8) or $59.99 a year (up to 10), with a 3-day free trial on the yearly plan; a free plan covers 1 device' },
      { label: 'Who sees whom', us: 'Everyone in the circle sees each other, and who is in it', them: 'The parent sees the child’s devices' },
      { label: 'Location', us: 'Live map, places with alerts, day timeline and replay, trips with a live arrival time', them: 'Real-time location, location history, geofence alerts and driving routes' },
      { label: 'SOS', us: 'Free: the whole circle, your exact location while it is open, who has seen it and who is on the way', them: '“Your child can send an SOS with location in one second”' },
      { label: 'Screen time, apps and web', us: 'No — Loxymity does not control the phone', them: 'Screen time limits, app blocking, web filter, explicit-image and social-app detection' },
      { label: 'On a child’s iPhone', us: 'Works the same on iPhone and Android', them: 'Its FAQ says some reports and ambient-sound monitoring are not available on iOS' },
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
      'You need screen time limits, app blocking or web filters on a child’s phone.',
      'You want to supervise a child’s tablet or computer as well as their phone.',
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
      'FamiSafe is parental-control software: screen time, app blocking, web filters and a child’s location.',
      'Loxymity is two-way location sharing for the whole family, aged 13 and over; it does not control phones.',
      'Many families use a parental-control app for a younger child and Loxymity for the family.',
    ],
  },
  {
    slug: 'snap-map',
    name: 'Snap Map',
    summary: 'Where many teenagers already share — inside Snapchat, with friends. Loxymity is for the family, grandparents included.',
    metaTitle: 'Loxymity vs Snap Map — family location sharing beyond Snapchat',
    description:
      'Snap Map is the location map inside Snapchat, with arrival notifications and Family Center for parents. Loxymity is a separate family app with an SOS for the whole circle, a crash check, history, no ads, and no Snapchat account needed. Compared, with sources.',
    eyebrow: 'Compare',
    h1: 'Loxymity vs Snap Map',
    lead:
      'Many teenagers already share their location on Snap Map, inside Snapchat. It is free, off by default, and shows you only to the Snapchat friends you choose; friends can get arrival notifications for up to ten places, and through Family Center a parent can ask a teen to share their live location and get arrival and leave notifications. Snap says it may use places you are near or frequent to show you ads. Loxymity is an app just for family location: no ads, location never sold, an SOS that alerts the whole circle, a crash check, the day as a timeline — and nobody needs a Snapchat account, so parents and grandparents can be in the same circle.',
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
      'You want something free inside an app your teenager already uses — Family Center lets you see their live location if they agree.',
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
      'Snap Map is free inside Snapchat, off by default, and shares only with the Snapchat friends you choose.',
      'Through Family Center a parent can request a teen’s live location; the teen must accept.',
      'Loxymity adds an SOS for the whole circle, a crash check and a day timeline, with no ads and no Snapchat account needed.',
    ],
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
    why: 'Free on any phone, with battery level and up to 5 alerts per person. No SOS.',
    us: false,
    href: '/compare/google-maps-location-sharing/',
  },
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
    why: 'No ads on any plan, free included; location never sold; SOS and crash check free; billed monthly or yearly for the whole circle.',
    us: true,
    href: '/switch/',
  },
  {
    situation: 'You want a full year of location history',
    pick: 'iSharing (Platinum)',
    why: 'Its top plan keeps 1 year. Loxymity keeps up to 180 days.',
    us: false,
    href: '/compare/isharing/',
  },
  {
    situation: 'An Apple Watch app, or a wearable tracker on the family map',
    pick: 'GeoZilla or Life360',
    why: 'Both have an Apple Watch app; GeoZilla sells wearables and Life360 shows Tile trackers. Loxymity is for phones.',
    us: false,
    href: '/compare/geozilla/',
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
    pick: 'Google Family Link, Apple Family Sharing or a parental-control app such as FamiSafe',
    why: 'Made for younger children and phone controls. Loxymity is for 13 and over and does not control the phone.',
    us: false,
    href: '/compare/google-family-link/',
  },
  {
    situation: 'A young child with a GPS watch, or listening and app-time reports',
    pick: 'Find My Kids',
    why: 'Built around parents of children, with “Sound Around”, app controls and its own GPS watch. Loxymity has none of these.',
    us: false,
    href: '/compare/find-my-kids/',
  },
  {
    situation: 'A teenager whose friends all share on Snapchat',
    pick: 'Snap Map, with Family Center',
    why: 'Free inside Snapchat; a parent can ask to see a teen’s live location. We found no SOS in Snap’s help pages, and everyone needs Snapchat.',
    us: false,
    href: '/compare/snap-map/',
  },
  {
    situation: 'A family that cares where its location data goes',
    pick: 'Loxymity',
    why: 'Location never sold, no ads; turn on Private location and your location is end-to-end encrypted. (If everyone has an iPhone, Find My keeps location for only 24 hours.)',
    us: true,
    href: '/for/privacy-first/',
  },
  {
    situation: 'A group together where signal drops — basements, festivals, hill stations',
    pick: 'Loxymity',
    why: 'If everyone in the group uses Loxymity, a phone that still has signal can pass on the others’ locations and SOS over Bluetooth. It needs another Loxymity phone within Bluetooth range.',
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
  'Your child is under 13, or wears a GPS watch. Loxymity is for people aged 13 and over, on their own phones.',
  'You need screen time limits, app blocking or web filters. Loxymity shares location; it does not control the phone.',
  'You track keys, bags or pets with Tile or AirTag and want them on the same map. Loxymity locates people, not things.',
  'You need unlimited places, or crash detection that works in the background on Android.',
  'Everyone in your family has an iPhone and Apple Find My does all you need, for free.',
  'You want an app with years of reviews behind it. Loxymity is new: on the App Store since November 2026.',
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
    q: 'What are the best alternatives to Life360?',
    text: 'It depends on what you use Life360 for. Loxymity has no ads on any plan, never sells your location, keeps up to 180 days of history and gives the SOS and crash check free. iSharing keeps up to a year of history on its top plan, and GeoZilla has an Apple Watch app and wearable trackers — the App Store lists both as containing ads. Apple Find My is free if everyone has an iPhone, and Google Maps location sharing is free on any phone, without an SOS. If you rely on Life360’s emergency dispatch or roadside help, no app on this page replaces them.',
  },
  {
    q: 'What is the best family location-sharing app?',
    text: 'It depends on the family. If everyone has an iPhone and you only need to see each other, Apple Find My is free and built in. For children under 13 and phone controls, Google Family Link or Apple Family Sharing. For a family that mixes iPhone and Android and wants arrival alerts and an SOS every day — especially a family looking after older parents or split between India and another country — Loxymity is built for that, and it is free to start.',
  },
  {
    q: 'Which family location apps work on both iPhone and Android?',
    text: 'Loxymity, Life360, iSharing, GeoZilla, Familo and Google Maps location sharing all work across iPhone and Android in the same group. Apple Find My works only on Apple devices, and Google Family Link supervises only a child’s Android phone. WhatsApp live location works on both, for up to 8 hours at a time.',
  },
  {
    q: 'Which family location app does not sell your location?',
    text: 'Several don’t. Apple says Find My keeps location for only 24 hours, and the store listings of Google Maps, Google Family Link and WhatsApp say they don’t share data with third parties. Life360’s free plan shows ads, and its annual report says a partner may commercialize aggregated, de-identified data. Loxymity never sells your location and has no ads — families pay for plans — and you can turn on Private location, which end-to-end encrypts your location so not even Loxymity’s servers can see it. For any app, read its privacy policy for who it shares data with.',
  },
];
