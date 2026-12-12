import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getSector, sectors } from "@/data/sectors";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { PageHero } from "@/components/layout/PageHero";
import { ChapterEyebrow, EditorialCursor } from "@/components/home/EditorialPrimitives";
import { RevealText } from "@/components/animations/RevealText";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { MobileSnapSlider } from "@/components/ui/MobileSnapSlider";
import { FinalCTA } from "@/components/home/FinalCTA";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getSector((await params).slug);
  return s ? { title: `${s.title} Sector`, description: s.description } : {};
}

export default async function SectorPage({ params }: Params) {
  const { slug } = await params;
  const s = getSector(slug);
  if (!s) notFound();
  const work = projects.filter((p) => p.category === s.slug);
  const others = sectors.filter((x) => x.slug !== s.slug);

  return (
    <div data-editorial-root>
      <EditorialCursor />
      <PageHero
        eyebrow="Sector"
        title={s.title}
        intro={s.tagline}
        crumbs={[{ label: "Sectors", href: "/sectors" }, { label: s.title }]}
        image={s.image}
        imageAlt={`${s.title} — visualisation`}
      />

      <section className="bg-paper py-20 text-ink sm:py-24 lg:py-36">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ChapterEyebrow index="01" label="Our Approach" />
            <RevealText as="p" className="mt-8 font-serif text-[clamp(1.5rem,2.6vw,2.35rem)] leading-[1.2] font-normal text-ink">
              {s.description}
            </RevealText>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-bronze uppercase">
              Typical Typologies
            </h2>
            <ul className="mt-6 border-t border-ink/12">
              {s.focus.map((f) => (
                <li key={f} className="border-b border-ink/12 py-4 font-serif text-xl text-ink">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sand py-20 sm:py-24 lg:py-32">
        <div className="wrap">
          <div className="border-b border-ink/12 pb-6">
            <ChapterEyebrow index="02" label={`Services for ${s.title.toLowerCase()} projects`} />
          </div>

          <div className="mt-12 hidden divide-y divide-ink/12 border-b border-ink/12 sm:block">
            {services.map((sv) => (
              <Link
                key={sv.slug}
                href={`/services/${sv.slug}`}
                data-cursor="Service"
                className="group grid grid-cols-12 items-center gap-4 py-6 transition-colors hover:text-bronze"
              >
                <span className="col-span-1 font-mono text-xs tracking-[0.2em] text-bronze">{sv.number}</span>
                <h3 className="col-span-4 font-serif text-2xl font-normal text-ink transition-colors group-hover:text-bronze">
                  {sv.title}
                </h3>
                <p className="col-span-6 text-sm leading-relaxed text-muted">{sv.short}</p>
                <span className="col-span-1 flex justify-end">
                  <ArrowUpRight className="size-4 text-ink/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze" />
                </span>
              </Link>
            ))}
          </div>

          <div className="-mx-5 mt-8 sm:hidden">
            <MobileSnapSlider
              label={`${s.title} services`}
              count={services.length}
              tone="light"
              nextLabels={services.map((sv) => sv.title)}
              swipeCue="Swipe services"
            >
              {services.map((sv) => (
                <Link
                  key={sv.slug}
                  href={`/services/${sv.slug}`}
                  className="w-[82vw] max-w-[380px] shrink-0 snap-start overflow-hidden rounded-2xl border border-ink/12 bg-ivory p-6"
                >
                  <span className="font-mono text-xs tracking-[0.2em] text-bronze">{sv.number}</span>
                  <h3 className="mt-3 font-serif text-2xl font-normal text-ink">{sv.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{sv.short}</p>
                </Link>
              ))}
            </MobileSnapSlider>
          </div>
        </div>
      </section>

      {work.length > 0 && (
        <section className="bg-ivory py-20 text-ink sm:py-24 lg:py-32">
          <div className="wrap">
            <div className="border-b border-ink/12 pb-6">
              <ChapterEyebrow index="03" label="Sample Projects" />
            </div>
            <div className="mt-12 grid gap-12 md:grid-cols-2">
              {work.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} aspect="aspect-[16/10]" />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-ink/12 bg-paper py-16 lg:py-20">
        <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-4">
          <span className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
            Other sectors
          </span>
          {others.map((o) => (
            <Link key={o.slug} href={`/sectors/${o.slug}`} className="font-serif text-2xl text-ink transition-colors hover:text-bronze">
              {o.title}
            </Link>
          ))}
        </div>
      </section>
      <FinalCTA />
    </div>
  );
}
