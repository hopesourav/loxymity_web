import type { Metadata } from 'next';
import { JsonLd } from '../../_components/JsonLd';
import { SiteFooter } from '../../_components/SiteFooter';
import { SiteNav } from '../../_components/SiteNav';
import { breadcrumbTrail, faqPage, pageMeta } from '../../_lib/seo';
import { TELEGRAM_HELP_LIVE, TELEGRAM_VERIFY_LIVE } from '../../_lib/telegram';

/**
 * loxymity.com/help/telegram/ — Loxymity on Telegram: set-up and answers (written 2026-12-27).
 *
 * PUBLISH / LINK ONLY AT STEP S5 (app repo plan ~/.claude/plans/plan-to-add-telegram-hashed-brook.md rev 3,
 * section 4; claims rules, app/page.tsx header: never advertise something unbuilt or in pilot). Until then the
 * page may be deployed (pilot families can be sent the link) but it is noindex, in no sitemap, and nothing on the
 * site links to it — the Help centre's Telegram group links here only once TELEGRAM_HELP_LIVE (`_lib/telegram.ts`)
 * is true. At S5: set TELEGRAM_HELP_LIVE to true (that also drops the noindex below) and add this page to
 * app/sitemap.ts. Never under /o/ (noindex + disallowed: the "Open in Loxymity" fallback lives there).
 *
 * WHERE THE FACTS COME FROM (the plan, section 2 "what people see" and the owner decisions D1–D7; check them
 * against the built server and app before S5 — change them together):
 *   - linking: Settings → Telegram, terms tick, Connect, the bot's Link / Cancel, the push "Finish connecting
 *     Telegram", the app's "Is this your Telegram?" (Yes / No, that's not me), the 30-minute link, the QR for
 *     Telegram on another device;
 *   - consent per circle (D2), the person states (Allowed / Asked / Needs the latest Loxymity / In the app only /
 *     Not available), Remind ≤ once a week, a no never shown;
 *   - messages and sound (D5): place lines silent unless "Ring for place alerts", SOS and Care ring, quiet hours
 *     22:00–07:00 = everything except SOS without sound; the unnamed SOS (≥ 3 other adults, adult sender);
 *   - the allowance (D3): telegramLines 50 / 500 / unlimited on the ALERT's circle; SOS and Care never counted;
 *     questions on WhatsApp's monthly question allowance;
 *   - children never (D4); answers = a landmark or an area + how long ago, never a street, battery or movement;
 *   - verification: "Use Telegram instead", [Share my phone number], +888 numbers refused, the two failures.
 *
 * WORDING RULES: no pronouns about people ("Ma", never "she"); never "track", "monitor" or "instant"; never say
 * Telegram replaces the app; never name the bot's username here until the owner has created it (plan step S0).
 */
export const metadata: Metadata = {
  ...pageMeta({
    title: 'Loxymity on Telegram — family alerts in your Telegram | Loxymity Help',
    description:
      'Get arrival, SOS and “can’t reach” alerts from your circle in Telegram, and ask “where is Ma?” — only for people who say yes. Set-up, privacy, limits and troubleshooting.',
    path: '/help/telegram/',
  }),
  // Until step S5 (see the header): not indexed.
  ...(TELEGRAM_HELP_LIVE ? {} : { robots: { index: false, follow: false } }),
};

const UPDATED = '31 December 2026';

type Item = { id: string; q: string; text: string; more?: { href: string; label: string } };
type Group = { id: string; title: string; items: Item[] };

/** The set-up, shown as numbered steps (and repeated as one FAQ answer for search engines). */
const STEPS: { title: string; text: string }[] = [
  {
    title: 'Connect in the app',
    text: 'In the Loxymity app, go to Settings → Telegram, read what is sent, tick “I agree to the Telegram terms” and tap Connect Telegram. You must be 18 or older.',
  },
  {
    title: 'Tap Start, then Link',
    text: 'Telegram opens our bot. Tap Start. The bot asks whether to link this Telegram to your Loxymity account, showing the start of your name — tap Link. Telegram on another device? Tap “Telegram on another device” in the app and scan the code with it. The link works once, for 30 minutes.',
  },
  {
    title: 'Confirm it in the app',
    text: 'Go back to Loxymity — with the bot’s “Back to Loxymity” button or the notification “Finish connecting Telegram” — and confirm with your phone’s lock. Check the Telegram name and username shown are yours, then tap “Yes, that’s my Telegram”. The bot says it is connected and sends a test message.',
  },
  {
    title: 'Your family is asked',
    text: 'Each person in your circles is asked in their own Loxymity app whether your Telegram may hear about them, for each circle. Nothing names anyone until they say yes. An SOS always reaches you in the app.',
  },
];

const ALL_GROUPS: Group[] = [
  {
    id: 'about',
    title: 'What it does',
    items: [
      {
        id: 'what-is-it',
        q: 'What is Loxymity on Telegram?',
        text: 'Our Telegram bot sends you a copy of your family’s alerts — “📍 Ma arrived at Home · 6:42 PM” (silently), an SOS and “Haven’t heard from Danny’s phone since 2:19 PM” (with sound, and a button that opens Loxymity) — and answers questions such as “where is Ma?” with a nearby landmark or an area and how long ago. It only ever names people in your circles who have said yes.',
      },
      {
        id: 'extra-copy',
        q: 'Does it replace the alerts in the app?',
        text: 'No. It is an extra copy: your alerts in the Loxymity app don’t change when you connect Telegram. Keep Loxymity’s notifications on. Telegram can be slow, down or blocked where you are, so the app is the one to rely on — above all for an SOS.',
      },
      {
        id: 'what-you-need',
        q: 'What do I need?',
        text: 'A Telegram account, on this phone or another device, and a Loxymity account — you must be 18 or older. Messages from our bot are in English.',
      },
      {
        id: 'cost',
        q: 'Does it cost anything?',
        text: 'No — it is included, with a monthly allowance for place alerts: 50 on the free plan, 500 with Gold, and unlimited with Platinum or Infinite, counted on the plan of the circle each alert comes from. SOS and “Haven’t heard from” messages are never counted. Questions use the same monthly allowance as questions in WhatsApp.',
        more: { href: '/pricing/', label: 'See plans' },
      },
      {
        id: 'not-emergency',
        q: 'Is it an emergency service?',
        text: 'No. Loxymity is not an emergency service and does not contact emergency responders. An SOS in Telegram tells you to open the Loxymity app; in an emergency, always call your local emergency number.',
      },
    ],
  },
  {
    id: 'set-up',
    title: 'Setting it up',
    items: [
      {
        id: 'how-to-set-up',
        q: 'How do I set up Loxymity on Telegram?',
        text: STEPS.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join(' '),
      },
      {
        id: 'no-telegram',
        q: 'I don’t have Telegram on this phone.',
        text: 'Install Telegram, sign in, then tap “Open Telegram again” on the waiting screen. Or use Telegram on another device: tap “Telegram on another device” and scan the code with it. The link lasts 30 minutes; after that, tap Connect Telegram again.',
      },
      {
        id: 'not-me',
        q: 'The app shows a Telegram that isn’t mine.',
        text: 'Tap “No, that’s not me”. The link is cancelled and nothing is sent to that Telegram. Only open a Connect link on your own phone, and never open one someone else sends you.',
      },
      {
        id: 'never-codes',
        q: 'Will Loxymity ever ask for a code or password in Telegram?',
        text: 'Never. Our bot never asks for a sign-in code, a password or a payment. You connect Telegram from the Loxymity app and confirm it in the app. If anyone in Telegram asks you for a code, don’t reply and don’t share it, and tell us at support@loxymity.com.',
      },
    ],
  },
  {
    id: 'people',
    title: 'Who you hear about',
    items: [
      {
        id: 'who',
        q: 'Who will I get messages about?',
        text: 'Only people in your circles who said yes — and only for the circles they said yes in. Each person chooses in their own Loxymity app and can change their mind at any time; a change applies straight away. Settings → Telegram shows each person: Allowed, Asked (tap Remind — at most once a week), Needs the latest Loxymity (their app is too old to answer), In the app only (a child) or Not available (Private location). You aren’t told if someone said no.',
      },
      {
        id: 'asked',
        q: 'Someone asked if their Telegram can hear about me. What does that mean?',
        text: 'Someone in one of your circles connected Telegram. You choose, for each circle, in the Loxymity app (Settings → Telegram; in Simple mode, Settings → Who hears about me). If you allow it, their Telegram gets a message when you arrive at, leave or pass by that circle’s places; when your phone stops reporting and when it is back; your name if you press SOS; and answers to “where is…?” with a nearby landmark or an area — never a street. If you don’t allow it, they only see that they asked.',
      },
      {
        id: 'stays-quiet',
        q: 'When is nothing sent about someone?',
        text: 'While they use ghost mode or Private location, have paused sharing or hide their location from that circle — and never about anyone under 18, not even an SOS. For someone using approximate location, place alerts for the circle’s own places still come, and answers give only a rough area.',
      },
      {
        id: 'sos-without-name',
        q: 'Why did an SOS say “Someone in Family”?',
        text: 'The person who pressed SOS hasn’t said yes to your Telegram naming them. In a circle with at least three other adults, Telegram still tells you that someone there pressed SOS — without the name — so you open the app. In smaller circles nothing is sent to Telegram; the alert reaches you in the app as always.',
      },
    ],
  },
  {
    id: 'messages',
    title: 'The messages',
    items: [
      {
        id: 'what-it-says',
        q: 'What do the messages look like?',
        text: 'Short and plain, with the time where you are: “📍 Ma arrived at Home · 6:42 PM”, “📍 Ma passed by Gym”, “🆘 Ma pressed SOS in Family · 9:14 PM” with an “Open in Loxymity” button, “✅ Ma’s SOS has ended”, “🔔 Haven’t heard from Danny’s phone since 2:19 PM.” and “✅ Danny’s phone is back”. A phone message never says where the phone is, and an SOS never says where the person is.',
      },
      {
        id: 'sound',
        q: 'Which messages make a sound?',
        text: 'Place alerts arrive silently, unless you turn on “Ring for place alerts”. SOS and “Haven’t heard from” messages ring. During quiet hours (22:00 to 07:00 in your time zone, unless you change them in Settings → Telegram) everything except an SOS arrives without sound — nothing is held back.',
      },
      {
        id: 'questions',
        q: 'What can I ask?',
        text: '“Where is Ma?” or “Has Ma reached work?” — you get a nearby landmark or an area and how long ago, for example “Ma is near Quest Mall, Salt Lake · 5 minutes ago.” Never a street, a battery level or how they are moving. About someone who hasn’t said yes, the bot replies that they haven’t allowed it; about a child, that children’s locations aren’t sent to Telegram. You can turn answers off in Settings → Telegram.',
      },
      {
        id: 'allowance-used',
        q: 'What happens when the month’s place alerts run out?',
        text: 'The bot tells you once — “You’ve used this month’s 50 place alerts on Telegram. They’re back on 1 Feb. SOS and Care alerts still come here.” Place alerts stop in Telegram until then; they still come in the app. Settings → Telegram shows how many have been used.',
      },
    ],
  },
  {
    id: 'verify',
    title: 'Verifying your phone number',
    items: [
      {
        id: 'verify-with-telegram',
        q: 'Can I verify my phone number with Telegram?',
        text: 'Yes. On the phone number screen, tap “Use Telegram instead”. Telegram opens our bot; tap “Share my phone number”. The number on your Telegram account is verified and saved to your Loxymity account — we keep no Telegram record of it.',
      },
      {
        id: 'verify-failed',
        q: 'Verification with Telegram didn’t work.',
        text: 'If the number is already verified on another Loxymity account, the app says so. If Telegram didn’t share a number we can use — for example an anonymous +888 number — verify with WhatsApp instead.',
      },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    items: [
      {
        id: 'nothing-arrived',
        q: 'A message didn’t arrive in Telegram.',
        text: 'Open Settings → Telegram: it shows whether Telegram is still accepting messages, whether that person said yes for that circle, and whether the month’s place alerts are used up. If Telegram is blocked or down where you are, messages that can’t be delivered in time are not sent late — the app alerts still come. Then tap “Send a test message”.',
      },
      {
        id: 'blocked-bot',
        q: 'I blocked the bot by mistake.',
        text: 'Blocking the bot disconnects Telegram, and the app tells you. Unblock the bot in Telegram, then connect again from Settings → Telegram.',
      },
    ],
  },
  {
    id: 'stopping',
    title: 'Stopping',
    items: [
      {
        id: 'disconnect',
        q: 'How do I disconnect Telegram?',
        text: 'In Settings → Telegram, tap Disconnect — or send /stop to our bot, or block it. Messages stop straight away, and we delete what we sent you in the last 48 hours. Older messages stay in your chat until you delete them.',
      },
      {
        id: 'take-back-yes',
        q: 'How do I stop someone’s Telegram hearing about me?',
        text: 'Change your answer to Don’t allow in Settings → Telegram (in Simple mode, Settings → Who hears about me). It applies straight away, and we delete what we sent about you in the last 48 hours; older messages stay in that person’s chat until they delete them. Ghost mode, pausing sharing and Private location also stop every message about you.',
      },
      {
        id: 'deleting-account',
        q: 'What happens to Telegram when I delete my account?',
        text: 'Your Telegram connection ends at once and we delete what we sent you in the last 48 hours. If you restore your account within the 7 days, connect Telegram again. Every yes or no you gave is deleted with your account; only the record that you gave it is kept, as proof of consent.',
        more: { href: '/delete-account/', label: 'What is deleted and what we keep' },
      },
    ],
  },
];

/** The verification answers show only while Telegram verification is switched on (TELEGRAM_VERIFY_LIVE). */
const GROUPS = ALL_GROUPS.filter((g) => TELEGRAM_VERIFY_LIVE || g.id !== 'verify');
const ALL_ITEMS = GROUPS.flatMap((g) => g.items);

export default function TelegramHelpPage() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <JsonLd
        nodes={[
          breadcrumbTrail([
            { name: 'Help centre', path: '/help/' },
            { name: 'Loxymity on Telegram', path: '/help/telegram/' },
          ]),
          faqPage(ALL_ITEMS),
        ]}
      />
      <SiteNav />

      <header className="relative overflow-hidden px-6 pb-10 pt-36">
        <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a3" /></div>
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="eyebrow"><a href="/help/" className="hover:underline">Help centre</a> · Telegram</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-dark-text md:text-6xl">Loxymity on Telegram</h1>
          <p className="mt-6 text-lg leading-relaxed text-dark-muted">
            A copy of your family&rsquo;s alerts in Telegram, and answers to &ldquo;where is Ma?&rdquo; — only for people who
            say yes. Your alerts in the app don&rsquo;t change.
          </p>
          <p className="mt-3 text-xs text-dark-muted">Updated {UPDATED}</p>
        </div>
      </header>

      <nav aria-label="Telegram help topics" className="px-6 pb-12">
        <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2">
          {GROUPS.map((g) => (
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
        <section id="steps" className="scroll-mt-24 rounded-3xl border border-white/[0.07] bg-dark-surface/60 p-6 md:p-8" aria-labelledby="steps-title">
          <h2 id="steps-title" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Set it up in a few minutes</h2>
          <ol className="mt-6 space-y-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span
                  className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary-soft"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-snug text-dark-text">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-dark-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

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
                  {it.more && (
                    <a href={it.more.href} className="mt-3 inline-block text-sm font-semibold text-primary-soft hover:underline">
                      {it.more.label} →
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="rounded-3xl border border-white/[0.07] bg-dark-surface/60 p-6 text-sm leading-relaxed text-dark-muted">
          <p>
            Loxymity is not an emergency service and does not contact emergency responders. The rules for Loxymity on
            Telegram are in our <a href="/terms/#telegram" className="text-primary-soft hover:underline">Terms</a> and{' '}
            <a href="/privacy/#telegram" className="text-primary-soft hover:underline">Privacy Policy</a>. Still stuck? Email{' '}
            <a href="mailto:support@loxymity.com" className="text-primary-soft hover:underline">support@loxymity.com</a>.
          </p>
          <p className="mt-3 text-xs">Telegram is a trademark of Telegram FZ-LLC. Loxymity is not affiliated with, sponsored or endorsed by Telegram.</p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
