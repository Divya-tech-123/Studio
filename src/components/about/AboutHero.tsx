"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowDown, ChevronRight } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { ChapterEyebrow } from "@/components/home/EditorialPrimitives";

/**
 * Chapter 01 â€” Opening Statement.
 * Full-viewport dark architectural opening with masked SplitText headline,
 * layered architectural photography, and scroll-driven scale/parallax.
 */
export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const insetPlateRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const titleEl = titleRef.current;
      if (!section || !titleEl) return;

      if (prefersReducedMotion()) {
        gsap.set(titleEl, { visibility: "visible" });
        gsap.set("[data-hero-fade]", { opacity: 1, y: 0 });
        if (insetPlateRef.current) {
          gsap.set(insetPlateRef.current, { clipPath: "inset(0% 0% 0% 0%)" });
        }
        return;
      }

      let split: SplitText | null = null;
      const mm = gsap.matchMedia();

      const setup = () => {
        mm.add(
          {
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)",
          },
          (context) => {
            const { isMobile } = context.conditions ?? {};

            split = SplitText.create(titleEl, {
              type: "lines",
              mask: "lines",
              linesClass: "split-line",
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.lines, {
                  yPercent: isMobile ? 55 : 105,
                  opacity: 0,
                  duration: isMobile ? 0.65 : 1.15,
                  stagger: isMobile ? 0.06 : 0.11,
                  ease: isMobile ? "power3.out" : "power4.out",
                  delay: isMobile ? 0.06 : 0.12,
                });
              },
            });
            gsap.set(titleEl, { visibility: "visible" });

            gsap.from("[data-hero-fade]", {
              y: isMobile ? 16 : 24,
              opacity: 0,
              duration: isMobile ? 0.6 : 1.0,
              stagger: isMobile ? 0.06 : 0.1,
              ease: "power3.out",
              delay: isMobile ? 0.18 : 0.38,
            });

            if (!isMobile) {
              if (insetPlateRef.current) {
                gsap.fromTo(
                  insetPlateRef.current,
                  { y: 24 },
                  {
                    y: -36,
                    ease: "none",
                    scrollTrigger: {
                      trigger: section,
                      start: "top top",
                      end: "bottom top",
                      scrub: true,
                    },
                  },
                );
                gsap.fromTo(
                  insetPlateRef.current,
                  { clipPath: "inset(100% 0% 0% 0%)" },
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    duration: 1.5,
                    ease: "expo.inOut",
                    delay: 0.28,
                  },
                );
              }

              if (backdropRef.current) {
                gsap.fromTo(
                  backdropRef.current,
                  { scale: 1.1, yPercent: -2 },
                  {
                    scale: 1,
                    yPercent: 7,
                    ease: "none",
                    scrollTrigger: {
                      trigger: section,
                      start: "top top",
                      end: "bottom top",
                      scrub: true,
                    },
                  },
                );
              }

              gsap.to("[data-hero-cue]", {
                opacity: 0,
                y: 8,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top top",
                  end: "+=220",
                  scrub: true,
                },
              });
            }

            return () => {
              split?.revert();
              split = null;
            };
          },
        );
      };

      if (document.fonts?.status === "loaded") setup();
      else document.fonts.ready.then(setup);

      return () => {
        mm.revert();
        split?.revert();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-opening-title"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-ink pt-[4.5rem] text-ivory"
    >
      {/* Full-screen architectural photography with scroll scaling */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div ref={backdropRef} className="absolute inset-[-6%] will-change-transform">
          <Image
            src="/images/hero-villa-dusk.webp"
            alt="Cantilevered concrete and glass residence at dusk â€” visualisation"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover opacity-55"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/78 to-[#101010]/35" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#101010]/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#101010] via-[#101010]/45 to-transparent" />
      </div>

      {/* Top Architectural Datum & Breadcrumb */}
      <div className="wrap relative z-10 pt-8 lg:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 pb-5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs tracking-[0.14em] text-stone/80 uppercase">
            <Link href="/" className="transition-colors hover:text-ivory">
              Home
            </Link>
            <ChevronRight className="size-3 text-stone/50" aria-hidden="true" />
            <span className="text-ivory" aria-current="page">
              About
            </span>
          </nav>

          <ChapterEyebrow index="01" label="Studio R Â· India" tone="light" />

          <span className="hidden text-xs font-medium tracking-[0.16em] text-stone/75 uppercase md:inline">
            From Ground to Grandeur
          </span>
        </div>
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <div className="wrap relative z-10 my-auto py-14 lg:py-20">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p
              data-hero-fade
              className="mb-6 font-mono text-xs tracking-[0.2em] text-bronze-soft uppercase"
            >
              Integrated Design-Build Practice
            </p>

            <h1
              ref={titleRef}
              id="about-opening-title"
              className="[.js_&]:invisible font-serif text-[clamp(2.4rem,5.8vw,5.15rem)] leading-[0.96] font-normal tracking-[-0.02em] text-ivory"
            >
              <span className="block">One Vision.</span>
              <span className="block">From Ground</span>
              <span className="block italic font-normal text-stone">to Grandeur.</span>
            </h1>

            <p data-hero-fade className="lede mt-8 max-w-xl text-ivory/85">
              Studio R brings architecture, planning, civil construction, interiors, landscape, and MEP engineering together inside a single practice â€” transforming ideas into meaningful spaces across India.
            </p>
          </div>

          {/* Secondary Architectural Composition Plate */}
          <div className="hidden lg:col-span-3 lg:col-start-10 lg:block">
            <div
              ref={insetPlateRef}
              className="relative overflow-hidden rounded-2xl border border-ivory/20 bg-charcoal will-change-transform"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src="/images/stair-light.webp"
                  alt="Daylit architectural staircase and concrete threshold â€” visualisation"
                  fill
                  sizes="24vw"
                  className="grade object-cover"
                />
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-white/25 bg-ink/70 px-2.5 py-1 text-[0.65rem] font-medium tracking-[0.14em] text-ivory uppercase backdrop-blur-sm">
                  Visualisation
                </span>
              </div>
              <div className="border-t border-ivory/15 bg-ink/90 px-4 py-3.5">
                <p className="font-mono text-[0.68rem] tracking-[0.18em] text-bronze-soft uppercase">
                  One Team Â· Complete Execution
                </p>
                <p className="mt-1 font-serif text-base text-ivory">
                  Architecture to site handover, unified.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Prompt */}
      <div className="wrap relative z-10 pb-8 lg:pb-10">
        <div className="flex items-center justify-between border-t border-ivory/12 pt-5">
          <span className="font-mono text-[0.7rem] tracking-[0.18em] text-stone/70 uppercase">
            01 / 05 â€” Opening Statement
          </span>
          <span
            data-hero-cue
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-stone uppercase"
          >
            <span>Scroll to enter the studio</span>
            <ArrowDown className="size-3.5 text-bronze-soft" aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}
