import { JsonLd } from '../_components/JsonLd';
import { SiteFooter } from '../_components/SiteFooter';
import { SiteNav } from '../_components/SiteNav';
import { StoreButtons } from '../_components/StoreButtons';
import { PLAN_CARDS, PLAN_TIERS, TRIAL, formatPrice, planPrice, type Currency, type PlanId } from '../_lib/pricing';
import { APP_ID, SITE_URL, WEBSITE_ID, breadcrumb, faqPage, pageMeta } from '../_lib/seo';
import { COMPARE_DISCLAIMER, FREE_ROWS, PAID_PLANS, SWITCH_CHECKED, SWITCH_CHECKED_ISO, SWITCH_FAQ, SWITCH_STAY } from '../compare/_data';

/**
 * /switch/ — for people who already use, and often pay for, another family locator (2026-12-30).
 *
 * The question it answers is the one people put to an assistant: "I pay for Life360 Gold — is there
 * something better?", "should I switch from iSharing?", "a Life360 alternative without ads". So the
 * page says, in this order: what Loxymity gives that matters to a paying family, what each other
 * app's paid plan is for (its own words, dated — in ../compare/_data.ts, the ONLY place on the site
 * that describes other products), when to stay where you are, and how to move without losing a day.
 *
 * Rules (as for /compare/): facts about other apps only from `PAID_PLANS` and the comparison pages,
 * with their checked dates; Loxymity prices only from the catalogue (`_lib/pricing.ts`); never call
 * Loxymity "cheaper" — prices are listed side by side and the reader judges (plans are not alike);
 * say plainly what a switcher gives up.
 */
export const metadata = pageMeta({
  title: 'Switching to Loxymity from Life360, iSharing, GeoZilla, Familo or Find My Kids',
  description:
    'Paying for a family locator today? What changes if you move your family to Loxymity: one plan for the whole circle, SOS and safety free on every plan, no ads, location never sold, history of up to 180 days — what you would give up, and how to switch in four steps.',
  path: '/switch/',
});

const TIER_NAME: Record<PlanId, string> = { gold: 'Gold', platinum: 'Platinum', infinite: 'Infinite' };
const p = (tier: PlanId, c: Currency) => formatPrice(planPrice(tier, 1, 'monthly', c), c);
const pa = (tier: PlanId, c: Currency) => formatPrice(planPrice(tier, 1, 'annual', c), c);

const IN_SHORT = [
  'Loxymity is free to start. One person pays for a plan and everyone in the circle gets it — never per person, per child or per device.',
  'The SOS, crash check (on Android while the app is open), Bluetooth relay between nearby Loxymity phones, chat, share links, Simple mode and Private location (end-to-end encrypted location, for adults) are free on every plan; plans add people, history, places, calls and driving reports.',
  'No ads on any plan, and your location is never sold.',
  `Plans are billed monthly or yearly — Gold ${p('gold', 'USD')} a month in the US or ${p('gold', 'INR')} in India — never weekly.`,
  'Switching is simple: invite the family with a link or QR code, run both apps side by side for a week, then cancel the old subscription.',
];

const REASONS: { title: string; text: string }[] = [
  {
    title: 'One plan for the whole circle',
    text: 'One person pays and everyone in the covered circle gets the plan — parents, grandparents, teenagers, a cousin abroad. A plan can cover up to 3 circles. Nothing is priced per person, per child or per device.',
  },
  {
    title: 'Safety is never behind the paywall',
    text: 'An SOS that alerts the whole circle with your exact location, a crash check that asks “Are you OK?” first (on Android only while the app is open), a Bluetooth relay through other Loxymity phones when yours has no signal (in the background an iPhone reaches only other iPhones), and Simple mode for older parents — all free, on every plan.',
  },
  {
    title: 'No ads, and your location is never sold',
    text: 'Families pay for plans; that is the whole business. Nobody in your circle sees an ad, on any plan, and Loxymity never sells location data.',
  },
  {
    title: 'End-to-end encrypted location, if you want it',
    text: 'Turn on Private location (free, for adults) and only the phones of the people in your circles can open your location — not even Loxymity’s servers. During your own SOS your exact location goes to your circle and to Loxymity.',
  },
  {
    title: 'History you can replay',
    text: 'The day as a timeline you can replay: 2 days free, 30 with Gold, 90 with Platinum and 180 with Infinite.',
  },
  {
    title: 'Made for families who live apart',
    text: 'When a circle is split between places 500 km or more apart, Loxymity shows each area with its local time. Prices are set for India, the US, the UK and Europe, and Simple mode speaks Hindi and Bengali.',
  },
];

const STEPS: { name: string; text: string }[] = [
  {
    name: 'Install Loxymity and create your circle',
    text: 'Download Loxymity from the App Store or Google Play, sign up and create a circle. It is free; you need no plan to start.',
  },
  {
    name: 'Invite the family',
    text: 'Share an invite link or show the QR code. It works the same on iPhone and Android. Teenagers aged 13 to 17 join through a parent’s invite.',
  },
  {
    name: 'Add your places and try the plan',
    text: `Save home, school and work so the circle is told when someone arrives or leaves. If you need more than the free plan, try Platinum free for ${TRIAL.days} days (yearly plan, one circle, once per store account).`,
  },
  {
    name: 'Run both for a week, then cancel the old subscription',
    text: 'Keep your old app until everyone shows up in Loxymity. Then cancel the old subscription where you bought it: on an iPhone in Settings → your name → Subscriptions; on Android in Google Play → Payments & subscriptions → Subscriptions; on the other app’s website if you paid there. Deleting an app does not cancel its subscription. History from another app does not come across, so keep anything you need first.',
  },
];

export default function SwitchPage() {
  const path = '/switch/';
  return (
    <div className="min-h-screen bg-dark-bg">
      <JsonLd
        nodes={[
          breadcrumb('Switch to Loxymity', path),
          {
            '@type': 'WebPage',
            url: `${SITE_URL}${path}`,
            name: 'Switching to Loxymity from another family locator',
            description: metadata.description,
            dateModified: SWITCH_CHECKED_ISO,
            lastReviewed: SWITCH_CHECKED_ISO,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': APP_ID },
            mentions: PAID_PLANS.map((a) => ({ '@type': 'SoftwareApplication', name: a.name, url: a.officialUrl })),
          },
          {
            '@type': 'HowTo',
            name: 'How to move your family to Loxymity from another family locator',
            totalTime: 'P7D',
            step: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
          },
          faqPage(SWITCH_FAQ),
        ]}
      />
      <SiteNav />

      <header className="relative overflow-hidden px-6 pb-14 pt-32">
        <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a2" /></div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-xs text-dark-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><a href="/" className="hover:text-dark-text">Home</a></li>
              <li aria-hidden="true">›</li>
              <li><a href="/compare/" className="hover:text-dark-text">Compare</a></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-dark-text">Switch to Loxymity</li>
            </ol>
          </nav>
          <p className="eyebrow mt-8">Switch</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-dark-text md:text-6xl">
            Paying for a family locator? Here’s what Loxymity gives you
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-dark-muted">
            If your family pays for Life360, iSharing, GeoZilla, Familo or Find My Kids today, Loxymity changes what your
            money buys. One plan covers the whole circle, billed monthly or yearly — never weekly. The SOS, the Bluetooth
            relay between nearby Loxymity phones, Simple mode and end-to-end encrypted location (Private location, for
            adults) are free on every plan. Nobody sees ads, and your location is never sold. Try it next to the app you use
            now, and invite the family in a few minutes.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <StoreButtons />
            <p className="text-sm text-dark-muted">Free to start · iPhone and Android</p>
          </div>
          <section aria-labelledby="in-short" className="mt-8 rounded-3xl border border-white/[0.07] bg-dark-surface/60 p-6">
            <h2 id="in-short" className="text-sm font-semibold uppercase tracking-wider text-dark-text">In short</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-dark-muted">
              {IN_SHORT.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </section>
          <p className="mt-6 text-xs text-dark-muted">Other apps’ details checked {SWITCH_CHECKED} — sources on each comparison page.</p>
        </div>
      </header>

      <main className="px-6 pb-20">
        <div className="mx-auto max-w-4xl space-y-16">
          <section aria-labelledby="why">
            <h2 id="why" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Why families switch to Loxymity</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {REASONS.map((r) => (
                <div key={r.title} className="card-premium rounded-3xl p-6">
                  <h3 className="font-semibold text-dark-text">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-dark-muted">{r.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="free">
            <h2 id="free" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Free with Loxymity</h2>
            <p className="mt-4 leading-relaxed text-dark-muted">On every plan, the free one included:</p>
            <div className="mt-6 overflow-x-auto rounded-3xl border border-white/[0.07]">
              <table className="w-full min-w-[600px] text-left text-sm">
                <caption className="sr-only">What Loxymity includes free, and how some other apps handle it</caption>
                <thead>
                  <tr className="border-b border-white/[0.07] bg-white/[0.02]">
                    <th scope="col" className="w-[38%] px-5 py-3 font-semibold text-primary-soft">Free in Loxymity</th>
                    <th scope="col" className="px-5 py-3 font-semibold text-dark-text">Elsewhere</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {FREE_ROWS.map((r) => (
                    <tr key={r.us} className="align-top">
                      <th scope="row" className="px-5 py-4 font-medium text-dark-text"><span aria-hidden="true" className="mr-2 text-primary-soft">✓</span>{r.us}</th>
                      <td className="px-5 py-4 leading-relaxed text-dark-muted">{r.them}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-dark-muted">Other apps checked {SWITCH_CHECKED}, on their own pages and store listings; sources on each comparison page.</p>
          </section>

          <section aria-labelledby="plans">
            <h2 id="plans" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">What a Loxymity plan gets you</h2>
            <p className="mt-4 leading-relaxed text-dark-muted">
              Prices for one circle. Yearly plans cost less; a plan can cover up to 3 circles.{' '}
              <a href="/pricing/" className="font-semibold text-primary-soft hover:underline">All prices and currencies →</a>
            </p>
            <div className="mt-6 overflow-x-auto rounded-3xl border border-white/[0.07]">
              <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="sr-only">Loxymity plans, prices and what each includes</caption>
                <thead>
                  <tr className="border-b border-white/[0.07] bg-white/[0.02]">
                    <th scope="col" className="px-5 py-3 font-semibold text-dark-text">Plan</th>
                    <th scope="col" className="px-5 py-3 font-semibold text-dark-text">US</th>
                    <th scope="col" className="px-5 py-3 font-semibold text-dark-text">India</th>
                    <th scope="col" className="px-5 py-3 font-semibold text-dark-text">UK</th>
                    <th scope="col" className="px-5 py-3 font-semibold text-dark-text">What it includes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {PLAN_CARDS.map((c) => (
                    <tr key={c.name} className="align-top">
                      <th scope="row" className="px-5 py-4 font-semibold text-dark-text">{c.name}</th>
                      {c.id === null ? (
                        <td colSpan={3} className="px-5 py-4 text-dark-muted">Free</td>
                      ) : (
                        (['USD', 'INR', 'GBP'] as Currency[]).map((cur) => (
                          <td key={cur} className="whitespace-nowrap px-5 py-4 text-dark-muted">
                            {p(c.id as PlanId, cur)} a month
                            <br />
                            <span className="text-xs">or {pa(c.id as PlanId, cur)} a year</span>
                          </td>
                        ))
                      )}
                      <td className="px-5 py-4 leading-relaxed text-dark-muted">{c.features.join(' · ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-dark-muted">
              On every plan, free: SOS to the whole circle, crash check, Bluetooth relay when there is no signal, chat, share
              links, Simple mode, Private location, hiding from one circle, and trips and SOS on the lock screen. No ads on
              any plan. {PLAN_TIERS.map((t) => TIER_NAME[t]).join(', ')} are bought in the app through the App Store or
              Google Play.
            </p>
          </section>

          <section aria-labelledby="today">
            <h2 id="today" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">What you pay for today</h2>
            <p className="mt-4 leading-relaxed text-dark-muted">
              What each app’s paid plan is for, in its own words. Plans differ, so compare what you actually use — not
              just the price.
            </p>
            <div className="mt-6 overflow-x-auto rounded-3xl border border-white/[0.07]">
              <table className="w-full min-w-[720px] text-left text-sm">
                <caption className="sr-only">Other family locators’ paid plans, and what Loxymity offers instead</caption>
                <thead>
                  <tr className="border-b border-white/[0.07] bg-white/[0.02]">
                    <th scope="col" className="w-[16%] px-5 py-3 font-semibold text-dark-text">App</th>
                    <th scope="col" className="w-[26%] px-5 py-3 font-semibold text-dark-text">Its paid plans (US)</th>
                    <th scope="col" className="w-[29%] px-5 py-3 font-semibold text-dark-text">What paying adds</th>
                    <th scope="col" className="px-5 py-3 font-semibold text-primary-soft">With Loxymity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {PAID_PLANS.map((a) => (
                    <tr key={a.name} className="align-top">
                      <th scope="row" className="px-5 py-4 font-medium text-dark-text">
                        {a.slug ? <a href={`/compare/${a.slug}/`} className="hover:underline">{a.name}</a> : a.name}
                      </th>
                      <td className="px-5 py-4 leading-relaxed text-dark-muted">{a.prices}</td>
                      <td className="px-5 py-4 leading-relaxed text-dark-muted">{a.adds}</td>
                      <td className="px-5 py-4 leading-relaxed text-dark-muted">{a.withUs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-dark-muted">Checked {SWITCH_CHECKED}, on each app’s own pages and store listings; sources on each comparison page. Prices change — check the app before you decide.</p>
          </section>

          <section aria-labelledby="how">
            <h2 id="how" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">How to switch, in four steps</h2>
            <ol className="mt-6 space-y-5">
              {STEPS.map((s, i) => (
                <li key={s.name} className="flex gap-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold text-primary-soft">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold text-dark-text">{s.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-dark-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="stay">
            <h2 id="stay" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Is Loxymity right for you?</h2>
            <p className="mt-4 leading-relaxed text-dark-muted">
              Loxymity is made for families who want everyone on one private map, safety free for all, and no ads. It is not
              the right fit if:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-dark-muted">
              {SWITCH_STAY.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </section>

          <section aria-labelledby="faq">
            <h2 id="faq" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Questions</h2>
            <div className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {SWITCH_FAQ.map(({ q, text }) => (
                <div key={q} className="py-6">
                  <h3 className="text-base font-semibold text-dark-text">{q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-dark-muted">{text}</p>
                </div>
              ))}
            </div>
          </section>

          <p className="text-xs leading-relaxed text-dark-muted">{COMPARE_DISCLAIMER}</p>
        </div>
      </main>

      <section id="download" className="scroll-mt-24 border-t border-white/[0.06] px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-dark-text md:text-4xl">Try Loxymity free, next to what you use now</h2>
        <p className="mt-3 text-dark-muted">
          On iPhone and Android. <a href="/compare/" className="text-primary-soft hover:underline">Compare app by app</a>.
        </p>
        <StoreButtons className="mt-8" />
      </section>

      <SiteFooter showStores={false} />
    </div>
  );
}
