import { JsonLd } from '../../_components/JsonLd';
import { SiteFooter } from '../../_components/SiteFooter';
import { SiteNav } from '../../_components/SiteNav';
import { breadcrumbTrail, faqPage, pageMeta } from '../../_lib/seo';

/**
 * loxymity.com/help/alexa/ — Loxymity on Alexa: set-up and answers (written 2026-12-24).
 *
 * PUBLISH ONLY WHEN THE SKILL IS LIVE (claims rules, app/page.tsx header: never advertise something
 * paused or unbuilt). The skill is in Amazon certification; publishing is held until it passes, the
 * app build with Settings → Alexa is in both stores and `alexa_skill_pilot_only` is off. Until then
 * this page lives on a branch. It is not under /alexa/, which is noindex + disallowed (public/_headers,
 * app/robots.ts) because the linking page lives there; loxymity.com/alexa redirects here.
 *
 * WHERE THE FACTS COME FROM (the app repo, checked 2026-12-24 — change them together):
 *   - what the Echo says: supabase/functions/_shared/alexaSpeech.ts (placeLine, sosLine, whereLine,
 *     ALERT_LEAD, MAX_LINES_PER_OPEN 3, "a saved place") and alexaVoice.ts (SAY, the intents);
 *   - the phrases: alexa/skill-package/interactionModels/custom/en-US.json (invocation "family locator");
 *   - limits: tier_limits alexaLines (0592: 50 / 500 / unlimited) and nlq (10 / 100 / 300 / 300);
 *     the limit line: 0591 ("That's all the Loxymity alerts for this month…");
 *   - quiet hours 22:00–07:00, dropped not delayed, never an SOS: 0591;
 *   - per-circle yes, the decline never shown, the 30-day keep: 0591 + 0594;
 *   - "Include me" on by default: 0596; no place alerts under approximate location: 0590;
 *   - the routine and app labels: src/i18n/locales/en/alexa.json (routine1–4, ringNow, addSpeaker…).
 *
 * WORDING RULES: people SAY "family locator"; in the Alexa app the skill is "Loxymity" and the device
 * "Loxymity alert". Never "track", "monitor" or "instant". Enabling the skill happens in the Alexa app
 * (Amazon rejects skills that send people to a website to enable them) — this page only explains it.
 */
export const metadata = pageMeta({
  title: 'Loxymity on Alexa — family alerts on your Echo | Loxymity Help',
  description:
    'Set up Loxymity on Alexa: your Echo says when family arrive home and answers “where is Papa?” — only for people who say yes. Set-up, privacy, limits and troubleshooting.',
  path: '/help/alexa/',
});

const UPDATED = '24 December 2026';

type Item = { id: string; q: string; text: string; more?: { href: string; label: string } };
type Group = { id: string; title: string; items: Item[] };

/** The set-up, shown as numbered steps (and repeated as one FAQ answer for search engines). */
const STEPS: { title: string; text: string }[] = [
  {
    title: 'Get your code',
    text: 'In the Loxymity app, go to Settings → Alexa and tap Connect Alexa. Or sign in at loxymity.com and open Dashboard → Alexa. The 8-digit code works once, for 10 minutes.',
  },
  {
    title: 'Enable the skill in the Alexa app',
    text: 'In the Alexa app, search Skills for “Loxymity”, tap Enable to use, and type your code when it asks you to sign in. Alexa then finds a new device called “Loxymity alert”.',
  },
  {
    title: 'Make one routine',
    text: 'In the Alexa app: More › Routines › + › When this happens › Smart Home › Loxymity alert › Detects motion. Then Add action › Skills › Loxymity, and under “Alexa will respond from” choose your Echo › Save. On an Alexa+ Echo you can try saying: “Alexa, when Loxymity alert detects motion, open family locator.”',
  },
  {
    title: 'Ring your Echo',
    text: 'Back in Loxymity, tap Ring my Echo now. Your Echo’s light ring glows, then it says a test alert — and that Echo is added.',
  },
  {
    title: 'Ask your family',
    text: 'Each person in your circles is asked on their own phone whether your Echo may talk about them. Nothing is said about anyone until they say yes.',
  },
];

const GROUPS: Group[] = [
  {
    id: 'about',
    title: 'What it does',
    items: [
      {
        id: 'what-is-it',
        q: 'What is Loxymity on Alexa?',
        text: 'Your Amazon Echo says family alerts out loud — “Loxymity alert. Papa arrived at Home.” — and answers questions such as “where is Papa?” with a nearby landmark or an area, and when the location was last seen. It only ever talks about people in your circles who have said yes, and if someone in your circles sends an SOS, your Echo says so.',
      },
      {
        id: 'what-you-need',
        q: 'What do I need?',
        text: 'An Echo or another Alexa device, the Alexa app, and a Loxymity account — you must be 18 or older. The skill speaks English, so your Echo’s language must be set to English (United States, United Kingdom, India, Canada or Australia).',
      },
      {
        id: 'cost',
        q: 'Does it cost anything?',
        text: 'No — it is included free, with a monthly allowance: 50 spoken alerts and 10 questions on the free plan, 500 alerts and 100 questions with Gold, and unlimited alerts and 300 questions with Platinum or Infinite. An SOS and the test alert are never counted. Allowances start again at the beginning of each month.',
        more: { href: '/pricing/', label: 'See plans' },
      },
      {
        id: 'not-emergency',
        q: 'Is it an emergency service?',
        text: 'No. Loxymity is not an emergency service and does not contact emergency responders. An SOS said by your Echo tells you to check the Loxymity app; in an emergency, always call your local emergency number.',
      },
    ],
  },
  {
    id: 'set-up',
    title: 'Setting it up',
    items: [
      {
        id: 'how-to-set-up',
        q: 'How do I set up Loxymity on Alexa?',
        text: STEPS.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join(' '),
      },
      {
        id: 'why-routine',
        q: 'Why do I have to make a routine?',
        text: 'Alexa lets a skill speak only when it is opened, and it does not let apps create routines. Your routine opens Loxymity on your Echo whenever the “Loxymity alert” device detects motion — which is how Loxymity rings your Echo when there is something to say. It is the one step Alexa leaves to you, and you only do it once.',
      },
      {
        id: 'several-echos',
        q: 'I have more than one Echo. What do I do?',
        text: 'Make one routine for each Echo that should say alerts, each with “Alexa will respond from” set to that Echo, then tap Ring my Echo now once. For an Echo that should answer questions but not say alerts, tap Add a speaker in Settings → Alexa and, within two minutes, say to that Echo: “Alexa, open family locator.”',
      },
      {
        id: 'two-skills',
        q: 'I see two skills called “Loxymity”.',
        text: 'If you enabled our earlier Loxymity skill, disable it in the Alexa app (More › Skills & Games › Your Skills), then check that your routine opens the Loxymity skill you just enabled.',
      },
    ],
  },
  {
    id: 'people',
    title: 'Who your Echo talks about',
    items: [
      {
        id: 'who',
        q: 'Who can my Echo talk about?',
        text: 'Place alerts and answers cover only people in your circles who said yes — and only for the circles they said yes in. Each person chooses on their own phone or at loxymity.com and can change their mind at any time; a change applies straight away. An SOS from anyone in your circles is always said, with their name only if they said yes. It never names anyone under 18. You can be included too: “Include me” is on unless you turn it off in Settings → Alexa.',
      },
      {
        id: 'asked',
        q: 'Someone asked if their Echo can talk about me. What does that mean?',
        text: 'Someone in one of your circles connected an Echo. You choose, for each circle, in the Loxymity app (Settings → Alexa, under “Echos in your circles”) or at loxymity.com, Dashboard → Alexa. If you allow it, their Echo can say when you arrive at or leave that circle’s places, and answer “where is …?” with a nearby landmark or an area — never a street. Anyone near it can hear. If you don’t allow it, they only see that they asked, and an SOS you send is still said on their Echo, but without your name.',
      },
      {
        id: 'stays-quiet',
        q: 'When does it say nothing about someone?',
        text: 'It gives no place alerts and no answers about someone in ghost mode, someone who has paused sharing or hidden their location from that circle, someone using Private location, or anyone under 18. For someone using approximate location it says no place alerts, and only a rough area when asked. An SOS is the one exception: it is always said, without a name unless that person said yes.',
      },
      {
        id: 'what-it-says',
        q: 'What exactly does the Echo say?',
        text: 'A place alert names the person and the circle’s place: “Loxymity alert. Papa arrived at Home.” Several at once start with “Loxymity alerts, 2 notifications.”, and it says at most three in a row. A place whose name points to health, police, a court, a cemetery or a shelter is said as “a saved place”. An SOS is “Urgent Loxymity alert: Papa sent an SOS. Check the Loxymity app now.” — it never says where. An answer always says when the location was last seen: “Papa was last seen at Home, 5 minutes ago.” or “Ma was last seen around Salt Lake, about 300 metres from City Centre, at 2:10 PM.” It says “at” a place only after about 10 minutes there, and never a street, a battery level or a speed.',
      },
      {
        id: 'voice-history',
        q: 'Who can hear it, and what does Amazon keep?',
        text: 'Anyone near the Echo can hear what it says. Amazon may keep what was said in the voice history of the Amazon account the Echo belongs to, under Amazon’s own settings and privacy notice.',
        more: { href: '/privacy/#alexa', label: 'Alexa in our Privacy Policy' },
      },
    ],
  },
  {
    id: 'using',
    title: 'Using it',
    items: [
      {
        id: 'phrases',
        q: 'What can I say?',
        text: '“Alexa, ask family locator where is Papa.” “Alexa, ask family locator where is everyone.” “Alexa, ask family locator what’s new.” Or just “Alexa, open family locator.” Use the name or family word you know them by, such as Papa or Mum; if two people share a name, Alexa asks which one you mean.',
      },
      {
        id: 'quiet-hours',
        q: 'Will it speak at night?',
        text: 'Not with place alerts: from 22:00 to 07:00 in your own time zone they are skipped, not saved for the morning. An SOS is always said. You can change the hours or turn quiet hours off in Settings → Alexa.',
      },
      {
        id: 'allowance-used',
        q: 'What happens when the month’s alerts run out?',
        text: 'Your Echo says once: “That’s all the Loxymity alerts for this month. They start again on the first.” Place alerts stop until then; an SOS is still said, and questions keep working while you have some left. Settings → Alexa shows how many you have used.',
      },
      {
        id: 'answers-off',
        q: 'Can I turn off the “where is” answers?',
        text: 'Yes. In Settings → Alexa, turn off Answer “where is…?” questions. Spoken alerts keep working.',
      },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    items: [
      {
        id: 'nothing-heard',
        q: 'My Echo didn’t say an alert.',
        text: 'Check that your routine uses Loxymity alert › Detects motion and opens the Loxymity skill, that “Alexa will respond from” names this Echo, and that its volume is up. Remember that quiet hours skip place alerts, that each person must have said yes for that circle, and that alerts pause when the month’s allowance is used. Then tap Ring my Echo now to test.',
      },
      {
        id: 'speaker-not-added',
        q: 'My Echo says “This speaker isn’t added yet”.',
        text: 'Tap Ring my Echo now in Settings → Alexa — the Echo your routine opens is added when it says the test. For an Echo without a routine, tap Add a speaker and, within two minutes, say to it: “Alexa, open family locator.”',
      },
      {
        id: 'moved',
        q: 'I moved country or changed Amazon account.',
        text: 'Amazon asks you to enable the skill again. Enable it, sign in with a new code from Settings → Alexa, then tap Ring my Echo now. The yes each person gave you is kept for 30 days after a connection ends.',
      },
      {
        id: 'misheard',
        q: 'Alexa doesn’t understand me.',
        text: 'Say “family locator” clearly — it is how Alexa finds Loxymity — and use the name or family word you know the person by in Loxymity.',
      },
    ],
  },
  {
    id: 'stopping',
    title: 'Stopping',
    items: [
      {
        id: 'disconnect',
        q: 'How do I disconnect my Echo?',
        text: 'In Settings → Alexa (or Dashboard → Alexa at loxymity.com), tap Disconnect Alexa. Your Echo stops saying alerts and answering questions, and the Loxymity alert device leaves the Alexa app. Disabling the skill in the Alexa app also ends the connection.',
      },
      {
        id: 'take-back-yes',
        q: 'How do I stop someone’s Echo talking about me?',
        text: 'Change your answer to Don’t allow in Settings → Alexa, under “Echos in your circles”, or at loxymity.com, Dashboard → Alexa. It applies straight away. Ghost mode, pausing sharing and Private location also keep every Echo quiet about you.',
      },
      {
        id: 'deleting-account',
        q: 'What happens to Alexa when I delete my account?',
        text: 'Your Echo connection ends, the Loxymity alert device leaves the Alexa app, and every yes or no you gave is deleted with your account.',
        more: { href: '/delete-account/', label: 'What is deleted and what we keep' },
      },
    ],
  },
];

const ALL_ITEMS = GROUPS.flatMap((g) => g.items);

export default function AlexaHelpPage() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <JsonLd
        nodes={[
          breadcrumbTrail([
            { name: 'Help centre', path: '/help/' },
            { name: 'Loxymity on Alexa', path: '/help/alexa/' },
          ]),
          faqPage(ALL_ITEMS),
        ]}
      />
      <SiteNav />

      <header className="relative overflow-hidden px-6 pb-10 pt-36">
        <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a3" /></div>
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="eyebrow"><a href="/help/" className="hover:underline">Help centre</a> · Alexa</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-dark-text md:text-6xl">Loxymity on Alexa</h1>
          <p className="mt-6 text-lg leading-relaxed text-dark-muted">
            Your Echo says when family get home, and answers “where is Papa?” — only for people who say yes.
            Just say <strong className="text-dark-text">“Alexa, open family locator.”</strong>
          </p>
          <p className="mt-3 text-xs text-dark-muted">Updated {UPDATED}</p>
        </div>
      </header>

      <nav aria-label="Alexa help topics" className="px-6 pb-12">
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
          <h2 id="steps-title" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Set it up in about five minutes</h2>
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
            Alexa are in our <a href="/terms/#alexa" className="text-primary-soft hover:underline">Terms</a> and{' '}
            <a href="/privacy/#alexa" className="text-primary-soft hover:underline">Privacy Policy</a>. Still stuck? Email{' '}
            <a href="mailto:support@loxymity.com" className="text-primary-soft hover:underline">support@loxymity.com</a>.
          </p>
          <p className="mt-3 text-xs">Amazon, Alexa, Echo and all related marks are trademarks of Amazon.com, Inc. or its affiliates.</p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
