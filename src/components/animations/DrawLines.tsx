"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Architectural line drawing: an elevation/section diagram whose strokes draw
 * themselves on scroll. Purely decorative.
 */
export function DrawLines({ className, variant = "elevation" }: { className?: string; variant?: "elevation" | "plan" }) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const paths = ref.current.querySelectorAll<SVGGeometryElement>("[data-draw]");
      paths.forEach((p) => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = prefersReducedMotion() ? "0" : `${len}`;
      });
      if (prefersReducedMotion()) return;
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 2.4,
        ease: "power2.inOut",
        stagger: 0.04,
        scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
      });
    },
    { scope: ref },
  );

  if (variant === "plan") {
    return (
      <svg ref={ref} viewBox="0 0 400 300" fill="none" className={cn("text-bronze", className)} aria-hidden>
        <rect data-draw x="20" y="20" width="360" height="260" stroke="currentColor" strokeWidth="1" />
        <rect data-draw x="20" y="20" width="140" height="120" stroke="currentColor" strokeWidth="0.6" />
        <rect data-draw x="160" y="20" width="220" height="80" stroke="currentColor" strokeWidth="0.6" />
        <rect data-draw x="200" y="140" width="140" height="100" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 4" />
        <path data-draw d="M20 200 H160 V280" stroke="currentColor" strokeWidth="0.6" />
        <path data-draw d="M90 140 A 30 30 0 0 1 120 170" stroke="currentColor" strokeWidth="0.5" />
        <path data-draw d="M0 150 H400 M200 0 V300" stroke="currentColor" strokeWidth="0.3" opacity="0.5" />
        <circle data-draw cx="270" cy="190" r="28" stroke="currentColor" strokeWidth="0.5" />
      </svg>
    );
  }

  return (
    <svg ref={ref} viewBox="0 0 600 300" fill="none" className={cn("text-bronze", className)} aria-hidden>
      <path data-draw d="M0 280 H600" stroke="currentColor" strokeWidth="1" />
      <path data-draw d="M60 280 V170 H340 V280" stroke="currentColor" strokeWidth="0.8" />
      <path data-draw d="M40 170 H420 V110 H40 Z" stroke="currentColor" strokeWidth="0.8" />
      <path data-draw d="M30 110 H430" stroke="currentColor" strokeWidth="1.2" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} data-draw d={`M${80 + i * 34} 280 V175`} stroke="currentColor" strokeWidth="0.4" opacity="0.7" />
      ))}
      <path data-draw d="M110 160 H360 V125 H110 Z" stroke="currentColor" strokeWidth="0.5" />
      <path data-draw d="M460 280 V60 H560 V280" stroke="currentColor" strokeWidth="0.8" />
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={`f${i}`} data-draw d={`M${468 + i * 9.5} 70 V275`} stroke="currentColor" strokeWidth="0.35" opacity="0.6" />
      ))}
      <path data-draw d="M0 292 H600" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 6" />
    </svg>
  );
}
