"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { ChapterEyebrow, EditorialLink } from "@/components/home/EditorialPrimitives";

/**
 * Chapter 05 â€” Closing Statement.
 * Full-bleed dark architectural transition with oversized SplitText statement,
 * subtle scroll-driven zoom-out, and measured pathways to collaborate.
 */
export function AboutClosing() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const headline = headlineRef.current;
      if (!section || !headline) return;

      if (prefersReducedMotion()) {
        gsap.set(headline, { visibility: "visible" });
        gsap.set("[data-closing-fade]", { opacity: 1, y: 0 });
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

            split = SplitText.create(headline, {
              type: "lines",
              mask: "lines",
              linesClass: "split-line",
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.lines, {
                  yPercent: isMobile ? 45 : 90,
                  opacity: 0,
                  duration: isMobile ? 0.65 : 1.15,
                  stagger: isMobile ? 0.06 : 0.1,
                  ease: isMobile ? "power3.out" : "power4.out",
                  scrollTrigger: {
                    trigger: headline,
                    start: isMobile ? "top 90%" : "top 82%",
                    once: true,
                  },
                });
              },
            });
            gsap.set(headline, { visibility: "visible" });

            if (!isMobile && bgRef.current) {
              gsap.fromTo(
                bgRef.current,
                { scale: 1.14, yPercent: -4 },
                {
                  scale: 1,
                  yPercent: 5,
                  ease: "none",
                  scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                },
              );
            }

            gsap.from("[data-closing-fade]", {
              y: isMobile ? 16 : 26,
              opacity: 0,
              duration: isMobile ? 0.55 : 0.95,
              stagger: isMobile ? 0.06 : 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: "[data-closing-actions]",
                start: isMobile ? "top 92%" : "top 86%",
                once: true,
              },
            });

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
      aria-labelledby="closing-heading"
      className="relative flex min-h-[88svh] flex-col justify-between overflow-hidden bg-ink py-24 text-ivory lg:py-36"
    >
      {/* Full-bleed Dusk Architectural Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div ref={bgRef} className="absolute inset-[-7%] will-change-transform">
          <Image
            src="/images/resort-dusk.webp"
            alt="Architectural pavilions and reflecting pool at dusk â€” visualisation"
            fill
            sizes="100vw"
            className="object-cover opacity-40"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#101010] via-[#101010]/70 to-[#101010]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101010]/90 via-[#101010]/55 to-[#101010]/80" />
      </div>

      {/* Top Datum */}
      <div className="wrap relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 pb-6">
          <ChapterEyebrow index="05" label="Closing Statement" tone="light" />
          <span className="font-mono text-xs tracking-[0.18em] text-stone/75 uppercase">
            One Vision Â· One Team Â· Complete Execution
          </span>
        </div>
      </div>

      {/* Oversized Editorial Message */}
      <div className="wrap relative z-10 my-auto py-16 lg:py-24">
        <div className="max-w-5xl">
          <h2
            ref={headlineRef}
            id="closing-heading"
            className="[.js_&]:invisible font-serif text-[clamp(2.25rem,5.4vw,4.85rem)] leading-[0.97] font-normal tracking-[-0.02em] text-ivory"
          >
            <span className="block">Meaningful Spaces</span>
            <span className="block">Begin With</span>
            <span className="block italic font-normal text-stone">
              One Unbroken Promise.
            </span>
          </h2>

          <p data-closing-fade className="lede mt-9 max-w-2xl text-stone">
            From the first site study to the final architectural detail, Studio R transforms ideas into enduring spaces â€” built with clarity, discipline, and care.
          </p>

          <div
            data-closing-actions
            data-closing-fade
            className="mt-12 flex flex-wrap items-center gap-8"
          >
            <Link
              href="/start-your-project"
              data-cursor="Start"
              className="group inline-flex items-center gap-3 rounded-xl border border-ivory bg-ivory px-7 py-4 text-xs font-semibold tracking-[0.16em] text-ink uppercase transition-colors duration-300 hover:border-stone hover:bg-stone"
            >
              <span>Start Your Project</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <EditorialLink href="/projects" tone="light">
              Explore Our Work
            </EditorialLink>
          </div>
        </div>
      </div>

      {/* Architectural Colophon */}
      <div className="wrap relative z-10">
        <div className="flex flex-col items-start justify-between gap-3 border-t border-ivory/15 pt-6 text-xs tracking-[0.18em] text-stone/70 uppercase sm:flex-row sm:items-center">
          <span className="font-mono text-bronze-soft">STUDIO R â€” FROM GROUND TO GRANDEUR</span>
          <span>Architecture Â· Planning Â· Civil Construction Â· Interiors Â· Landscape Â· MEP</span>
        </div>
      </div>
    </section>
  );
}
