"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { RevealText } from "@/components/animations/RevealText";
import { DrawLines } from "@/components/animations/DrawLines";
import { ChapterEyebrow, ClipFrame, EditorialLink } from "@/components/home/EditorialPrimitives";

const METRICS = [
  { value: "06", label: "Integrated disciplines" },
  { value: "07", label: "Delivery stages" },
  { value: "01", label: "Accountable studio" },
];

export function HomeAbout() {
  const sectionRef = useRef<HTMLElement>(null);
  const insetRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap.from("[data-about-fade]", {
          y: 28,
          opacity: 0,
          duration: 1.0,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-about-copy]",
            start: "top 84%",
            once: true,
          },
        });

        if (insetRef.current) {
          gsap.fromTo(
            insetRef.current,
            { y: 36 },
            {
              y: -36,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      });

      mm.add("(max-width: 767px)", () => {
        gsap.from("[data-about-fade]", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-about-copy]",
            start: "top 90%",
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
      aria-labelledby="about-heading"
      className="relative bg-ivory pt-24 pb-28 text-ink lg:pt-36 lg:pb-40"
    >
      {/* Subtle architectural coordinate rule */}
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-6">
          <ChapterEyebrow index="01" label="About Studio R." />
          <span className="text-xs font-medium tracking-[0.14em] text-muted uppercase">
            From Ground to Grandeur
          </span>
        </div>

        {/* Oversized Editorial Headline */}
        <div className="mt-12 lg:mt-16">
          <RevealText
            as="h2"
            className="font-serif text-[clamp(2.1rem,4.6vw,4.1rem)] leading-[1.01] font-normal tracking-[-0.018em] text-ink"
          >
            <span id="about-heading" className="block">
              More Than Design.
            </span>
            <span className="mt-1 block italic font-normal text-charcoal">
              A Complete Building Experience.
            </span>
          </RevealText>
        </div>

        {/* Asymmetric Editorial Split */}
        <div className="mt-14 grid items-start gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div data-about-copy className="flex flex-col lg:col-span-5 lg:pt-6">
            <p data-about-fade className="lede max-w-md text-body">
              Studio R is an integrated architecture, construction, interiors and design-build practice working across India. One brief, one coordinated team â€” from site feasibility to final handover.
            </p>
            <p data-about-fade className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted">
              By resolving structure, services, joinery and site sequencing under a single point of accountability, what is drawn in the studio is built without compromise on site.
            </p>

            {/* Minimalist Architectural Datum */}
            <dl
              data-about-fade
              className="mt-10 grid grid-cols-3 gap-3 border-y border-ink/12 py-6 sm:mt-12 sm:gap-6"
            >
              {METRICS.map((m) => (
                <div key={m.label}>
                  <dt className="font-serif text-2xl font-normal text-ink sm:text-4xl">{m.value}</dt>
                  <dd className="mt-1.5 text-[0.7rem] leading-snug tracking-wide text-muted uppercase sm:text-xs">{m.label}</dd>
                </div>
              ))}
            </dl>

            <div data-about-fade className="mt-10 flex items-center justify-between gap-6">
              <EditorialLink href="/about" tone="dark">
                Discover Studio R
              </EditorialLink>
            </div>

            {/* Subtle architectural elevation drawing */}
            <div data-about-fade className="mt-14 hidden opacity-65 lg:block" aria-hidden="true">
              <DrawLines variant="elevation" className="w-full max-w-sm text-bronze/70" />
            </div>
          </div>

          {/* Right Asymmetric Dual-Image Composition */}
          <div className="relative lg:col-span-6 lg:col-start-7">
            <div className="relative ml-auto w-full lg:w-[92%]">
              <ClipFrame
                src="/images/interior-warm.png
"
                alt="Timber-lined architectural interior living pavilion â€” visualisation"
                className="aspect-[4/5] w-full"
                sizes="(min-width: 1024px) 44vw, 100vw"
                from="bottom"
                parallax={12}
                badge="Visualisation"
              />
            </div>

            {/* Overlapping architectural detail plate with differential parallax */}
            <div
              ref={insetRef}
              className="relative z-10 mt-6 w-[72%] overflow-hidden rounded-2xl border-4 border-ivory bg-sand shadow-[0_30px_60px_-30px_rgba(16,16,16,0.45)] sm:w-56 md:absolute md:-bottom-12 md:-left-10 md:mt-0 lg:w-64"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/stone-detail.png
"
                  alt="Architectural stonework and material junction â€” visualisation"
                  fill
                  sizes="(min-width: 768px) 260px, 70vw"
                  className="grade object-cover"
                />
              </div>
              <div className="bg-ivory px-3.5 py-3">
                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-bronze uppercase">
                  One Vision Â· One Team
                </p>
                <p className="mt-0.5 font-serif text-base text-ink">
                  Drawn and built as one discipline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
