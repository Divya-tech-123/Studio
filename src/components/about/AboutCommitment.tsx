"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COMMITMENT_PILLARS } from "@/data/about";
import { services } from "@/data/services";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { RevealText } from "@/components/animations/RevealText";
import { ChapterEyebrow, EditorialLink } from "@/components/home/EditorialPrimitives";
import { cn } from "@/lib/utils";

/**
 * Chapter 04 â€” Our Commitment.
 * Combines #F5F3EE ivory material study gallery with a #C8C1B6 stone architectural
 * dossier band highlighting partner coordination and the six integrated disciplines.
 */
export function AboutCommitment() {
  const [activeId, setActiveId] = useState(COMMITMENT_PILLARS[0].id);
  const reducedMotion = useReducedMotion();

  const activePillar =
    COMMITMENT_PILLARS.find((p) => p.id === activeId) ?? COMMITMENT_PILLARS[0];

  return (
    <section aria-labelledby="commitment-heading" className="relative bg-ivory text-ink">
      {/* Upper Ivory Atelier Material & Detail Study */}
      <div className="wrap py-28 lg:py-40">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-6">
          <ChapterEyebrow index="04" label="Our Commitment" />
          <span className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
            Quality Â· Precision Â· Execution
          </span>
        </div>

        <div className="mt-14 grid items-start gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Left Interactive Architectural Craft Studies */}
          <div className="lg:col-span-5">
            <RevealText
              as="h2"
              className="font-serif text-[clamp(2.4rem,4.8vw,4.35rem)] leading-[1.01] font-normal tracking-[-0.015em] text-ink"
            >
              <span id="commitment-heading">
                Quality Is Decided Long Before{" "}
                <span className="italic font-normal text-charcoal">Handover.</span>
              </span>
            </RevealText>

            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-body/85">
              Thoughtful design means nothing if execution compromises the detail. We inspect structure, services, and finishes at full scale so the completed building honours the drawing.
            </p>

            {/* Hairline Craft Selector */}
            <div className="mt-12 divide-y divide-ink/12 border-y border-ink/15">
              {COMMITMENT_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveId(pillar.id)}
                    onMouseEnter={() => setActiveId(pillar.id)}
                    onFocus={() => setActiveId(pillar.id)}
                    className="group relative block w-full py-6 text-left transition-colors focus-visible:outline-offset-4"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-px origin-left bg-bronze transition-transform duration-500 ease-[var(--ease-architect)]",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            "font-mono text-xs tracking-[0.2em] transition-colors",
                            isActive ? "text-bronze" : "text-muted/60",
                          )}
                        >
                          {pillar.number}
                        </span>
                        <h3
                          className={cn(
                            "font-serif text-2xl transition-colors sm:text-[1.75rem]",
                            isActive ? "text-ink" : "text-ink/60 group-hover:text-ink",
                          )}
                        >
                          {pillar.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[0.68rem] tracking-[0.14em] text-muted uppercase">
                        {pillar.kicker}
                      </span>
                    </div>

                    <p
                      className={cn(
                        "mt-3 pl-8 text-sm leading-relaxed transition-colors duration-300",
                        isActive ? "text-body" : "text-muted/75",
                      )}
                    >
                      {pillar.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Architectural Material Plate & Contact Sheet */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="relative overflow-hidden rounded-2xl border border-ink/15 bg-sand">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={
                      reducedMotion
                        ? false
                        : { opacity: 0, clipPath: "inset(6% 0% 0% 0%)", scale: 1.06 }
                    }
                    animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activePillar.image}
                      alt={activePillar.alt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="grade object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-lg border border-white/25 bg-ink/70 px-2.5 py-1 text-[0.65rem] font-medium tracking-[0.14em] text-ivory uppercase backdrop-blur-sm">
                  Visualisation
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/12 bg-ivory px-5 py-4">
                <span className="font-mono text-xs tracking-[0.16em] text-bronze uppercase">
                  {activePillar.caption}
                </span>
                <span className="text-xs text-muted">{activePillar.kicker}</span>
              </div>
            </div>

            {/* Architectural Contact-Sheet Selector */}
            <div
              className="mt-4 grid grid-cols-3 gap-3"
              role="group"
              aria-label="Material detail plates"
            >
              {COMMITMENT_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveId(pillar.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative aspect-[16/10] overflow-hidden rounded-xl border transition-all duration-300",
                      isActive
                        ? "border-ink opacity-100"
                        : "border-ink/15 opacity-60 hover:opacity-95",
                    )}
                  >
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(min-width: 1024px) 15vw, 30vw"
                      className="grade object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-1.5 left-2 rounded-md bg-ink/75 px-1.5 py-0.5 font-mono text-[0.6rem] tracking-widest text-ivory">
                      {pillar.number}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lower #C8C1B6 Stone Architectural Dossier Band */}
      <div className="border-y border-ink/12 bg-stone py-24 text-ink lg:py-32">
        <div className="wrap">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.18em] text-charcoal uppercase">
                How We Work With Specialists
              </span>
              <h3 className="mt-5 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] font-normal text-ink">
                Our team leads. Specialists join the team.
              </h3>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-charcoal/90">
                Studio R leads architecture, interiors, design coordination, and site management. For specialist scopes â€” structural and MEP consultancy, glazing systems, natural stonework, and landscape installation â€” we engage vetted partners and manage them under our programme, quality standards, and accountability.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-8">
                <EditorialLink href="/services" tone="dark">
                  Explore Services
                </EditorialLink>
                <EditorialLink href="/process" tone="dark">
                  View Seven-Stage Process
                </EditorialLink>
              </div>
            </div>

            {/* Six Integrated Disciplines Index */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="flex items-baseline justify-between border-b border-ink/20 pb-3">
                <span className="font-mono text-xs tracking-[0.18em] text-charcoal uppercase">
                  Six Disciplines Â· One Practice
                </span>
                <span className="text-xs text-charcoal/75">India-wide delivery</span>
              </div>

              <ul className="divide-y divide-ink/15 border-b border-ink/20">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      data-cursor="Service"
                      className="group flex items-center justify-between gap-4 py-4 transition-colors"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tracking-[0.18em] text-charcoal/70 group-hover:text-ink">
                          {service.number}
                        </span>
                        <span className="font-serif text-xl font-normal text-ink transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl">
                          {service.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-charcoal/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
