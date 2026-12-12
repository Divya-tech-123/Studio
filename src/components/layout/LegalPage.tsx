import { PageHero } from "@/components/layout/PageHero";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { heading: string; body: string[] }[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} crumbs={[{ label: title }]} layout="stacked" />
      <section className="bg-paper pb-20 lg:pb-32">
        <div className="wrap grid gap-12 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow text-muted">Last updated</p>
              <p className="mt-2 text-sm">{updated}</p>
              <p className="mt-8 border-l border-bronze/40 pl-4 text-xs leading-relaxed text-muted">
                Draft template for development. This text must be reviewed and approved by qualified legal counsel before the site goes live.
              </p>
              <ol className="mt-10 hidden flex-col gap-2 text-sm text-muted lg:flex">
                {sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#s${i}`} className="hover:text-ink">
                      {String(i + 1).padStart(2, "0")} {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
          <div className="flex flex-col gap-14 lg:col-span-7 lg:col-start-5">
            {sections.map((s, i) => (
              <article key={s.heading} id={`s${i}`} className="scroll-mt-32 border-t border-line pt-8">
                <h2 className="type-sm">
                  <span className="mr-4 eyebrow align-middle text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                {s.body.map((p, k) => (
                  <p key={k} className="mt-5 text-[0.95rem] leading-relaxed text-body">
                    {p}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
