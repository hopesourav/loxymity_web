import { notFound } from 'next/navigation';
import { JsonLd } from '../../_components/JsonLd';
import { SiteFooter } from '../../_components/SiteFooter';
import { SiteNav } from '../../_components/SiteNav';
import { StoreButtons } from '../../_components/StoreButtons';
import { AlsoInLoxymity } from '../../_components/AlsoInLoxymity';
import { APP_ID, SITE_URL, WEBSITE_ID, breadcrumbTrail, faqPage, pageMeta } from '../../_lib/seo';
import { USE_CASE_BY_SLUG } from '../../for/_data';
import { ALSO_IN_LOXYMITY, COMPARISONS, COMPARE_BY_SLUG, COMPARE_DISCLAIMER } from '../_data';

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
  // Rows where Loxymity is plainly ahead come first, tagged; the rest keep their order (marketing pass).
  const edge = new Set(c.edgeRows ?? []);
  const rows = [...c.rows.filter((r) => edge.has(r.label)), ...c.rows.filter((r) => !edge.has(r.label))];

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
            ...(c.verdict ? { abstract: c.verdict } : {}),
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
          {c.verdict && (
            <p className="mt-6 rounded-2xl border border-primary/30 bg-primary/10 px-5 py-4 text-base font-medium leading-relaxed text-dark-text md:text-lg">
              <span className="font-semibold text-primary-soft">Our verdict: </span>
              {c.verdict}
            </p>
          )}
          <p className="mt-6 text-lg leading-relaxed text-dark-muted">{c.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <StoreButtons />
            <p className="text-sm text-dark-muted">Free to start · iPhone and Android · no ads</p>
          </div>
          {c.keyFacts && c.keyFacts.length > 0 && (
            <section aria-labelledby="in-short" className="mt-8 rounded-3xl border border-white/[0.07] bg-dark-surface/60 p-6">
              <h2 id="in-short" className="text-sm font-semibold uppercase tracking-wider text-dark-text">At a glance</h2>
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
        {c.advantages && c.advantages.length > 0 && (
          <section aria-labelledby="why">
            <h2 id="why" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Why families choose Loxymity over {c.name}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.advantages.map((a) => (
                <div key={a.title} className="card-premium rounded-3xl p-6">
                  <h3 className="font-semibold text-dark-text">
                    <span aria-hidden="true" className="mr-2 text-primary-soft">✓</span>
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-dark-muted">{a.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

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
                {rows.map((r) => (
                  <tr key={r.label} className={`align-top ${edge.has(r.label) ? 'bg-primary/[0.04]' : ''}`}>
                    <th scope="row" className="px-5 py-4 font-medium text-dark-text">{r.label}</th>
                    <td className="px-5 py-4 leading-relaxed text-dark-muted">
                      {edge.has(r.label) && (
                        <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-primary-soft">✓ Loxymity advantage</span>
                      )}
                      {r.us}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-dark-muted">{r.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="choose" className="card-premium rounded-3xl p-6 md:p-8">
          <h2 id="choose" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Choose Loxymity if</h2>
          <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-dark-muted md:grid-cols-2">
            {c.pickUs.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="text-primary-soft">✓</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6"><StoreButtons /></div>
        </section>

        <AlsoInLoxymity items={ALSO_IN_LOXYMITY} intro="Whichever app you come from, here is more of what Loxymity does." />

        {c.switching && (
          <section aria-labelledby="switching">
            <h2 id="switching" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">Switching from {c.name} to Loxymity</h2>
            <p className="mt-4 leading-relaxed text-dark-muted">{c.switching.intro}</p>
            <div className="mt-6 grid gap-5 md:grid-cols-[3fr_2fr]">
              <div className="card-premium rounded-3xl p-6">
                <h3 className="font-semibold text-dark-text">What you gain</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-dark-muted">
                  {c.switching.gain.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="text-primary-soft">✓</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-white/[0.07] p-6">
                <h3 className="font-semibold text-dark-text">Good to know before you switch</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-dark-muted">
                  {c.switching.giveUp.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>
            <p className="mt-4 text-sm text-dark-muted">
              Moving the family over takes a few minutes:{' '}
              <a href="/switch/" className="font-semibold text-primary-soft hover:underline">how to switch →</a>
            </p>
          </section>
        )}

        <section aria-labelledby="them" className="rounded-3xl border border-white/[0.07] p-6">
          <h2 id="them" className="text-base font-semibold text-dark-text">{c.name} may suit you better if</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-dark-muted">
            {c.pickThem.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>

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
            Checked {c.checked}. Features change; check {c.name}’s own pages before you decide.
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
