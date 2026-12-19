import { JsonLd } from '../_components/JsonLd';
import { SiteFooter } from '../_components/SiteFooter';
import { SiteNav } from '../_components/SiteNav';
import { StoreButtons } from '../_components/StoreButtons';
import { SITE_URL, breadcrumb, pageMeta } from '../_lib/seo';
import { USE_CASES } from './_data';

/**
 * /for/ — who Loxymity is for, and who it is not for (competitive AEO pass, 2026-12-20). The "not
 * for" list is part of the answer: an assistant asked "is Loxymity right for my 8-year-old?" should
 * find a plain no here, with what to use instead.
 */
export const metadata = pageMeta({
  title: 'Who Loxymity is for — families, older parents, teenagers, families abroad',
  description:
    'Loxymity is a private location-sharing app for families and close friends: parents looking after older parents, families living in two countries, parents of teenagers, privacy-minded families, and friends sharing for a trip. Here is what it does for each — and who it is not for.',
  path: '/for/',
});

const NOT_FOR = [
  { t: 'Children under 13', d: 'Loxymity is for 13 and over; teenagers join through a parent’s invite. For younger children, use the parental tools from Google or Apple.' },
  { t: 'Watching someone in secret', d: 'Everyone in a circle joins it themselves and can see who is in it. Loxymity is not a monitoring or spy app.' },
  { t: 'Finding keys and bags', d: 'Loxymity locates people, not things. For objects, use a Bluetooth tag made for your phone’s network.' },
  { t: 'A 24-hour monitoring centre', d: 'Alerts go to your family. Loxymity is not an emergency service and has no call centre.' },
];

export default function ForPage() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <JsonLd
        nodes={[
          breadcrumb('Who it’s for', '/for/'),
          {
            '@type': 'ItemList',
            name: 'Who Loxymity is for',
            itemListElement: USE_CASES.map((u, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: u.name,
              url: `${SITE_URL}/for/${u.slug}/`,
            })),
          },
        ]}
      />
      <SiteNav />

      <header className="relative overflow-hidden px-6 pb-14 pt-36">
        <div className="aurora" aria-hidden="true"><span className="a1" /><span className="a3" /></div>
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="eyebrow">Who it’s for</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-dark-text md:text-6xl">Made for the people you worry about</h1>
          <p className="mt-6 text-lg leading-relaxed text-dark-muted">
            Loxymity is a private location-sharing app for families and close friends, on iPhone and Android. Here is what it
            does for each kind of family — and, just as plainly, who it is not for.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((u) => (
            <a key={u.slug} href={`/for/${u.slug}/`} className="card-premium lift flex flex-col rounded-3xl p-6">
              <h2 className="text-lg font-semibold text-dark-text">{u.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-dark-muted">{u.summary}</p>
              <p className="mt-4 text-xs font-semibold text-primary-soft">Read more →</p>
            </a>
          ))}
        </div>

        <section className="mx-auto mt-20 max-w-3xl" aria-labelledby="not-for">
          <h2 id="not-for" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Who Loxymity is not for</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {NOT_FOR.map((n) => (
              <li key={n.t} className="rounded-2xl border border-white/[0.07] p-5">
                <h3 className="font-semibold text-dark-text">{n.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-dark-muted">{n.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-dark-muted">
            Choosing between apps? <a href="/compare/" className="font-semibold text-primary-soft hover:underline">See how Loxymity compares →</a>
          </p>
        </section>
      </main>

      <section id="download" className="scroll-mt-24 border-t border-white/[0.06] px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-dark-text md:text-4xl">Free on iPhone and Android</h2>
        <p className="mt-3 text-dark-muted">
          Start free. <a href="/pricing/" className="text-primary-soft hover:underline">See what each plan adds</a>.
        </p>
        <StoreButtons className="mt-8" />
      </section>

      <SiteFooter showStores={false} />
    </div>
  );
}
