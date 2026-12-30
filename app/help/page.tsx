import { JsonLd } from '../_components/JsonLd';
import { SiteFooter } from '../_components/SiteFooter';
import { SiteNav } from '../_components/SiteNav';
import { EVENT_CIRCLE_MEMBERS, FREE_CIRCLES } from '../_lib/pricing';
import { breadcrumb, faqPage, pageMeta } from '../_lib/seo';
import { HELP_PLAYLIST_URL, HELP_VIDEO_GROUPS, HELP_WALKTHROUGH, type HelpVideoKey, helpVideo, helpVideoUrl, videoLength } from '../_lib/helpVideos';
import { TELEGRAM_HELP_LIVE } from '../_lib/telegram';

/**
 * loxymity.com/help/ — the Help centre (SEO/AEO pass, 2026-11-23).
 *
 * One answer per question, every answer visible in the HTML (no accordions), each with its own
 * anchor (`/help/#crash-check`), so a search engine or an AI assistant can quote — and link to — the
 * exact answer. Marked up as one FAQPage. It answers every question in the home page FAQ (which is
 * therefore not marked up itself), and none of the /pricing/ page's questions.
 *
 * WHERE THE ANSWERS COME FROM: the home page FAQ and feature copy (owner-reviewed), `_lib/pricing.ts`
 * (plan figures), /delete-account/, and the app's own behaviour checked in the app repo
 * (2026-11-23). NOT from the app's `supabase/functions/_shared/loxyKnowledge.ts`: several of its
 * answers are out of date (Alexa, a "daily" WhatsApp limit, every invite needing approval, a battery
 * percentage nobody measured). Claims rules: the home page's (app/page.tsx header).
 *
 * Keep the facts in step with the home page: crash check sends a "Possible crash" alert, not an SOS
 * (tracker.ts handlePossibleCrash); only a circle's owner can remove someone (remove_member, 0005).
 *
 * VIDEOS (2026-12-26): the "Loxymity Help" how-to videos from `_lib/helpVideos.ts` — a "Video guides"
 * section (#videos, one anchor per video) and a "Watch the video" link under the answers they show.
 *
 * TELEGRAM (written 2026-12-27, app repo plan-to-add-telegram-hashed-brook.md rev 3, section 9): the group
 * `telegram` and the Telegram sentence in "Who can see where I am?" render only while TELEGRAM_HELP_LIVE
 * (`_lib/telegram.ts`) is true — step S5, when Telegram is open to everyone. Facts from the plan (section 2:
 * what people see; D3 allowance; D4 adults only; D5 sound), checked against the server half when it is built.
 */
export const metadata = pageMeta({
  title: 'Loxymity Help centre — answers about circles, places, SOS and privacy',
  description:
    'How Loxymity works: circles and invites, live location and battery, place alerts, SOS and crash check, driving reports, WhatsApp, privacy and deleting your account.',
  path: '/help/',
});

const UPDATED = '30 December 2026';

/** `video`: the how-to video that shows it (app/_lib/helpVideos.ts), linked under the answer. */
type Item = { id: string; q: string; text: string; more?: { href: string; label: string }; video?: HelpVideoKey };
type Group = { id: string; title: string; items: Item[] };

/** Added to "Who can see where I am?" once Telegram is open to everyone (TELEGRAM_HELP_LIVE). */
const TELEGRAM_WHO_CAN_SEE = TELEGRAM_HELP_LIVE
  ? ' If someone in your circle connects Telegram and you say yes for that circle, their Telegram gets your arrivals at that circle’s places and answers about where you are (a nearby landmark or an area).'
  : '';

/** The Telegram answers (plan section 9). Shown only while TELEGRAM_HELP_LIVE — see the header. */
const TELEGRAM_GROUP: Group = {
  id: 'telegram',
  title: 'Telegram',
  items: [
    {
      id: 'telegram-alerts',
      q: 'Can I get Loxymity alerts in Telegram?',
      text: 'Yes, as an extra copy, if you are 18 or older. Connect Telegram in the app (Settings → Telegram) and our bot sends you arrivals at your circle’s places (silently), SOS and “Haven’t heard from” alerts (with sound, and a button that opens Loxymity), and answers “where is Ma?” with a nearby landmark or an area and how long ago. Each person decides, for each circle, whether your Telegram hears about them.',
      more: { href: '/help/telegram/', label: 'Loxymity on Telegram' },
    },
    {
      id: 'telegram-both',
      q: 'Why do I get alerts in both the app and Telegram?',
      text: 'Telegram is an extra copy, not a replacement: your alerts in the Loxymity app don’t change when you connect it. Keep Loxymity’s notifications on. Telegram can be slow, down or blocked where you are, so the app is the one to rely on — above all for an SOS.',
    },
    {
      id: 'telegram-not-listed',
      q: 'Why don’t I get Telegram messages about someone?',
      text: 'Each person decides, for each circle, whether your Telegram hears about them, and you aren’t told if they said no. Settings → Telegram shows each person: Allowed, Asked (tap Remind — at most once a week), Needs the latest Loxymity (their app is too old to answer), In the app only (a child) or Not available (Private location). Nothing is sent about someone while they use ghost mode or Private location, have paused sharing or hide their location from that circle.',
    },
    {
      id: 'telegram-children',
      q: 'Are children’s alerts sent to Telegram?',
      text: 'No. Children’s alerts stay in the Loxymity app: nothing about anyone under 18 is sent to Telegram — not their arrivals, not where they are, not even an SOS. Children can’t connect Telegram either.',
    },
    {
      id: 'telegram-vs-whatsapp',
      q: 'Why does WhatsApp answer differently from Telegram?',
      text: 'They follow different rules. In WhatsApp you can ask about anyone in your permanent circles who shares their location with you — unless they are in ghost mode, have paused sharing, or one of you blocked the other — and the answer can include their battery and activity. In Telegram you get answers only about people who said yes for that circle, and only a nearby landmark or an area and how long ago — never a street, a battery level or how they are moving.',
    },
    {
      id: 'telegram-blocked',
      q: 'What if Telegram is down or blocked where I am?',
      text: 'Then Telegram messages don’t arrive, but your Loxymity app alerts still do. Settings → Telegram shows when Telegram stopped accepting messages, for example “Telegram hasn’t accepted messages since 9:10 PM — your alerts still come to this app”. Messages that can’t be delivered in time are not sent late.',
    },
    {
      id: 'telegram-what-it-sees',
      q: 'What does Telegram see?',
      text: 'The messages our bot sends you and what you send our bot. Telegram keeps them in your chat until you delete them, on every device signed in to your Telegram, and they are not end-to-end encrypted. Our messages are marked so they can’t be forwarded or saved, but anyone who can see your screen can still read or photograph them. Telegram never gets a street address, a pin on a map or anything about a child from us. It is a separate company, with its own privacy policy.',
      more: { href: '/privacy/#telegram', label: 'Telegram in our Privacy Policy' },
    },
    {
      id: 'telegram-stop',
      q: 'How do I stop Telegram messages?',
      text: 'If you connected Telegram: Settings → Telegram → Disconnect, or send /stop to our bot, or block the bot. If someone else’s Telegram hears about you: in Settings → Telegram choose Don’t allow for that circle (in Simple mode, Settings → Who hears about me). Either way it applies straight away, and we delete what we sent in the last 48 hours; older messages stay in that chat until its owner deletes them.',
    },
    {
      id: 'telegram-limit',
      q: 'Is there a limit on Telegram messages?',
      text: 'Place alerts are counted: 50 a month on the free plan, 500 with Gold, and unlimited with Platinum or Infinite — on the plan of the circle each alert comes from (a circle in its free Platinum week counts as Platinum for those 7 days). SOS and “Haven’t heard from” messages are never counted. When a month’s place alerts run out, the bot tells you once, and they start again on the 1st. Questions use the same monthly allowance as questions in WhatsApp.',
    },
    {
      id: 'telegram-codes',
      q: 'Will Loxymity ever ask for a code or password in Telegram?',
      text: 'Never. Our bot never asks for a sign-in code, a password or a payment. You connect Telegram from the Loxymity app and confirm it in the app. If anyone in Telegram asks you for a code, don’t reply and don’t share it, and tell us at support@loxymity.com.',
    },
  ],
};

const GROUPS: Group[] = [
  {
    id: 'getting-started',
    title: 'Getting started',
    items: [
      {
        id: 'what-is-loxymity',
        q: 'What is Loxymity?',
        text: 'Loxymity is a private, real-time location-sharing app for families and close friends, on iPhone and Android. The people you invite into a circle see each other on a live map, get an alert when someone arrives at or leaves a saved place such as home or school, and can send an SOS that reaches the whole circle. It is free to start, your location is never sold, and there are no ads. Loxymity is made by AMSEK RESEARCH LABS LLP in India.',
        more: { href: '/about/', label: 'About Loxymity' },
      },
      {
        id: 'get-started',
        video: 'setUp',
        q: 'How do I get started?',
        text: 'Download Loxymity from the App Store or Google Play, sign in with Apple, Google or your email, then create a circle and invite your people. You must be 18 or older to sign up; teenagers aged 13 to 17 join through a parent’s invite.',
      },
      {
        id: 'phones',
        q: 'Which phones does Loxymity work on?',
        text: 'iPhone with iOS 17 or later, and Android phones with Android 7.0 or later. Everyone in a circle can use either, and an account is used on one phone at a time. The app is in English; Simple mode, the big-button screens for older family members, is also in Hindi and Bengali.',
      },
      {
        id: 'is-it-free',
        video: 'plans',
        q: 'Is Loxymity free?',
        text: `Yes, to start. The free plan includes ${FREE_CIRCLES} circles of up to 5 people, 2 places with alerts, 2 days of history, SOS, crash check, chat and share links. Paid plans — Gold, Platinum and Infinite — add bigger circles, longer history, more places, calls and driving reports, and one person can pay for the whole circle.`,
        more: { href: '/pricing/', label: 'See pricing' },
      },
    ],
  },
  {
    id: 'circles',
    title: 'Circles and invites',
    items: [
      {
        id: 'what-is-a-circle',
        video: 'createCircle',
        q: 'What is a circle?',
        text: 'A private, invite-only group — your family, or a few close friends. You see the people in the circles you join, and they see you while you share your location. You can be in more than one circle, for example one for family and one for friends.',
      },
      {
        id: 'invite',
        video: 'addSomeone',
        q: 'How do I invite someone to my circle?',
        text: 'Send each person a single-use invite link or QR code from the app. Invites sent by the circle’s owner or an admin join straight away; invites sent by an ordinary member wait for an owner’s or admin’s approval. Each person decides for themselves whether to share their location.',
      },
      {
        // Same figures as COMPARE_ROWS in _lib/pricing.ts (5 at a time while temp_circle_rules_enabled
        // is off) — change both together.
        id: 'temporary-circle',
        q: 'What is a temporary circle?',
        text: `A circle for an event, a trip or a day out, for up to ${EVENT_CIRCLE_MEMBERS} people, that ends by itself. On the free plan you can run one at a time, for up to 24 hours. With a plan you can run five at a time, and one of them can last up to 30 days.`,
      },
      {
        id: 'leave-or-remove',
        video: 'owners',
        q: 'How do I leave a circle or remove someone?',
        text: 'Open the circle in the app. Anyone can leave a circle, and a circle’s owner can remove a member. The last owner of a circle names a new owner before leaving. Once someone has left or been removed, they no longer see the circle and the circle no longer sees them.',
      },
    ],
  },
  {
    id: 'location',
    title: 'Location, history and battery',
    items: [
      {
        id: 'always-shared',
        video: 'privacy',
        q: 'Is my location always being shared?',
        text: 'Only while you choose to share. Turn off “Share my location” in Settings and your phone stops sending new positions — your circle then sees only the last location you shared, and when. Turn it back on whenever you like. You can leave a circle at any time, and on Infinite go into ghost mode.',
      },
      {
        id: 'who-can-see',
        q: 'Who can see where I am?',
        text: `The people in the circles you join. Circles are invite-only: each invite is a single-use code, and invites sent by ordinary members wait for an owner’s or admin’s approval. A share link you create shows your live location to anyone who has it until it expires (at most 24 hours). If someone in your circle links WhatsApp, they — and anyone who can use that WhatsApp account — can ask where you are, unless you are in ghost mode, have paused sharing or have blocked them. If someone in your circle connects an Amazon Echo and you say yes, their Echo can say when you arrive at or leave that circle’s places and where you are, and anyone near it can hear.${TELEGRAM_WHO_CAN_SEE} Nobody else can.`,
      },
      {
        id: 'battery',
        q: 'Will Loxymity drain my battery?',
        text: 'It is designed not to. There is no fixed polling interval: your phone reports roughly once a minute while you move and about every ten minutes when you are still, and slows down further on low battery unless you are charging or driving. Live mode, an active trip or an SOS report faster for a short time, because that is when it matters.',
        more: { href: '/features/live-location-sharing/', label: 'How live location sharing works' },
      },
      {
        id: 'old-location',
        video: 'notUpdating',
        q: 'Why does someone’s location look old?',
        text: 'Their phone has not reported in. That happens when it is switched off, has no signal, is in battery saver, or its maker limits apps running in the background — or when they have paused sharing. The map shows when each position was last updated, so check that time before relying on a pin. If a phone stays quiet, Care alerts tell the people in its owner’s main circle.',
      },
      {
        id: 'accuracy',
        q: 'How accurate are locations, alerts and driving scores?',
        text: 'They are good estimates, not guarantees. A phone’s location can be off by tens or hundreds of metres, late, or missing — when the phone is off, has no signal, is in battery saver, or its maker limits background apps. A “left” alert waits for a second reading outside the place, so it can arrive a little late. Driving scores, speeds and road smoothness are for your own information and must not be used for insurance, work or legal decisions.',
      },
      {
        id: 'permissions',
        video: 'notUpdating',
        q: 'Which permissions does Loxymity need?',
        text: 'Location set to “Allow all the time” on Android or “Always” on iPhone, so your circle still sees you when the app is closed, and notifications, for place alerts and SOS. Bluetooth is optional: it powers the no-signal relay, which passes locations between nearby Loxymity phones. On Android, turning off battery optimisation for Loxymity helps it keep reporting.',
      },
      {
        id: 'history',
        video: 'history',
        q: 'How far back can I see where someone has been?',
        text: 'Two days on the free plan, 30 days with Gold, 90 with Platinum and 180 with Infinite — for everyone in a covered circle. The day timeline replays someone’s day on the map, with their stops and journeys.',
      },
      {
        id: 'lost-phone',
        video: 'newPhone',
        q: 'What happens to my history if I lose my phone?',
        text: 'Whatever is within your plan’s window is on our servers and syncs to your new phone. Older history lives only on your old phone — unless you use Vault, a backup encrypted with a password only you know, which comes with a plan for the person who pays. We cannot read it, and we cannot recover it if you forget the password.',
      },
    ],
  },
  {
    id: 'places',
    title: 'Places and alerts',
    items: [
      {
        id: 'what-is-a-place',
        video: 'places',
        q: 'What is a place?',
        text: 'A saved area on the map, such as Home, School or Work. Loxymity tells your circle when someone arrives at or leaves it, so nobody has to text “reached?”. The free plan includes 2 places; Gold 10, Platinum 50 and Infinite 100. Places come with the plan of the person who pays.',
        more: { href: '/features/place-alerts/', label: 'How place alerts work' },
      },
      {
        id: 'school-or-work',
        q: 'Can Loxymity tell me when someone gets to school or work?',
        text: 'Yes. Save the school or office as a place, and the circle gets an alert when they arrive and when they leave. You can also add it to the family schedule, which records whether each day they arrived on time or late.',
      },
      {
        id: 'late-left-alert',
        q: 'Why did a “left” alert arrive late?',
        text: 'So that standing near the edge of a place does not set off alerts over and over, Loxymity waits for a second reading outside the place before it says someone left. A phone that is asleep or has weak GPS can also delay an alert until it reports in again.',
      },
      {
        id: 'passed-by',
        q: 'What does “passed by” mean?',
        text: 'If someone leaves a place within five minutes of arriving, the alert says they passed by instead of saying they left.',
      },
      {
        id: 'who-gets-alerts',
        q: 'Who gets place alerts?',
        text: 'People in the circle who can see that person. Nobody is alerted about someone in ghost mode or someone who has paused sharing in that circle, and anyone can turn place alerts off in the app’s notification settings.',
      },
    ],
  },
  {
    id: 'safety',
    title: 'Safety',
    items: [
      {
        id: 'sos',
        video: 'sos',
        q: 'What happens when someone sends an SOS?',
        text: 'Everyone in the circle gets an urgent alert, even if the app is closed, and sees the sender’s location on the map — exact while the SOS is open. On iPhone it is a time-sensitive alert that breaks through Focus, but the ring/silent switch can still silence it; on some newer Android phones Silent mode can mute it too. Members tap “On my way”, call, or open the map, and the sender sees who has seen it. If nobody responds within three minutes, the circle is alerted again. Loxymity is not an emergency service — always call your local emergency number too.',
        more: { href: '/features/sos/', label: 'SOS and crash check' },
      },
      {
        id: 'crash-check',
        video: 'safetyAlerts',
        q: 'What is the crash check?',
        text: 'If your phone senses a crash while you are moving, Loxymity asks “Are you OK?” with a 30-second countdown. Tap “I’m OK” and nothing is sent; if you don’t answer, your circle gets an urgent “Possible crash” alert so they can check on you. If notifications are off for Loxymity it cannot ask, so it sends straight away. It is on by default and you can turn it off in Settings. It relies on your phone’s motion sensors, so it can miss a crash or react to a hard knock. On Android it works only while Loxymity is open on the screen.',
        more: { href: '/features/sos/', label: 'SOS and crash check' },
      },
      {
        id: 'no-signal',
        q: 'How does it work when my phone has no signal?',
        text: 'Other Loxymity phones nearby can carry your location — or your SOS — over Bluetooth until one of them gets online. The phone carrying it cannot read it; our server opens it and delivers it only to your circles. It needs another Loxymity phone close by, works best between Android phones, and while backgrounded an iPhone can only be found by other iPhones. You can turn it off in Settings.',
        more: { href: '/features/offline-location-sharing/', label: 'How the no-signal relay works' },
      },
      {
        id: 'emergency-service',
        q: 'Is Loxymity an emergency service?',
        text: 'No. Loxymity alerts the people in your circle; it does not contact the police, the fire service or an ambulance. In an emergency, always call your local emergency number.',
      },
      {
        id: 'low-battery',
        video: 'safetyAlerts',
        q: 'Will I know if someone’s battery is running out?',
        text: 'Yes. When someone’s battery runs low, their circle gets an alert — with a recent version of Loxymity, a quiet Care alert to the people in their main circle — so you know their location may stop updating soon. Care alerts also tell them if the phone stops updating or seems to have switched off.',
      },
    ],
  },
  {
    id: 'driving',
    title: 'Driving',
    items: [
      {
        id: 'driving-reports',
        q: 'How do driving reports work?',
        text: 'With Platinum or Infinite, for everyone in a covered circle, Loxymity notices drives by itself and keeps a report of each one: the route, distance, top speed and time stuck in traffic kept apart from time moving, plus a road-smoothness reading. Speeds, scores and smoothness are estimates for your own information and must not be used for insurance, work or legal decisions.',
        more: { href: '/features/driving-reports/', label: 'How driving reports work' },
      },
      {
        id: 'drive-sharing',
        q: 'Can I stop my circle seeing my drives?',
        text: 'Yes. In Settings → Driving, turn off sharing drives with your circle. Turning off drive tracking stops drives being recorded at all.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy and your data',
    items: [
      {
        id: 'never-sold',
        q: 'Is my location sold?',
        text: 'No. Your location is never sold and never used for ads, and there are no ads in Loxymity. We use service providers only to run the service; they are listed in our Privacy Policy.',
        more: { href: '/privacy/', label: 'Read the Privacy Policy' },
      },
      {
        id: 'encryption',
        q: 'Is Loxymity end-to-end encrypted?',
        text: 'Your location can be. Turn on Private location (Settings → Private location, for adults) and your phone seals each location before it is sent: only the phones of the people in your circles can open it, and your history is stored sealed too — not even Loxymity’s servers can see where you are. During your own SOS your exact location is shared with your circle and with Loxymity, so help can find you. Some features need Loxymity to see your location, so with Private location on they stop or change — for example backup place alerts from our servers, live-location share links and answers in WhatsApp — and the app lists each one before you turn it on. People on an older version of Loxymity can’t see you until they update. Everything else is encrypted on the way and protected on our servers; what the app keeps on your phone is encrypted, App Lock adds Face ID or fingerprint, and Vault backups open only with your password.',
      },
      {
        id: 'calls-and-messages',
        q: 'Are calls and messages private?',
        text: 'In-app calls are not recorded, and calls, messages and locations are encrypted on the way and protected on our servers. You can block anyone, and report any message to us; we keep a copy of a reported message so it can be looked into.',
      },
      {
        id: 'block',
        q: 'What does blocking someone do?',
        text: 'Blocking stops private messages and calls between you, both ways, and hides their messages in circle chat on your phone. It does not change who sees your location in a circle you both belong to — to stop that, pause sharing or leave the circle.',
      },
      {
        id: 'whatsapp',
        q: 'Can I ask where someone is from WhatsApp?',
        text: 'Yes. Link WhatsApp in the app (Settings → Integrations), then send a question such as “Where is Mum?” and get the answer from your circle’s live map. It never answers about someone in ghost mode, someone who has paused sharing, or someone either of you has blocked.',
        more: { href: '/features/whatsapp-location/', label: 'Asking in WhatsApp' },
      },
      {
        id: 'alexa',
        q: 'Can I hear family alerts on an Amazon Echo?',
        text: 'Yes. Connect Alexa in the app (Settings → Alexa) and your Echo says when people arrive at or leave your circle’s places — “Loxymity alert. Papa arrived at Home.” — and answers “where is Papa?” with a nearby landmark or an area and when the location was last seen, never a street. It only talks about people who said yes, for each circle; an SOS from anyone in the circle is always said. Just say “Alexa, open family locator.”',
        more: { href: '/help/alexa/', label: 'Loxymity on Alexa' },
      },
      {
        id: 'employees',
        q: 'Can I use Loxymity to track employees or a team?',
        text: 'Loxymity is made for families and close friends who choose to share — it is not a tool for monitoring employees. Using it to monitor employees, drivers, students or anyone else for an organisation makes you responsible for complying with privacy and employment law, as our Terms explain. Never track anyone without their knowledge and agreement. For organisations we offer safety services that people control, under a written agreement.',
        more: { href: '/business/', label: 'Loxymity for organisations' },
      },
      {
        id: 'delete-account',
        video: 'plans',
        q: 'How do I delete my account?',
        text: 'In the app, go to You → Delete account. You are signed out and removed from your circles straight away. Adults then have 7 days to sign in and restore the account before it is deleted for good; accounts of anyone under 18 are deleted at once.',
        more: { href: '/delete-account/', label: 'What is deleted and what we keep' },
      },
    ],
  },
  ...(TELEGRAM_HELP_LIVE ? [TELEGRAM_GROUP] : []),
];

const ALL_ITEMS = GROUPS.flatMap((g) => g.items);

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <JsonLd nodes={[breadcrumb('Help centre', '/help/'), faqPage(ALL_ITEMS)]} />
      <SiteNav />

      <header className="relative overflow-hidden px-6 pb-10 pt-36">
        <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a3" /></div>
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="eyebrow">How can we help?</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-dark-text md:text-6xl">Loxymity Help centre</h1>
          <p className="mt-6 text-lg leading-relaxed text-dark-muted">
            Straight answers about how Loxymity works — circles, places, SOS, driving and privacy — and{' '}
            <a href="#videos" className="text-primary-soft hover:underline">short videos</a> that show each step. Can&apos;t find yours?
            Write to <a href="mailto:support@loxymity.com" className="text-primary-soft hover:underline">support@loxymity.com</a>.
          </p>
          <p className="mt-3 text-xs text-dark-muted">Updated {UPDATED}</p>
        </div>
      </header>

      <nav aria-label="Help topics" className="px-6 pb-12">
        <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2">
          {[...GROUPS.map((g) => ({ id: g.id, title: g.title })), { id: 'videos', title: 'Video guides' }].map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="block rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-1.5 text-sm text-dark-muted transition-colors hover:border-white/20 hover:text-dark-text"
              >
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-3xl space-y-16 px-6 pb-24">
        {GROUPS.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-24" aria-labelledby={`${g.id}-title`}>
            <h2 id={`${g.id}-title`} className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">{g.title}</h2>
            <div className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {g.items.map((it) => (
                <article key={it.id} id={it.id} className="scroll-mt-24 py-6">
                  <h3 className="text-base font-semibold leading-snug text-dark-text">
                    <a href={`#${it.id}`} className="hover:underline">{it.q}</a>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-dark-muted">{it.text}</p>
                  {(it.more || it.video) && (
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                      {it.more && (
                        <a href={it.more.href} className="inline-block text-sm font-semibold text-primary-soft hover:underline">
                          {it.more.label} →
                        </a>
                      )}
                      {it.video && (
                        <a
                          href={helpVideoUrl(helpVideo(it.video).id)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-sm font-semibold text-primary-soft hover:underline"
                        >
                          ▶ Watch the video ({videoLength(helpVideo(it.video).seconds)})
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}

        {/* The how-to videos (public on YouTube since 2026-12-26). Links, not embeds: no YouTube player or
            cookie on this page. Not marked up as VideoObject: a video must play on the page for that. */}
        <section id="videos" className="scroll-mt-24" aria-labelledby="videos-title">
          <h2 id="videos-title" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Video guides</h2>
          <p className="mt-3 text-sm leading-relaxed text-dark-muted">
            Short videos that show each step in the app, one task each. They open on YouTube and were recorded on an
            Android phone: on an iPhone some screens look different, and the permission steps differ.{' '}
            <a href={HELP_PLAYLIST_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-soft hover:underline">
              Watch them all in order →
            </a>
          </p>
          <a
            id="video-walkthrough"
            href={helpVideoUrl(HELP_WALKTHROUGH.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex scroll-mt-24 items-baseline justify-between gap-4 rounded-2xl border border-white/[0.07] bg-dark-surface/60 px-5 py-4 text-sm text-dark-muted transition-colors hover:text-dark-text"
          >
            <span>
              <span aria-hidden="true" className="text-primary-soft">▶ </span>
              <span className="font-semibold text-dark-text">{HELP_WALKTHROUGH.title}</span>
              <span className="block pt-1 text-xs">Everything below in one video, with a chapter for each part.</span>
            </span>
            <span className="shrink-0 tabular-nums text-xs">{videoLength(HELP_WALKTHROUGH.seconds)}</span>
          </a>
          <div className="mt-6 space-y-8">
            {HELP_VIDEO_GROUPS.map((g) => (
              <div key={g.title}>
                <h3 className="text-base font-semibold text-dark-text">{g.title}</h3>
                <ul className="mt-3 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                  {g.videos.map((v) => (
                    <li key={v.key} id={`video-${v.key}`} className="scroll-mt-24">
                      <a
                        href={helpVideoUrl(v.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-baseline justify-between gap-4 py-3 text-sm text-dark-muted transition-colors hover:text-dark-text"
                      >
                        <span><span aria-hidden="true" className="text-primary-soft">▶ </span>{v.title}</span>
                        <span className="shrink-0 tabular-nums text-xs">{videoLength(v.seconds)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/[0.07] bg-dark-surface/60 p-6 text-sm leading-relaxed text-dark-muted">
          <p>
            Questions about plans and prices are on the <a href="/pricing/" className="text-primary-soft hover:underline">pricing page</a>.
            Still stuck? Email <a href="mailto:support@loxymity.com" className="text-primary-soft hover:underline">support@loxymity.com</a> —
            and for a complaint about personal data, our <a href="/privacy/#contact" className="text-primary-soft hover:underline">Grievance Officer</a>.
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
