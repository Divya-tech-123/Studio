"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ABOUT_MANIFESTO_LINES, PHILOSOPHY_CONVICTIONS } from "@/data/about";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { RevealText } from "@/components/animations/RevealText";
import { ChapterEyebrow, ClipFrame } from "@/components/home/EditorialPrimitives";

/**
 * Chapter 02 â€” Our Philosophy.
 * Asymmetric editorial layout pairing progressive scroll-revealed manifesto text
 * with parallax architectural plates and a hairline typographic index of convictions.
 */
export function AboutPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const offsetPlateRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const manifesto = manifestoRef.current;
      if (!section || !manifesto) return;

      if (prefersReducedMotion()) {
        gsap.set("[data-philosophy-fade]", { opacity: 1, y: 0 });
        return;
      }

      let split: SplitText | null = null;
      const mm = gsap.matchMedia();

      const setup = () => {
        mm.add("(min-width: 768px)", () => {
          split = SplitText.create(manifesto, {
            type: "words",
            autoSplit: true,
            onSplit(self) {
              return gsap.fromTo(
                self.words,
                { opacity: 0.2 },
                {
                  opacity: 1,
                  stagger: 0.08,
                  ease: "none",
                  scrollTrigger: {
                    trigger: manifesto,
                    start: "top 78%",
                    end: "bottom 48%",
                    scrub: 0.5,
                  },
                },
              );
            },
          });

          if (offsetPlateRef.current) {
            gsap.fromTo(
              offsetPlateRef.current,
              { y: 40 },
              {
                y: -40,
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

          gsap.from("[data-conviction-row]", {
            y: 24,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-conviction-list]",
              start: "top 82%",
              once: true,
            },
          });

          return () => {
            split?.revert();
            split = null;
          };
        });

        mm.add("(max-width: 767px)", () => {
          gsap.from("[data-manifesto-line]", {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: manifesto,
              start: "top 88%",
              once: true,
            },
          });

          if (offsetPlateRef.current) {
            gsap.fromTo(
              offsetPlateRef.current,
              { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.3 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.65,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: offsetPlateRef.current,
                  start: "top 90%",
                  once: true,
                },
              },
            );
          }

          gsap.from("[data-conviction-row]", {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-conviction-list]",
              start: "top 90%",
              once: true,
            },
          });
        });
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
      aria-labelledby="philosophy-heading"
      className="relative bg-ivory py-28 text-ink lg:py-44"
    >
      <div className="wrap">
        {/* Chapter Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-6">
          <ChapterEyebrow index="02" label="Our Philosophy" />
          <span className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
            Intent Meets Execution
          </span>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="mt-14 grid items-start gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Thesis & Progressive Scroll Reveal */}
          <div className="lg:col-span-6 lg:pr-6">
            <RevealText
              as="h2"
              className="font-serif text-[clamp(2.1rem,4.2vw,3.75rem)] leading-[1.02] font-normal tracking-[-0.015em] text-ink"
            >
              <span id="philosophy-heading">
                Built to Close the Divide Between{" "}
                <span className="italic font-normal text-charcoal">Drawing and Building.</span>
              </span>
            </RevealText>

            {/* Progressive Scroll-Revealed Manifesto */}
            <div ref={manifestoRef} className="mt-12 space-y-6 lg:mt-16">
              {ABOUT_MANIFESTO_LINES.map((line) => (
                <p
                  key={line}
                  data-manifesto-line
                  className="font-serif text-[clamp(1.45rem,2.3vw,2.05rem)] leading-[1.32] font-normal text-ink"
                >
                  {line}
                </p>
              ))}
            </div>

            <p
              data-philosophy-fade
              className="mt-10 max-w-lg text-[0.98rem] leading-relaxed text-body/85"
            >
              We work across residential, commercial, hospitality, healthcare, institutional, and industrial spaces throughout India. Some clients commission the complete design-build journey; others bring us in for a single discipline. Either way, they partner with one team that stands behind every decision.
            </p>
          </div>

          {/* Right Asymmetric Layered Photography */}
          <div className="relative lg:col-span-5 lg:col-start-8">
            <div className="relative ml-auto w-full lg:w-[92%]">
              <ClipFrame
                src="/images/interior-warm.png
"
                alt="Timber-lined living pavilion shaped by daylight â€” visualisation"
                className="aspect-[4/5] w-full"
                sizes="(min-width: 1024px) 38vw, 100vw"
                from="bottom"
                parallax={12}
                badge="Visualisation"
              />
            </div>

            <div
              ref={offsetPlateRef}
              className="relative z-10 mt-8 w-[82%] overflow-hidden rounded-2xl border border-ink/15 bg-paper shadow-[0_30px_60px_-35px_rgba(16,16,16,0.35)] sm:w-80 md:-mt-16 md:-ml-14 lg:w-[22rem]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/facade-fins.png
"
                  alt="Deep vertical concrete faÃ§ade fins designed for passive shading â€” visualisation"
                  fill
                  sizes="(min-width: 1024px) 360px, 82vw"
                  className="grade object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 px-4 py-3">
                <span className="font-mono text-[0.68rem] tracking-[0.16em] text-bronze uppercase">
                  Climate &amp; Form
                </span>
                <span className="text-xs text-muted">Shade before machines</span>
              </div>
            </div>
          </div>
        </div>

        {/* Typographic Editorial Index â€” Four Architectural Convictions */}
        <div className="mt-28 lg:mt-40">
          <div className="flex items-baseline justify-between border-b border-ink/15 pb-4">
            <span className="font-mono text-xs tracking-[0.18em] text-bronze uppercase">
              Studio Convictions
            </span>
            <span className="text-xs tracking-[0.14em] text-muted uppercase">
              Four Principles
            </span>
          </div>

          <ol data-conviction-list className="divide-y divide-ink/12 border-b border-ink/15">
            {PHILOSOPHY_CONVICTIONS.map((item) => (
              <motion.li
                key={item.number}
                data-conviction-row
                whileHover={reducedMotion ? undefined : { x: 6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group grid items-baseline gap-4 py-8 transition-colors duration-300 lg:grid-cols-12 lg:gap-8 lg:py-11"
              >
                <span className="font-mono text-xs tracking-[0.22em] text-bronze lg:col-span-1">
                  {item.number}
                </span>

                <h3 className="font-serif text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.08] font-normal text-ink transition-colors duration-300 group-hover:text-bronze lg:col-span-5">
                  {item.title}
                </h3>

                <p className="max-w-xl text-[0.98rem] leading-relaxed text-body/85 lg:col-span-6">
                  {item.statement}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
