"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { RevealText } from "@/components/animations/RevealText";
import { ChapterEyebrow, EditorialLink } from "@/components/home/EditorialPrimitives";
import { MobileSnapSlider } from "@/components/ui/MobileSnapSlider";
import { cn } from "@/lib/utils";

export function HomeServices() {
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const activeService = services[activeIdx] ?? services[0];

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.from("[data-service-row]", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-service-list]",
            start: "top 82%",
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
      aria-labelledby="services-heading"
      className="relative overflow-x-clip bg-ink py-24 text-ivory lg:py-36"
    >
      {/* Subtle ambient background shift on service hover */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeService.slug}
            initial={reducedMotion ? false : { opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.11, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={activeService.image}
              alt=""
              fill
              sizes="100vw"
              className="object-cover blur-[2px] grayscale-[25%]"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/75 to-ink" />
      </div>

      <div className="wrap relative z-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-ivory/15 pb-10 md:flex-row md:items-end">
          <div>
            <ChapterEyebrow index="02" label="Services" tone="light" />
            <RevealText
              as="h2"
              className="mt-6 font-serif text-[clamp(1.95rem,3.8vw,3.35rem)] leading-[1.03] font-normal tracking-[-0.014em] text-ivory"
            >
              <span id="services-heading">
                Six Disciplines.{" "}
                <span className="italic font-normal text-stone">One Execution.</span>
              </span>
            </RevealText>
          </div>
          <EditorialLink href="/services" tone="light">
            Explore All Services
          </EditorialLink>
        </div>

        {/* Desktop Interactive Split Showcase */}
        <div className="mt-12 hidden gap-14 lg:grid lg:grid-cols-12">
          {/* Full-width Interactive Service List */}
          <div data-service-list className="lg:col-span-7">
            <ul className="divide-y divide-ivory/12 border-b border-ivory/12">
              {services.map((service, index) => {
                const isActive = index === activeIdx;
                return (
                  <li key={service.slug} data-service-row>
                    <Link
                      href={`/services/${service.slug}`}
                      data-cursor="Service"
                      onMouseEnter={() => setActiveIdx(index)}
                      onFocus={() => setActiveIdx(index)}
                      className="group relative block py-8 transition-colors duration-300"
                    >
                      {/* Animated active bottom line */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-px origin-left bg-stone transition-transform duration-500 ease-[var(--ease-architect)]",
                          isActive ? "scale-x-100" : "scale-x-0",
                        )}
                      />

                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-7">
                          <span
                            className={cn(
                              "font-mono text-sm tracking-[0.2em] transition-colors duration-300",
                              isActive ? "text-bronze-soft" : "text-stone/50",
                            )}
                          >
                            {service.number}
                          </span>
                          <div>
                            <h3
                              className={cn(
                                "font-serif text-[clamp(1.65rem,3.1vw,2.65rem)] leading-[1.1] font-normal transition-all duration-300",
                                isActive ? "translate-x-2 text-ivory" : "text-ivory/70 group-hover:text-ivory",
                              )}
                            >
                              {service.title}
                            </h3>
                            <p
                              className={cn(
                                "mt-2 max-w-xl text-sm leading-relaxed transition-colors duration-300",
                                isActive ? "text-stone" : "text-ivory/45 group-hover:text-ivory/70",
                              )}
                            >
                              {service.short}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300",
                            isActive
                              ? "border-stone bg-ivory text-ink"
                              : "border-ivory/15 text-ivory/50 group-hover:border-ivory/40 group-hover:text-ivory",
                          )}
                        >
                          <ArrowUpRight
                            className={cn(
                              "size-4 transition-transform duration-300",
                              isActive && "translate-x-0.5 -translate-y-0.5",
                            )}
                          />
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Desktop Sticky Architectural Preview Plate */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ivory/12 bg-charcoal">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.slug}
                    initial={reducedMotion ? false : { opacity: 0, clipPath: "inset(8% 0% 0% 0%)", scale: 1.07 }}
                    animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeService.image}
                      alt={`${activeService.title} â€” visualisation`}
                      fill
                      sizes="38vw"
                      className="grade object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 z-10 p-7">
                  <div className="flex items-center justify-between border-b border-ivory/15 pb-3">
                    <span className="font-mono text-xs tracking-[0.2em] text-bronze-soft">
                      DISCIPLINE {activeService.number} / 06
                    </span>
                    <span className="text-[0.68rem] tracking-[0.14em] text-stone/80 uppercase">
                      Visualisation
                    </span>
                  </div>
                  <p className="mt-4 font-serif text-2xl text-ivory">{activeService.title}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {activeService.capabilities.slice(0, 3).map((cap) => (
                      <li
                        key={cap}
                        className="rounded-lg border border-ivory/15 bg-ink/60 px-2.5 py-1 text-[0.72rem] text-stone backdrop-blur-sm"
                      >
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Horizontal Swipeable Services Slider */}
      <div className="relative z-10 mt-8 lg:hidden">
        <MobileSnapSlider
          label="Studio R services"
          count={services.length}
          tone="dark"
          nextLabels={services.map((s) => s.title)}
          swipeCue="Swipe services"
          onActiveChange={setActiveIdx}
        >
          {services.map((service, index) => {
            const isActive = index === activeIdx;
            return (
              <article
                key={service.slug}
                className={cn(
                  "w-[84vw] max-w-[460px] shrink-0 snap-start overflow-hidden rounded-2xl border bg-charcoal/85 backdrop-blur-sm transition-[transform,opacity,border-color] duration-500 ease-[var(--ease-out-soft)] sm:w-[68vw]",
                  isActive
                    ? "scale-100 border-ivory/25 opacity-100"
                    : "scale-[0.97] border-ivory/10 opacity-80",
                )}
              >
                <Link href={`/services/${service.slug}`} className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                    <Image
                      src={service.image}
                      alt={`${service.title} â€” visualisation`}
                      fill
                      sizes="86vw"
                      className={cn(
                        "grade object-cover transition-transform duration-700 ease-[var(--ease-out-soft)]",
                        isActive ? "scale-100" : "scale-[1.04]",
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2.5">
                      <span className="rounded-lg border border-white/20 bg-ink/75 px-2.5 py-1 font-mono text-xs tracking-[0.18em] text-bronze-soft backdrop-blur-sm">
                        {service.number} / 06
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-xl border border-ivory/30 bg-ink/70 text-ivory backdrop-blur-sm"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-serif text-2xl leading-tight text-ivory sm:text-[1.75rem]">
                      {service.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone">
                      {service.short}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {service.capabilities.slice(0, 3).map((cap) => (
                        <li
                          key={cap}
                          className="rounded-lg border border-ivory/15 bg-ink/50 px-2.5 py-1 text-[0.7rem] text-stone/90"
                        >
                          {cap}
                        </li>
                      ))}
                    </ul>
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
