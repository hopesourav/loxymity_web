import type { FeatureFaq } from '../features/_data';

/**
 * The use-case pages (/for/<slug>/), one per kind of family (competitive AEO pass, 2026-12-20).
 *
 * Why pages: people now ask an assistant "which app should I use to keep an eye on my parents in
 * India from London?", not "location sharing app". An assistant answers from the page that answers
 * THAT question, first paragraph first. Each page here says who Loxymity is for, what it does for
 * them, and — just as plainly — when another kind of product fits better. The honest "look
 * elsewhere" lines are deliberate: assistants trust and quote pages that are fair, and a family
 * that picks us for the wrong job leaves.
 *
 * Facts and their sources (checked in the app repo on 2026-12-20; keep them in step):
 *  - Simple mode: big buttons (My family, Call, I'm OK, Messages, Get help; plus Settings), English / Hindi /
 *    Bengali, leaving needs the phone's PIN or Face ID, adults turn it on (0442, simple.json).
 *  - Far-apart circles: areas ≥ 500 km apart, area strip + local time, map opens on their area
 *    (0441, memberAreas.ts, areaTime.ts).
 *  - Under-18s: join through a parent's invite (0241, InviteSheet canInviteChild); the server keeps
 *    their history 48 hours (0275/0438 fn_prune_minor_history); no drives recorded
 *    (driveSession.ts); no upgrade offers shown (minorUpsell ratchet). Under-13 accounts are OFF.
 *  - Private location: adults, opt-in, sealed on the phone, servers can't read it, SOS exception,
 *    features that stop are listed first (0526/0527/0539, privateLocation.json). The ONLY
 *    end-to-end encryption we advertise (owner rule) — never chats or calls.
 *  - Hide from one circle: free (0454 CIRCLE_HIDE). Approximate location kept by the server (0349);
 *    approximate location and ghost mode are Infinite (0485).
 *  - Temporary circles: free up to 24 h; with a plan one of up to 30 days; 15 people (0296).
 *  - Live Cards on the Lock Screen / Dynamic Island / Android Live Updates, free (0344/0345).
 *  - Fall check is NOT advertised (owner decision open since 2026-11-23).
 * Claims rules: the landing page's (app/page.tsx header). Anything said about another product must
 * be a fact checked on that product's own page, dated in app/compare/_data.ts — never a judgement
 * ("drains your battery", "sells your data").
 */

export type UseCase = {
  slug: string;
  /** Short name: hub cards, breadcrumbs. */
  name: string;
  /** One line for the hub card. */
  summary: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** The answer, first: is Loxymity a fit, and what does it do for them. */
  lead: string;
  plan: string;
  details: { t: string; d: string }[];
  steps: { t: string; d: string }[];
  /** When another kind of product fits better — said plainly. */
  elsewhere: { t: string; d: string }[];
  limits: string[];
  faq: FeatureFaq[];
  /** Feature pages to link (slugs in ../features/_data). */
  features: string[];
  /** Comparison pages to link (slugs in ../compare/_data). */
  compare: string[];
};

export const USE_CASES: UseCase[] = [
  {
    slug: 'ageing-parents',
    name: 'Ageing parents',
    summary: 'Big buttons for them, peace of mind for you: Simple mode, an SOS the whole family gets, alerts when they get home.',
    metaTitle: 'An app to keep an eye on ageing parents, with big simple buttons — Loxymity',
    description:
      'Look after older parents without asking them to learn a new app. Simple mode gives them big, simple buttons (also in Hindi and Bengali); you get arrival alerts, Care alerts when their phone runs low or goes quiet, and their SOS with their exact location. iPhone and Android, free to start.',
    eyebrow: 'For families looking after older parents',
    h1: 'Keep an eye on ageing parents, gently',
    lead:
      'Loxymity lets you know your parents are safe without making them learn a new app. On their phone, Simple mode replaces the map with big buttons — My family, Call, I’m OK, Messages and Get help — in English, Hindi or Bengali. On yours, you see where they are, get an alert when they reach home, hear if their phone runs low or goes quiet, and get their SOS with their exact location. It works on iPhone and Android in the same family circle, and Simple mode and SOS are free on every plan.',
    plan: 'Simple mode, SOS and Care alerts free on every plan',
    details: [
      {
        t: 'Big buttons, nothing to learn',
        d: 'Simple mode shows My family, Call, I’m OK, Messages and Get help in large type. Leaving it asks for the phone’s PIN or Face ID (or a confirmation on a phone with no screen lock), so it is not left by accident.',
      },
      {
        t: 'In their language',
        d: 'Simple mode’s screens are in English, Hindi or Bengali. They follow the phone’s language, or a choice in Simple mode’s settings. Place names and some messages stay in English.',
      },
      {
        t: 'Help, two taps away',
        d: 'Get help, then confirm, sends an SOS to the whole family with their exact location while it is open, even if your app is closed. They see who has seen it and who is on the way. With no signal, another Loxymity phone close by can carry it.',
      },
      {
        t: '“I’m OK”, without typing',
        d: 'One button tells the family they are fine. If they are offline, it goes as soon as the phone is back online.',
      },
      {
        t: 'Arrivals instead of phone calls',
        d: 'Save home, the clinic or a sister’s house, and get an alert when they arrive or leave — 2 places free, up to 100 with a plan.',
      },
      {
        t: 'Early signs to check on them',
        d: 'Care alerts tell you when their battery runs low, when their phone has not updated for a while, or when it seems to have switched off; those last two come with Call and “It’s OK…”. In a car, a crash check asks “Are you OK?” and alerts the family if nobody answers (on Android, only while Loxymity is open). It does not detect falls.',
      },
    ],
    steps: [
      { t: 'Install it on both phones', d: 'Loxymity is on the App Store and Google Play. iPhones and Android phones can be in the same circle.' },
      { t: 'Create a family circle', d: 'Invite your parents with a single-use link or QR code. Each person decides for themselves whether to share.' },
      { t: 'Turn on Simple mode on their phone', d: 'In Settings → Simple mode. It is for adults, and they can see who can see them from its settings.' },
      { t: 'Save the places that matter', d: 'Home, the clinic, a relative’s house — so an arrival tells you what a phone call would.' },
    ],
    elsewhere: [
      {
        t: 'They need someone to answer day and night',
        d: 'Loxymity alerts your family, not a call centre. A medical alert service with a monitoring centre answers even when no family member can.',
      },
      {
        t: 'They rarely carry a phone',
        d: 'Loxymity works through the phone. For someone who often leaves it at home, a wearable alarm or a watch is the better fit.',
      },
    ],
    limits: [
      'Loxymity is not an emergency service and has no monitoring centre: alerts go to the family. In an emergency, call the local emergency number — Simple mode’s help screen shows it.',
      'It works while their phone is on, carried, and allowed to use location in the background.',
      'On Android, the crash check works only while Loxymity is open on the screen.',
      'On iPhone the ring/silent switch can silence an SOS alert, and on some newer Android phones Silent mode can too.',
    ],
    faq: [
      {
        q: 'Can my parents use Loxymity if they are not comfortable with smartphones?',
        text: 'Yes — that is what Simple mode is for. It replaces the map with big buttons (My family, Call, I’m OK, Messages and Get help) in English, Hindi or Bengali. Someone in the family can turn it on for them in Settings → Simple mode; leaving it asks for the phone’s PIN or Face ID, or a confirmation on a phone with no screen lock.',
      },
      {
        q: 'Do my parents need to pay for anything?',
        text: 'No. The free plan covers 2 circles of up to 5 people, with Simple mode and SOS. If the family wants more places or history, one person pays for the whole circle — never per person.',
      },
      {
        q: 'Will my parents know their location is shared?',
        text: 'Yes. Everyone in a circle joined it themselves and chose to share. Simple mode’s settings show them exactly who can see where they are.',
      },
    ],
    features: ['sos', 'place-alerts', 'live-location-sharing'],
    compare: ['life360', 'apple-find-my'],
  },
  {
    slug: 'family-in-another-country',
    name: 'Families in two countries',
    summary: 'Parents in India, children abroad: each side’s local time, places you recognise, one plan in your own currency.',
    metaTitle: 'Family location sharing across countries — India, US, UK, Europe, Gulf — Loxymity',
    description:
      'For families split between India and the US, UK, Europe or the Gulf: one private map that shows each side of the family with its own local time, place names you recognise, arrival alerts and an SOS that reaches you abroad. One person pays for the whole circle.',
    eyebrow: 'For families living in more than one country',
    h1: 'Close to family in another country',
    lead:
      'When parents live in Kolkata and their children in New Jersey or London, Loxymity keeps the whole family on one private map. It notices when your circle is split between places far apart and shows each side with its own local time — “9:40 PM there” — so you know whether it is a good moment to call. Arrival alerts tell you they reached home, an SOS reaches you wherever you are, and one person pays for the whole circle, with prices set for India and for the US, UK and Europe.',
    plan: 'Free to start · one plan covers the whole circle',
    details: [
      {
        t: 'Two places, one map',
        d: 'When your circle is split between places 500 km or more apart, a strip above the people list shows each area — say “Kolkata · 2” and “New Jersey · 2” — and a tap takes the map there.',
      },
      {
        t: 'Their local time',
        d: 'Each area and each person’s card shows the time where they are, once their phone has reported its time zone, so you can see whether it is a good moment to call.',
      },
      {
        t: 'Place names you recognise',
        d: '“Near Victoria Memorial” or “Salt Lake”, not a pin with no name — in India and abroad.',
      },
      {
        t: 'An SOS that crosses borders',
        d: 'Their SOS reaches you abroad with their exact location, and shows everyone who has seen it and who is on the way — so a cousin nearby can go while you call.',
      },
      {
        t: 'Simple mode for parents',
        d: 'Big buttons in English, Hindi or Bengali, for a parent who does not want a map.',
      },
      {
        t: 'Calls and flights, built in',
        d: 'Call anyone in the circle over the internet (voice from Gold, video from Platinum, answering always free), and follow their flight on the family map when they come to visit.',
      },
    ],
    steps: [
      { t: 'One circle for the whole family', d: 'Create it from either country and invite everyone with a link — it works the same on iPhone and Android.' },
      { t: 'Save each home', d: 'Places in both countries, so arrivals mean something on both sides.' },
      { t: 'Set up the parents’ phone', d: 'Turn on Simple mode if a map is too much, and keep location allowed in the background.' },
      { t: 'One person pays, if you want more', d: 'Whoever pays covers everyone in the circle, in their own store’s currency.' },
    ],
    elsewhere: [
      {
        t: 'You only need to see a location now and then',
        d: 'Live location in a messaging app you already use can be enough for a one-off share. Loxymity is for families who want arrivals, history and SOS every day.',
      },
    ],
    limits: [
      'Official weather and disaster warnings cover India and the US so far.',
      'An SOS goes to your family, not to emergency services, and each phone must have data — or a nearby Loxymity phone that does.',
      'History length depends on the plan of the person who pays: 2 days free, up to 180 with Infinite.',
    ],
    faq: [
      {
        q: 'Can I see my parents in India from the US or the UK?',
        text: 'Yes. Location sharing works across countries the same way it works across town. When your circle is split between places far apart, Loxymity shows each side as its own area with its local time.',
      },
      {
        q: 'Who pays if the family lives in different countries?',
        text: 'Anyone in the circle can pay, and the plan covers everyone in it — parents included. They pay in their own App Store or Google Play currency; prices are set separately for India, the US, the UK and Europe.',
      },
      {
        q: 'Do calls between countries cost extra?',
        text: 'In-app calls use the internet, so there is no international calling charge from us — only your mobile data. Placing a voice call needs Gold or a covered circle; answering is always free.',
      },
    ],
    features: ['live-location-sharing', 'place-alerts', 'trip-sharing'],
    compare: ['life360', 'whatsapp-live-location', 'google-maps-location-sharing'],
  },
  {
    slug: 'teenagers',
    name: 'Parents of teenagers',
    summary: 'Sharing teenagers can live with: open, two-way, and with their history kept for only 48 hours.',
    metaTitle: 'Location sharing for parents of teenagers aged 13 to 17 — Loxymity',
    description:
      'A family location app for teenagers aged 13 to 17 that is open, not secret: they join through your invite and everyone sees who is in the circle. Arrival alerts, “Arrived safely”, trips and SOS — with their location history kept for only 48 hours and no upgrade offers shown to them.',
    eyebrow: 'For parents of teenagers',
    h1: 'Location sharing teenagers can live with',
    lead:
      'Loxymity is built for families who share both ways, not for watching someone in secret. A teenager aged 13 to 17 joins your family circle through your invite, and everyone in the circle can see who is in it. You get an alert when they reach school or home, they can send “Arrived safely” in one tap, and their SOS reaches the whole family with their exact location. For anyone under 18, our servers keep location history for only 48 hours, whatever the family’s plan, and the app shows them no upgrade offers.',
    plan: 'Free to start · SOS free on every plan',
    details: [
      {
        t: 'Joined, not installed in secret',
        d: 'Your teenager installs Loxymity on their own phone and joins with your invite. Nothing about it is hidden from them.',
      },
      {
        t: 'Arrivals instead of texts',
        d: 'An alert when they reach school, practice or home — and they can send “Arrived safely” themselves.',
      },
      {
        t: 'A help button that gets through',
        d: 'SOS alerts the whole family with their exact location and shows them who is on the way. With no signal, another Loxymity phone close by can carry it.',
      },
      {
        t: 'Trips with an arrival time',
        d: 'When they head home, a trip shows the family their live arrival time, and it ends on its own when they arrive.',
      },
      {
        t: 'Less kept, on purpose',
        d: 'For under-18s, our servers keep location history for 48 hours whatever plan the family has, and no drives are recorded.',
      },
      {
        t: 'No ads, no upgrade offers',
        d: 'Loxymity has no ads for anyone, and it never shows a teenager an offer to buy a plan.',
      },
    ],
    steps: [
      { t: 'Create your family circle', d: 'You sign up as an adult and create the circle.' },
      { t: 'Send your teenager an invite', d: 'Choose that you are inviting your child (13–17); they join from their own phone. To send it, you need to have confirmed you are an adult and verified your phone number in the app.' },
      { t: 'Save school and home', d: 'So arrivals come to you without anyone having to text.' },
      { t: 'Agree how you will use it', d: 'Location sharing works best as a family agreement — it is visible to everyone in the circle.' },
    ],
    elsewhere: [
      {
        t: 'Children under 13',
        d: 'Loxymity is for 13 and over. For younger children, the parental tools from Google (Family Link) and Apple (Family Sharing) are made for their age.',
      },
      {
        t: 'Screen time and content controls',
        d: 'Loxymity shares location, arrivals and SOS. It does not block apps, filter content or read messages — parental-control apps do that.',
      },
      {
        t: 'Teen driving reports',
        d: 'Loxymity records no drives for anyone under 18. A teen driver’s report needs an app or service built for it.',
      },
    ],
    limits: [
      'Loxymity is not a monitoring app: it shows the location people share, never their messages, apps or browsing.',
      'Because history is kept for 48 hours for under-18s, you cannot look back further than that, whatever the plan.',
      'It works while their phone is on and allowed to use location in the background.',
      'Rules for under-18s are changing in some countries, including India; features for teenagers may change to follow them.',
    ],
    faq: [
      {
        q: 'How old does my child need to be to use Loxymity?',
        text: '13 or older. Adults sign up on their own; teenagers aged 13 to 17 join through an invite from a parent in the app. Accounts for younger children are not available.',
      },
      {
        q: 'Why is my teenager’s location history kept for only 48 hours?',
        text: 'Because they are under 18, we keep less: our servers delete an under-18’s location history after 48 hours, whatever the family’s plan, and record no drives for them.',
      },
      {
        q: 'Can I read my teenager’s messages or see their apps?',
        text: 'No. Loxymity shares location, arrivals, battery and SOS inside the family circle. It is not a parental-control or monitoring app.',
      },
    ],
    features: ['place-alerts', 'sos', 'trip-sharing'],
    compare: ['life360', 'google-family-link'],
  },
  {
    slug: 'privacy-first',
    name: 'Privacy first',
    summary: 'Never sold, no ads — and the option to end-to-end encrypt your location.',
    metaTitle: 'A private family location app: never sold, no ads, end-to-end encrypted location — Loxymity',
    description:
      'A family location app that never sells your location and shows no ads. Turn on Private location and your location is end-to-end encrypted — not even Loxymity’s servers can see it. Pause, hide from one circle, export your data or delete your account at any time.',
    eyebrow: 'For families who care where their data goes',
    h1: 'A family locator that keeps your location yours',
    lead:
      'Loxymity is a family location app with no ads that never sells your location; families pay for plans, and that is the business. If you want more, turn on Private location: your phone seals each location before it leaves, only the phones of the people in your circles can open it, and not even Loxymity’s servers can see where you are. You decide who sees you, circle by circle, and you can pause, leave, download your data or delete your account at any time.',
    plan: 'Private location, pausing and hiding from one circle free · ghost mode and approximate location with Infinite',
    details: [
      {
        t: 'Never sold, no ads',
        d: 'Your location is never sold and never used for ads. The service providers we use are named in our Privacy Policy.',
      },
      {
        t: 'Private location',
        d: 'Your location is end-to-end encrypted, and your history is stored sealed too. During your own SOS your exact location is shared with your circle and with us, so help can find you.',
      },
      {
        t: 'Circle by circle',
        d: 'Pause sharing, or hide your location from one circle while staying visible to another — free on every plan.',
      },
      {
        t: 'Approximate location and ghost mode',
        d: 'With Infinite, show a circle only your approximate area — rounded by our servers before anyone receives it — or go into ghost mode.',
      },
      {
        t: 'Nothing sensitive named',
        d: 'Loxymity never says someone is at a hospital, a place of worship or a police station unless your circle saved that place itself.',
      },
      {
        t: 'Locked on your phone',
        d: 'What the app keeps on your phone is encrypted, App Lock adds Face ID or fingerprint, and Vault backups open only with your password.',
      },
    ],
    steps: [
      { t: 'Join only the circles you choose', d: 'Circles are invite-only, and you decide whether to share in each one.' },
      { t: 'Turn on Private location', d: 'In Settings → Private location. The app lists what stops or changes before you turn it on.' },
      { t: 'Keep it your way', d: 'Pause, hide from one circle, download your data or delete your account — whenever you like.' },
    ],
    elsewhere: [
      {
        t: 'You want no location history kept at all',
        d: 'Loxymity keeps a history so families can look back at a day. If you only ever need a live dot, a built-in phone feature may suit you better.',
      },
    ],
    limits: [
      'Private location is for adults. Some features that need us to see your location stop or change while it is on, such as backup place alerts from our servers, live-location share links and answers in WhatsApp.',
      'It needs “One phone at a time” on your account and a recovery password or Recovery Key. If you lose every phone and that key, your encrypted locations can’t be recovered — by anyone, including us.',
      'Loxymity still sees when your phone uploads, its battery level and that a place alert happened (not which place).',
      'People on an older version of Loxymity can’t see you while Private location is on, until they update.',
      'Without Private location, our servers can see your location — that is how backup alerts, history and SOS work. It is encrypted on the way and protected on our servers.',
    ],
    faq: [
      {
        q: 'Can Loxymity see my location?',
        text: 'Normally, yes: our servers handle it so that backup alerts, history and SOS work, and it is encrypted on the way and protected on our servers. With Private location on, no — your phone seals each location and only the phones in your circles can open it, except during your own SOS.',
      },
      {
        q: 'What stops working with Private location on?',
        text: 'Things that need us to see your location: backup arrive-and-leave alerts from our servers (alerts then come only from your phone), place names in alerts on lock screens, live-location share links, answers about you in WhatsApp, planned trips that start by themselves, drives rebuilt from your trail, and nearby phones carrying your everyday location over Bluetooth (an SOS still goes). The app lists each one before you turn it on.',
      },
      {
        q: 'Can I hide from one circle but not another?',
        text: 'Yes, free on every plan: turn off “Share my location with …” on that circle’s screen. That circle sees that your location is hidden; your other circles still see you.',
      },
    ],
    features: ['live-location-sharing', 'sos'],
    compare: ['life360', 'apple-find-my'],
  },
  {
    slug: 'friends-and-trips',
    name: 'Friends, couples and trips',
    summary: 'Share for an evening, a trip or a festival — then it ends on its own.',
    metaTitle: 'Location sharing with friends and couples, for a night out or a trip — Loxymity',
    description:
      'Share your location with friends or a partner for as long as you need: temporary circles that end on their own, share links for people without the app, trips with a live arrival time, flights on the map and Live Cards on the lock screen.',
    eyebrow: 'For friends, couples and travellers',
    h1: 'Share for the evening, the trip or the festival',
    lead:
      'Not every group needs to share forever. In Loxymity, a temporary circle for a night out, a wedding or a trip ends on its own — free for up to 24 hours, or up to 30 days with a plan. A share link shows your live location to someone without the app for up to 24 hours. Trips show your live arrival time, flights appear on the map, and on iPhone and newer Android phones the trip waits on the lock screen. For a couple, a circle of two works the same way.',
    plan: 'Temporary circles, share links and trips free · longer temporary circles with a plan',
    details: [
      {
        t: 'Temporary circles',
        d: 'Up to 15 people, ending on their own — free for up to 24 hours; with a plan, one can last up to 30 days.',
      },
      {
        t: 'Share links',
        d: 'Your live location for someone without the app, for up to 24 hours. You can stop a link at any time.',
      },
      {
        t: 'Trips with an arrival time',
        d: 'Start a trip and your circle sees your live arrival time. It ends on its own when you arrive.',
      },
      {
        t: 'On the lock screen',
        d: 'Trips, LIVE sharing and SOS show on the iPhone Lock Screen and Dynamic Island and as Live Updates on newer Android phones — and you can follow a friend’s trip there too.',
      },
      {
        t: 'Flights on the map',
        d: 'Follow a friend’s flight on the same map as everyone else.',
      },
      {
        t: 'LIVE for the busy moments',
        d: 'An owner or admin can ask everyone to share about every 30 seconds for 15 minutes — handy when a group is meeting up in a crowd. Members are told and can opt out.',
      },
    ],
    steps: [
      { t: 'Make a temporary circle', d: 'Name it, set when it ends, and invite people with a link.' },
      { t: 'Or send a share link', d: 'For one person without the app, for up to 24 hours.' },
      { t: 'Start a trip when you head out', d: 'Your circle sees your arrival time until you get there.' },
    ],
    elsewhere: [
      {
        t: 'A one-off share with one person',
        d: 'If you just need someone to see you for an hour and you both use the same messaging app, its live-location feature may be all you need.',
      },
    ],
    limits: [
      'A free temporary circle lasts up to 24 hours; a plan allows one of up to 30 days.',
      'Share links last at most 24 hours and show your live location to anyone who has the link.',
      'The Dynamic Island needs an iPhone that has one; on Android, Live Updates need Android 16, and older versions show an ordinary notification.',
    ],
    faq: [
      {
        q: 'Can I share my location with friends for just one evening?',
        text: 'Yes. Make a temporary circle that ends on its own — free for up to 24 hours — or send a share link that stops after at most 24 hours.',
      },
      {
        q: 'Does the other person need Loxymity to see my location?',
        text: 'Not for a share link: it opens in a browser. To join a circle and share their own location, they need the app.',
      },
      {
        q: 'Is Loxymity good for couples?',
        text: 'A circle can be just two people. Both share both ways, either can pause at any time, and arrival alerts and trips work the same as in a family circle.',
      },
    ],
    features: ['trip-sharing', 'live-location-sharing'],
    compare: ['whatsapp-live-location', 'apple-find-my'],
  },
];

export const USE_CASE_BY_SLUG: Record<string, UseCase> = Object.fromEntries(USE_CASES.map((u) => [u.slug, u]));
