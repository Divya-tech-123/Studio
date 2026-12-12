"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Direction the architectural mask opens from. */
  from?: "bottom" | "left" | "right" | "top";
  /** Parallax travel in percent (0 disables). */
  parallax?: number;
  /** Small caption marking procedural renders honestly. */
  label?: string;
}

const clipFrom = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

export function RevealImage({ src, alt, className, imgClassName, sizes = "100vw", priority, from = "bottom", parallax = 8, label }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !wrap.current || !inner.current) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          wrap.current,
          { clipPath: clipFrom[from] },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: { trigger: wrap.current, start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          inner.current,
          { scale: 1.18 },
          { scale: 1, duration: 2, ease: "expo.out", scrollTrigger: { trigger: wrap.current, start: "top 85%", once: true } },
        );
        if (parallax) {
          gsap.fromTo(
            inner.current,
            { yPercent: -parallax / 2 },
            { yPercent: parallax / 2, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          wrap.current,
          { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.2 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: wrap.current, start: "top 90%", once: true },
          },
        );
        gsap.fromTo(
          inner.current,
          { scale: 1.06 },
          { scale: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: wrap.current, start: "top 90%", once: true } },
        );
      });

      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={cn("relative overflow-hidden rounded-2xl bg-sand", className)}>
      <div ref={inner} className="absolute inset-[-6%] will-change-transform">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("grade object-cover", imgClassName)} />
      </div>
      {label && (
        <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-medium text-muted">
          {label}
        </span>
      )}
    </div>
  );
}
