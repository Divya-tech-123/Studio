import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { getSector } from "@/data/sectors";
import { PageHero } from "@/components/layout/PageHero";
import { ChapterEyebrow, EditorialCursor } from "@/components/home/EditorialPrimitives";
import { RevealText } from "@/components/animations/RevealText";
import { RevealImage } from "@/components/animations/RevealImage";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { MobileSnapSlider } from "@/components/ui/MobileSnapSlider";
import { FinalCTA } from "@/components/home/FinalCTA";
import { cn } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.title}${p.sample ? " (Sample)" : ""}`, description: p.summary } : {};
}

const GALLERY = [
  "lg:col-span-8 aspect-[16/10]",
  "lg:col-span-4 aspect-[4/5] lg:mt-24",
  "lg:col-span-5 aspect-[4/5]",
  "lg:col-span-7 aspect-[16/11] lg:mt-20",
];

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const sector = getSector(p.category);
  const related = projects
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
    .slice(0, 2);

  const facts = [
    { k: "Category", v: sector?.title ?? p.category },
    { k: "Location", v: p.location },
    { k: "Area", v: p.area },
    { k: "Status", v: p.sample ? "Sample study" : p.year },
  ];

  return (
    <div data-editorial-root>
      <EditorialCursor />
      <PageHero
        eyebrow={`${sector?.title ?? ""} — ${p.location}`}
        title={p.title}
        intro={p.summary}
        crumbs={[{ label: "Projects", href: "/projects" }, { label: p.title }]}
        image={p.cover}
        imageAlt={`${p.title} — sample visualisation`}
        imageLabel="Sample visualisation"
      >
        {p.sample && (
          <p className="mt-8 inline-block rounded-xl border border-bronze/25 bg-bronze-wash px-4 py-2 text-xs font-medium text-bronze sm:text-sm">
            Sample project for development — illustrative visualisation, not completed Studio R work.
          </p>
        )}
        <dl className="mt-8 grid grid-cols-2 border-y border-ink/12 sm:mt-10 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.k} className="border-b border-ink/10 py-5 pr-4 md:border-b-0">
              <dt className="text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">{f.k}</dt>
              <dd className="mt-1.5 font-serif text-xl font-normal text-ink">{f.v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="bg-paper py-20 text-ink sm:py-24 lg:py-36">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ChapterEyebrow index="01" label="The Project" />
            <RevealText as="p" className="mt-8 font-serif text-[clamp(1.4rem,2.3vw,2.1rem)] leading-[1.25] font-normal text-ink">
              {p.description}
            </RevealText>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-bronze uppercase">Scope of Work</h2>
            <ul className="mt-6 border-t border-ink/12">
              {p.scope.map((s) => (
                <li key={s} className="border-b border-ink/12 py-3.5 text-[0.95rem] text-body">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-28" aria-label="Gallery">
        {/* Mobile Auto-Sliding Project Gallery */}
        <div className="md:hidden">
          <MobileSnapSlider
            label={`${p.title} gallery`}
            count={p.gallery.length}
            tone="light"
            swipeCue="Swipe gallery"
          >
            {p.gallery.map((g, i) => (
              <div
                key={g}
                className="relative aspect-[4/3] w-[86vw] max-w-[460px] shrink-0 snap-start overflow-hidden rounded-2xl bg-sand"
              >
                <Image
                  src={g}
                  alt={`${p.title} — sample visualisation ${i + 1}`}
                  fill
                  sizes="88vw"
                  className="grade object-cover"
                />
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-ivory/90 px-2.5 py-1 text-xs font-medium text-muted">
                  Visualisation
                </span>
              </div>
            ))}
          </MobileSnapSlider>
        </div>

        {/* Desktop & Tablet Asymmetric Gallery */}
        <div className="wrap hidden gap-6 md:grid lg:grid-cols-12 lg:gap-8">
          {p.gallery.map((g, i) => (
            <RevealImage
              key={g}
              src={g}
              alt={`${p.title} — sample visualisation ${i + 1}`}
              from={i % 2 ? "right" : "bottom"}
              className={cn("w-full rounded-2xl", GALLERY[i % GALLERY.length])}
              sizes="(min-width:1024px) 60vw, 100vw"
              label="Visualisation"
            />
          ))}
        </div>
      </section>

      {/* Dark Architectural Execution Dossier */}
      <section className="bg-charcoal py-20 text-ivory sm:py-24 lg:py-32">
        <div className="wrap">
          <div className="border-b border-ivory/15 pb-6">
            <ChapterEyebrow index="02" label="Architectural Notes" tone="light" />
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {[
              { h: "Design Approach", t: p.approach },
              { h: "Execution", t: p.execution },
              { h: "Challenges", t: p.challenges },
            ].map((b, i) => (
              <article key={b.h} className="border-t border-ivory/15 pt-6 md:border-t-0 md:pt-0">
                <span className="font-mono text-xs tracking-[0.2em] text-bronze-soft">0{i + 1}</span>
                <h2 className="mt-4 font-serif text-2xl font-normal text-ivory">{b.h}</h2>
                <p className="mt-4 text-sm leading-relaxed text-stone/90">{b.t}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 text-ink sm:py-24 lg:py-32">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-6">
            <ChapterEyebrow index="03" label="Related Projects" />
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-ink uppercase hover:text-bronze"
            >
              All projects
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {related.map((r, i) => (
              <ProjectCard key={r.slug} project={r} index={i} aspect="aspect-[16/10]" />
            ))}
          </div>
        </div>
      </section>
      <FinalCTA image={p.gallery[0]} />
    </div>
  );
}
