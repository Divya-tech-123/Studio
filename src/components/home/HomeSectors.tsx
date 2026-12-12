"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { sectors } from "@/data/sectors";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { RevealText } from "@/components/animations/RevealText";
import { ChapterEyebrow, ClipFrame, EditorialLink } from "@/components/home/EditorialPrimitives";
import { MobileSnapSlider } from "@/components/ui/MobileSnapSlider";
import { cn } from "@/lib/utils";

/**
 * Deliberate asymmetric editorial grid configuration for the 6 sectors:
 * varied column spans, proportions, and staggered vertical offsets.
 */
const SECTOR_LAYOUT = [
  {
    colClass: "lg:col-span-7",
    aspectClass: "aspect-[16/10]",
    offsetClass: "",
    from: "bottom" as const,
    parallax: 10,
    sizes: "(min-width: 1024px) 56vw, 100vw",
  },
  {
    colClass: "lg:col-span-4 lg:col-start-9",
    aspectClass: "aspect-[3/4]",
    offsetClass: "lg:mt-20",
    from: "right" as const,
    parallax: 14,
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
  {
    colClass: "lg:col-span-4",
    aspectClass: "aspect-[3/4]",
    offsetClass: "lg:-mt-10",
    from: "bottom" as const,
    parallax: 12,
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
  {
    colClass: "lg:col-span-4",
    aspectClass: "aspect-[4/5]",
    offsetClass: "lg:mt-14",
    from: "left" as const,
    parallax: 8,
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
  {
    colClass: "lg:col-span-4",
    aspectClass: "aspect-[4/3]",
    offsetClass: "lg:-mt-2",
    from: "top" as const,
    parallax: 10,
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
  {
    colClass: "lg:col-span-9 lg:col-start-3",
    aspectClass: "aspect-[16/9] lg:aspect-[21/9]",
    offsetClass: "lg:mt-8",
    from: "bottom" as const,
    parallax: 10,
    sizes: "(min-width: 1024px) 72vw, 100vw",
  },
];

export function HomeSectors() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mobileActive, setMobileActive] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.from("[data-sector-meta]", {
          y: 20,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="sectors-heading"
      className="relative bg-ivory py-24 text-ink lg:py-36"
    >
      <div className="wrap">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-ink/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <ChapterEyebrow index="03" label="Sectors" />
            <RevealText
              as="h2"
              className="mt-6 font-serif text-[clamp(1.95rem,3.8vw,3.35rem)] leading-[1.03] font-normal tracking-[-0.014em] text-ink"
            >
              <span id="sectors-heading">
                Spaces Shaped{" "}
                <span className="italic font-normal text-charcoal">Around Purpose.</span>
              </span>
            </RevealText>
          </div>
          <EditorialLink href="/sectors" tone="dark">
            Explore All Sectors
          </EditorialLink>
        </div>

        {/* Desktop & Tablet Asymmetric Editorial Composition */}
        <div className="mt-14 hidden gap-x-8 gap-y-16 md:grid md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
          {sectors.map((sector, idx) => {
            const layout = SECTOR_LAYOUT[idx % SECTOR_LAYOUT.length];
            const indexNum = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={sector.slug}
                className={cn("group", layout.colClass, layout.offsetClass)}
              >
                <Link
                  href={`/sectors/${sector.slug}`}
                  data-cursor="Explore"
                  className="block"
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    <ClipFrame
                      src={sector.image}
                      alt={`${sector.title} architectural environment â€” visualisation`}
                      className={cn(layout.aspectClass, "w-full")}
                      imgClassName="transition-transform duration-[1100ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                      from={layout.from}
                      parallax={layout.parallax}
                      sizes={layout.sizes}
                      badge="Visualisation"
                    />
                    {/* Subtle hover frame rule */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-xl border border-ivory/0 transition-colors duration-500 group-hover:border-ivory/45"
                    />
                  </div>

                  {/* Category Typography & Metadata */}
                  <div
                    data-sector-meta
                    className="mt-5 flex items-start justify-between gap-4 border-t border-ink/12 pt-4 transition-colors duration-300 group-hover:border-bronze"
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs tracking-[0.18em] text-bronze">
                          {indexNum}
                        </span>
                        <h3 className="font-serif text-[clamp(1.7rem,2.6vw,2.45rem)] leading-[1.05] font-normal text-ink transition-colors duration-300 group-hover:text-bronze">
                          {sector.title}
                        </h3>
                      </div>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                        {sector.tagline}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl border border-ink/15 text-ink transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory"
                    >
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile Horizontal Storytelling Slider */}
      <div className="mt-10 md:hidden">
        <MobileSnapSlider
          label="Architectural sectors"
          count={sectors.length}
          tone="light"
          nextLabels={sectors.map((s) => s.title)}
          swipeCue="Swipe sectors"
          continuous
          speed={38}
          onActiveChange={setMobileActive}
        >
          {sectors.map((sector, idx) => {
            const indexNum = String(idx + 1).padStart(2, "0");
            const isActive = idx === mobileActive;

            return (
              <article
                key={sector.slug}
                className={cn(
                  "w-[86vw] max-w-[440px] shrink-0 snap-start transition-[transform,opacity] duration-500 ease-[var(--ease-out-soft)]",
                  isActive ? "scale-100 opacity-100" : "scale-[0.97] opacity-80",
                )}
              >
                <Link href={`/sectors/${sector.slug}`} className="group block">
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-sand">
                    <Image
                      src={sector.image}
                      alt={`${sector.title} architectural environment â€” visualisation`}
                      fill
                      sizes="88vw"
                      className={cn(
                        "grade object-cover transition-transform duration-700 ease-[var(--ease-out-soft)]",
                        isActive ? "scale-100" : "scale-[1.04]",
                      )}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                    <span className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-white/25 bg-ink/70 px-2.5 py-1 text-[0.68rem] font-medium tracking-[0.12em] text-ivory uppercase backdrop-blur-sm">
                      Visualisation
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4 border-t border-ink/15 pt-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs tracking-[0.18em] text-bronze">
                          {indexNum}
                        </span>
                        <h3 className="font-serif text-2xl leading-[1.08] font-normal text-ink">
                          {sector.title}
                        </h3>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                        {sector.tagline}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-ink/20 text-ink"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </MobileSnapSlider>
      </div>
    </section>
  );
}
