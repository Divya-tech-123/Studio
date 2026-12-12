import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getService, services } from "@/data/services";
import { processSteps } from "@/data/content";
import { projects } from "@/data/projects";
import { PageHero } from "@/components/layout/PageHero";
import { RevealText } from "@/components/animations/RevealText";
import { Stagger } from "@/components/animations/Stagger";
import { ChapterEyebrow, EditorialCursor, EditorialLink } from "@/components/home/EditorialPrimitives";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { MobileSnapSlider } from "@/components/ui/MobileSnapSlider";
import { FinalCTA } from "@/components/home/FinalCTA";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.title, description: s.short } : {};
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];
  const keyword = s.title.split(" ")[0].toLowerCase();
  const related = projects.filter((p) => p.scope.some((sc) => sc.toLowerCase().includes(keyword))).slice(0, 2);
  const shown = related.length ? related : projects.slice(0, 2);

  return (
    <div data-editorial-root>
      <EditorialCursor />
      <PageHero
        eyebrow={`Service ${s.number} / 06`}
        title={s.title}
        intro={s.short}
        crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}
        image={s.image}
        imageAlt={`${s.title} — visualisation`}
      />

      <section className="bg-paper py-20 text-ink sm:py-24 lg:py-36">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ChapterEyebrow index="01" label="Overview" />
            <RevealText as="p" className="mt-8 font-serif text-[clamp(1.35rem,2vw,1.85rem)] leading-[1.3] font-normal text-ink">
              {s.description}
            </RevealText>
            <p className="mt-8 border-l-2 border-bronze/50 pl-5 text-sm leading-relaxed text-muted">
              {s.delivery}
            </p>
          </div>
          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <div>
              <h2 className="text-xs font-semibold tracking-[0.16em] text-bronze uppercase">Capabilities</h2>
              <Stagger as="ul" className="mt-6 border-t border-ink/12">
                {s.capabilities.map((c) => (
                  <li key={c} data-stagger className="border-b border-ink/12 py-4 text-[0.95rem] text-body">
                    {c}
                  </li>
                ))}
              </Stagger>
            </div>
            <div>
              <h2 className="text-xs font-semibold tracking-[0.16em] text-bronze uppercase">Deliverables</h2>
              <Stagger as="ul" className="mt-6 border-t border-ink/12">
                {s.deliverables.map((c) => (
                  <li key={c} data-stagger className="border-b border-ink/12 py-4 text-[0.95rem] text-body">
                    {c}
                  </li>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand py-20 sm:py-24 lg:py-32">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/12 pb-8">
            <ChapterEyebrow index="02" label="Where it sits in the process" />
            <EditorialLink href="/process" tone="dark">
              See the full process
            </EditorialLink>
          </div>

          <div className="mt-12 hidden divide-x divide-ink/12 border-y border-ink/12 lg:grid lg:grid-cols-7">
            {processSteps.map((p) => (
              <div key={p.number} className="p-5">
                <span className="font-mono text-xs tracking-[0.18em] text-bronze">{p.number}</span>
                <p className="mt-5 font-serif text-lg leading-tight text-ink">{p.title}</p>
              </div>
            ))}
          </div>

          <div className="-mx-5 mt-8 lg:hidden">
            <MobileSnapSlider
              label="Process stages"
              count={processSteps.length}
              tone="light"
              nextLabels={processSteps.map((p) => p.title)}
              swipeCue="Swipe stages"
            >
              {processSteps.map((p) => (
                <div
                  key={p.number}
                  className="w-[72vw] max-w-[300px] shrink-0 snap-start rounded-2xl border border-ink/12 bg-ivory p-5"
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-bronze">{p.number}</span>
                  <p className="mt-4 font-serif text-xl leading-tight text-ink">{p.title}</p>
                </div>
              ))}
            </MobileSnapSlider>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 text-ink sm:py-24 lg:py-32">
        <div className="wrap">
          <div className="border-b border-ink/12 pb-6">
            <ChapterEyebrow index="03" label="Related sample projects" />
          </div>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {shown.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} aspect="aspect-[16/10]" />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/12 bg-paper">
        <Link
          href={`/services/${next.slug}`}
          data-cursor="Next"
          className="group wrap flex flex-col gap-4 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-24"
        >
          <span className="text-xs font-semibold tracking-[0.16em] text-bronze uppercase">
            Next service — {next.number}
          </span>
          <span className="inline-flex items-center gap-4 font-serif text-[clamp(1.85rem,4vw,3.4rem)] leading-[1.05] text-ink transition-transform duration-500 ease-[var(--ease-architect)] group-hover:text-bronze lg:group-hover:-translate-x-2">
            {next.title}
            <ArrowUpRight className="size-7 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </Link>
      </section>
      <FinalCTA />
    </div>
  );
}
