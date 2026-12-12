"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { RevealText } from "@/components/animations/RevealText";
import { ChapterEyebrow, EditorialLink } from "@/components/home/EditorialPrimitives";
import { cn, whatsappLink } from "@/lib/utils";

const SCOPE_OPTIONS = [
  "Residential",
  "Commercial",
  "Hospitality",
  "Interiors",
  "Full Design-Build",
] as const;

export function HomeContact() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [selectedScope, setSelectedScope] = useState<string>("Full Design-Build");
  const [city, setCity] = useState("");

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        if (bgRef.current) {
          gsap.fromTo(
            bgRef.current,
            { yPercent: -6, scale: 1.08 },
            {
              yPercent: 6,
              scale: 1,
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

        gsap.from("[data-contact-fade]", {
          y: 28,
          opacity: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.from("[data-contact-fade]", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const whatsappMessage = `Hello Studio R, I'd like to discuss a ${selectedScope} project${
    city.trim() ? ` in ${city.trim()}` : ""
  }.`;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-ink pt-28 pb-16 text-ivory lg:pt-40 lg:pb-20"
    >
      {/* Dark Cinematic Architectural Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div ref={bgRef} className="absolute inset-[-8%] will-change-transform">
          <Image
            src="/images/tower-dusk.png
"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/75 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/85" />
      </div>

      <div className="wrap relative z-10">
        <div className="border-b border-ivory/15 pb-6">
          <ChapterEyebrow index="06" label="Start a Project" tone="light" />
        </div>

        <div className="mt-12 grid items-end gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Oversized Headline & Primary Contact Links */}
          <div className="lg:col-span-7">
            <RevealText
              as="h2"
              className="font-serif text-[clamp(2.1rem,4.6vw,4.25rem)] leading-[1.0] font-normal tracking-[-0.018em] text-ivory"
            >
              <span id="contact-heading">
                Let&apos;s Build Something{" "}
                <span className="italic font-normal text-stone">Exceptional.</span>
              </span>
            </RevealText>

            <p data-contact-fade className="lede mt-7 max-w-xl text-stone">
              Share your site, ambition, and timeline. Our architects and project leads respond with clear next steps â€” whether you need full design-build delivery or a single discipline.
            </p>

            <div data-contact-fade className="mt-10 flex flex-wrap items-center gap-8">
              <EditorialLink href="/contact" tone="light">
                Start a Conversation
              </EditorialLink>

              <Link
                href="/start-your-project"
                className="group inline-flex items-center gap-2 rounded-xl border border-ivory/25 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-ink"
              >
                Project Brief Form
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Direct Channels */}
            <div
              data-contact-fade
              className="mt-14 grid gap-6 border-t border-ivory/15 pt-8 sm:grid-cols-3"
            >
              <a
                href={whatsappLink(site.whatsapp, whatsappMessage)}
                target="_blank"
                rel="noreferrer"
                data-cursor="Chat"
                className="group flex items-start gap-3 text-ivory/85 transition-colors hover:text-ivory"
              >
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-bronze-soft" />
                <div>
                  <span className="block text-[0.7rem] font-semibold tracking-[0.16em] text-stone/70 uppercase">
                    WhatsApp
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium">
                    Direct studio chat
                    <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>

              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="group flex items-start gap-3 text-ivory/85 transition-colors hover:text-ivory"
              >
                <Phone className="mt-0.5 size-4 shrink-0 text-bronze-soft" />
                <div>
                  <span className="block text-[0.7rem] font-semibold tracking-[0.16em] text-stone/70 uppercase">
                    Telephone
                  </span>
                  <span className="mt-1 block text-sm font-medium">{site.phone}</span>
                </div>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="group flex items-start gap-3 text-ivory/85 transition-colors hover:text-ivory"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-bronze-soft" />
                <div>
                  <span className="block text-[0.7rem] font-semibold tracking-[0.16em] text-stone/70 uppercase">
                    Email
                  </span>
                  <span className="mt-1 block text-sm font-medium">{site.email}</span>
                </div>
              </a>
            </div>
          </div>

          {/* Interactive Architectural Enquiry Preview */}
          <div data-contact-fade className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-stone/20 bg-charcoal/80 p-5 backdrop-blur-md sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory/12 pb-4">
                <span className="font-mono text-xs tracking-[0.18em] text-bronze-soft uppercase">
                  Quick Enquiry Preview
                </span>
                <span className="text-[0.7rem] tracking-[0.14em] text-stone/70 uppercase">
                  {site.hours}
                </span>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-stone uppercase">
                  1. Project Focus
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SCOPE_OPTIONS.map((option) => {
                    const active = selectedScope === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedScope(option)}
                        className={cn(
                          "min-h-10 rounded-lg border px-3 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200",
                          active
                            ? "border-ivory bg-ivory text-ink"
                            : "border-ivory/20 bg-ink/40 text-stone hover:border-stone/60 hover:text-ivory",
                        )}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="home-contact-city"
                  className="block text-xs font-semibold tracking-[0.14em] text-stone uppercase"
                >
                  2. Site City (Optional)
                </label>
                <input
                  id="home-contact-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Hyderabad, Bengaluru, Mumbai"
                  className="mt-2.5 w-full border-b border-ivory/25 bg-transparent py-2.5 text-sm text-ivory placeholder:text-stone/45 focus:border-stone focus:outline-none"
                />
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex flex-1 items-center justify-between rounded-xl bg-ivory px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:bg-stone"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <a
                  href={whatsappLink(site.whatsapp, whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone/35 px-4 py-3.5 text-xs font-semibold tracking-[0.14em] text-ivory uppercase transition-colors hover:border-ivory hover:bg-ivory/10"
                >
                  <MessageCircle className="size-4 text-bronze-soft" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Sophisticated Transition Bar into Footer */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-ivory/12 pt-8 text-xs tracking-[0.16em] text-stone/60 uppercase sm:flex-row sm:items-center">
          <span>STUDIO R. â€” Integrated Design-Build</span>
          <span>Architecture Â· Civil Construction Â· Interiors Â· Landscape Â· MEP</span>
        </div>
      </div>
    </section>
  );
}
