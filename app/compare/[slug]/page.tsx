import { notFound } from 'next/navigation';
import { JsonLd } from '../../_components/JsonLd';
import { SiteFooter } from '../../_components/SiteFooter';
import { SiteNav } from '../../_components/SiteNav';
import { StoreButtons } from '../../_components/StoreButtons';
import { APP_ID, SITE_URL, WEBSITE_ID, breadcrumbTrail, faqPage, pageMeta } from '../../_lib/seo';
import { USE_CASE_BY_SLUG } from '../../for/_data';
import { COMPARISONS, COMPARE_BY_SLUG, COMPARE_DISCLAIMER } from '../_data';

/**
 * /compare/<slug>/ — Loxymity next to one other product, built from `../_data.ts` (where every fact
 * about the other product is dated and sourced). Answer first, then the side-by-side table, an honest
 * "choose them if", the questions, and the sources with the date they were checked.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COMPARE_BY_SLUG[slug];
  if (!c) return {};
  return pageMeta({ title: c.metaTitle, description: c.description, path: `/compare/${c.slug}/` });
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COMPARE_BY_SLUG[slug];
  if (!c) notFound();
  const path = `/compare/${c.slug}/`;
  const forPages = c.forPages.map((s) => USE_CASE_BY_SLUG[s]).filter(Boolean);

  return (
    <div className="min-h-screen bg-dark-bg">
      <JsonLd
        nodes={[
          breadcrumbTrail([{ name: 'Compare', path: '/compare/' }, { name: `Loxymity vs ${c.name}`, path }]),
          {
            '@type': 'WebPage',
            url: `${SITE_URL}${path}`,
            name: c.h1,
            description: c.description,
            dateModified: c.checkedIso,
            lastReviewed: c.checkedIso,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': APP_ID },
            mentions: {
              '@type': 'SoftwareApplication',
              name: c.name,
              ...(c.officialUrl ? { url: c.officialUrl, sameAs: c.officialUrl } : {}),
            },
          },
          faqPage(c.faq),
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
              <li aria-current="page" className="text-dark-text">Loxymity vs {c.name}</li>
            </ol>
          </nav>
          <p className="eyebrow mt-8">{c.eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-dark-text md:text-6xl">{c.h1}</h1>
          <p className="mt-6 text-lg leading-relaxed text-dark-muted">{c.lead}</p>
          {c.keyFacts && c.keyFacts.length > 0 && (
            <section aria-labelledby="in-short" className="mt-8 rounded-3xl border border-white/[0.07] bg-dark-surface/60 p-6">
              <h2 id="in-short" className="text-sm font-semibold uppercase tracking-wider text-dark-text">In short</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-dark-muted">
                {c.keyFacts.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </section>
          )}
          <p className="mt-6 text-xs text-dark-muted">Checked {c.checked} — sources at the end.</p>
        </div>
      </header>

      <main className="px-6 pb-20">
        <div className="mx-auto max-w-4xl space-y-16">
        <section aria-labelledby="table">
          <h2 id="table" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Side by side</h2>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/[0.07]">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">Loxymity compared with {c.name}</caption>
              <thead>
                <tr className="border-b border-white/[0.07] bg-white/[0.02]">
                  <th scope="col" className="w-1/4 px-5 py-3 font-semibold text-dark-text"> </th>
                  <th scope="col" className="px-5 py-3 font-semibold text-primary-soft">Loxymity</th>
                  <th scope="col" className="px-5 py-3 font-semibold text-dark-text">{c.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {c.rows.map((r) => (
                  <tr key={r.label} className="align-top">
                    <th scope="row" className="px-5 py-4 font-medium text-dark-text">{r.label}</th>
                    <td className="px-5 py-4 leading-relaxed text-dark-muted">{r.us}</td>
                    <td className="px-5 py-4 leading-relaxed text-dark-muted">{r.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="choose" className="grid gap-5 md:grid-cols-2">
          <h2 id="choose" className="sr-only">Which to choose</h2>
          <div className="card-premium rounded-3xl p-6">
            <h3 className="font-semibold text-dark-text">Choose Loxymity if</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-dark-muted">
              {c.pickUs.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/[0.07] p-6">
            <h3 className="font-semibold text-dark-text">Choose {c.name} if</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-dark-muted">
              {c.pickThem.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </section>

        {c.switching && (
          <section aria-labelledby="switching">
            <h2 id="switching" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Switching from {c.name}</h2>
            <p className="mt-4 leading-relaxed text-dark-muted">{c.switching.intro}</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="card-premium rounded-3xl p-6">
                <h3 className="font-semibold text-dark-text">What you gain</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-dark-muted">
                  {c.switching.gain.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <div className="rounded-3xl border border-white/[0.07] p-6">
                <h3 className="font-semibold text-dark-text">What you would give up</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-dark-muted">
                  {c.switching.giveUp.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>
            <p className="mt-4 text-sm text-dark-muted">
              Moving the family over, and cancelling the old subscription the right way:{' '}
              <a href="/switch/" className="font-semibold text-primary-soft hover:underline">how to switch →</a>
            </p>
          </section>
        )}

        <section aria-labelledby="faq">
          <h2 id="faq" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Questions</h2>
          <div className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {c.faq.map(({ q, text }) => (
              <div key={q} className="py-6">
                <h3 className="text-base font-semibold text-dark-text">{q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dark-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {forPages.length > 0 && (
          <section aria-labelledby="for">
            <h2 id="for" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Loxymity for your family</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {forPages.map((u) => (
                <a key={u.slug} href={`/for/${u.slug}/`} className="card-premium lift block rounded-3xl p-5">
                  <p className="font-semibold text-dark-text">{u.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-dark-muted">{u.summary}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="sources" className="rounded-3xl border border-white/[0.07] bg-dark-surface/60 p-6">
          <h2 id="sources" className="text-lg font-semibold text-dark-text">Sources</h2>
          <p className="mt-2 text-sm leading-relaxed text-dark-muted">
            Checked {c.checked}. Prices and features change; check {c.name}’s own pages before you decide.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {c.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="break-words text-primary-soft hover:underline">{s.label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-dark-muted">{COMPARE_DISCLAIMER}</p>
        </section>
        </div>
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
