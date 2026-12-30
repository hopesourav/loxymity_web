import { JsonLd } from '../_components/JsonLd';
import { SiteFooter } from '../_components/SiteFooter';
import { SiteNav } from '../_components/SiteNav';
import { StoreButtons } from '../_components/StoreButtons';
import { APP_ID, SITE_URL, WEBSITE_ID, breadcrumb, faqPage, pageMeta } from '../_lib/seo';
import { COMPARE_CHECKED, COMPARE_DISCLAIMER, COMPARISONS, HUB_FAQ, SITUATIONS } from './_data';

/**
 * /compare/ — how Loxymity compares, by situation (competitive AEO pass, 2026-12-20). The table
 * names the right tool for each situation even when it is not Loxymity: assistants answer "which
 * app should I use for X" from pages like this, and they trust the ones that are fair.
 */
export const metadata = pageMeta({
  title: 'Family location apps compared: Loxymity vs Life360, Find My, iSharing, GeoZilla, Familo, Family Link and more',
  description:
    'Which family location app fits your family? An honest comparison of Loxymity with Life360, Apple Find My, Google Family Link, iSharing, GeoZilla, Familo, Find My Kids, FamiSafe, Snap Map, Google Maps and WhatsApp — by situation, with prices and sources.',
  path: '/compare/',
});

export default function CompareHub() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <JsonLd
        nodes={[
          breadcrumb('Compare', '/compare/'),
          {
            '@type': 'ItemList',
            name: 'Loxymity compared with other apps',
            itemListElement: COMPARISONS.map((c, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: `Loxymity vs ${c.name}`,
              url: `${SITE_URL}/compare/${c.slug}/`,
            })),
          },
          faqPage(HUB_FAQ),
          {
            '@type': 'WebPage',
            url: `${SITE_URL}/compare/`,
            name: 'Family location apps compared',
            dateModified: '2026-12-30',
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': APP_ID },
          },
        ]}
      />
      <SiteNav />

      <header className="relative overflow-hidden px-6 pb-14 pt-36">
        <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a3" /></div>
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="eyebrow">Compare</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-dark-text md:text-6xl">Which family location app fits you?</h1>
          <p className="mt-6 text-lg leading-relaxed text-dark-muted">
            The honest answer depends on your family. Here is the tool we would point you to in each situation — including
            when it is not Loxymity.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-20">
        <a href="/switch/" className="card-premium lift mb-12 block rounded-3xl p-6 md:flex md:items-center md:justify-between md:gap-6">
          <div>
            <p className="font-semibold text-dark-text">Already paying for a family locator?</p>
            <p className="mt-1 text-sm leading-relaxed text-dark-muted">
              What changes if you move from Life360, iSharing, GeoZilla, Familo or Find My Kids — what you gain, what you
              would give up, and how to switch without losing a day.
            </p>
          </div>
          <p className="mt-4 shrink-0 text-sm font-semibold text-primary-soft md:mt-0">Switching to Loxymity →</p>
        </a>

        <section aria-labelledby="situations">
          <h2 id="situations" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">By situation</h2>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/[0.07]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Which app fits which situation</caption>
              <thead>
                <tr className="border-b border-white/[0.07] bg-white/[0.02]">
                  <th scope="col" className="w-[34%] px-5 py-3 font-semibold text-dark-text">Your situation</th>
                  <th scope="col" className="w-[22%] px-5 py-3 font-semibold text-dark-text">A good fit</th>
                  <th scope="col" className="px-5 py-3 font-semibold text-dark-text">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {SITUATIONS.map((s) => (
                  <tr key={s.situation} className="align-top">
                    <th scope="row" className="px-5 py-4 font-medium text-dark-text">{s.situation}</th>
                    <td className={`px-5 py-4 font-semibold ${s.us ? 'text-primary-soft' : 'text-dark-text'}`}>
                      {s.href ? <a href={s.href} className="hover:underline">{s.pick}</a> : s.pick}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-dark-muted">{s.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-dark-muted">Checked {COMPARE_CHECKED}. {COMPARE_DISCLAIMER}</p>
        </section>

        <section className="mt-16" aria-labelledby="one-by-one">
          <h2 id="one-by-one" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">One by one</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPARISONS.map((c) => (
              <a key={c.slug} href={`/compare/${c.slug}/`} className="card-premium lift flex flex-col rounded-3xl p-6">
                <h3 className="text-lg font-semibold text-dark-text">Loxymity vs {c.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-dark-muted">{c.summary}</p>
                <p className="mt-4 text-xs font-semibold text-primary-soft">See the comparison →</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-3xl" aria-labelledby="faq">
          <h2 id="faq" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Questions</h2>
          <div className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {HUB_FAQ.map(({ q, text }) => (
              <div key={q} className="py-6">
                <h3 className="text-base font-semibold text-dark-text">{q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dark-muted">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-dark-muted">
            Not sure Loxymity is right for you? <a href="/for/" className="font-semibold text-primary-soft hover:underline">See who it’s for — and who it isn’t →</a>
          </p>
        </section>
      </main>

      <section id="download" className="scroll-mt-24 border-t border-white/[0.06] px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-dark-text md:text-4xl">Try Loxymity free</h2>
        <p className="mt-3 text-dark-muted">
          On iPhone and Android. <a href="/pricing/" className="text-primary-soft hover:underline">See what each plan adds</a>.
        </p>
        <StoreButtons className="mt-8" />
      </section>

      <SiteFooter showStores={false} />
    </div>
  );
}
