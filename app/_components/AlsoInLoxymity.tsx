import type { Extra } from '../compare/_data';

/** The "More in Loxymity" grid (compare pages, the hub, /switch/). Data: ALSO_IN_LOXYMITY. */
export function AlsoInLoxymity({ items, title = 'More in Loxymity', intro }: { items: Extra[]; title?: string; intro?: string }) {
  return (
    <section aria-labelledby="more">
      <h2 id="more" className="text-2xl font-semibold tracking-tight text-dark-text md:text-3xl">{title}</h2>
      {intro && <p className="mt-4 leading-relaxed text-dark-muted">{intro}</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((e) => {
          const body = (
            <>
              <h3 className="font-semibold text-dark-text">
                {e.title}
                {e.tag && (
                  <span className="ml-2 rounded-full border border-primary/30 px-2 py-0.5 align-middle text-[11px] font-semibold uppercase tracking-wider text-primary-soft">
                    {e.tag}
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-dark-muted">{e.text}</p>
            </>
          );
          return e.href ? (
            <a key={e.title} href={e.href} className="card-premium block rounded-3xl p-5 transition hover:border-primary/40">
              {body}
            </a>
          ) : (
            <div key={e.title} className="card-premium rounded-3xl p-5">{body}</div>
          );
        })}
      </div>
    </section>
  );
}
