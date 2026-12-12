"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Subtle architectural pointer follower for fine-pointer desktop devices.
 * Reads `data-cursor` attributes inside `[data-editorial-root]` to display
 * contextual interaction cues without interfering with native pointer events.
 */
export function EditorialCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [active, setActive] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync media preference on mount
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;
    const el = cursorRef.current;

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const root = target?.closest("[data-editorial-root]");
      if (!root) {
        setActive(false);
        setLabel("");
        return;
      }

      setActive(true);
      const cursorZone = target?.closest<HTMLElement>("[data-cursor]");
      setLabel(cursorZone?.dataset.cursor ?? "");
    };

    const onLeave = () => {
      setActive(false);
      setLabel("");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300",
        active ? "opacity-100" : "opacity-0",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full border transition-all duration-300 ease-[var(--ease-out-soft)]",
          label
            ? "h-11 min-w-[5.25rem] border-stone/60 bg-ink/90 px-4 text-[0.7rem] font-semibold tracking-[0.14em] text-ivory uppercase shadow-[0_12px_30px_-10px_rgba(16,16,16,0.65)] backdrop-blur-md"
            : "size-3 border-bronze/80 bg-bronze/25",
        )}
      >
        {label && <span>{label}</span>}
      </div>
    </div>
  );
}

/**
 * Animated editorial link with sweeping hairline underline and kinetic arrow.
 */
export function EditorialLink({
  href,
  children,
  tone = "dark",
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const isLight = tone === "light";
  return (
    <Link
      href={href}
      data-cursor="Explore"
      className={cn(
        "group relative inline-flex items-center gap-3 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-300",
        isLight ? "text-ivory hover:text-stone" : "text-ink hover:text-bronze",
        className,
      )}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 -bottom-1.5 h-px origin-left transition-transform duration-500 ease-[var(--ease-architect)]",
            isLight ? "bg-ivory/40 group-hover:bg-stone" : "bg-ink/25 group-hover:bg-bronze",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 -bottom-1.5 h-px origin-left scale-x-0 transition-transform duration-500 ease-[var(--ease-architect)] group-hover:scale-x-100",
            isLight ? "bg-stone" : "bg-bronze",
          )}
        />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative flex size-9 items-center justify-center overflow-hidden rounded-xl border transition-colors duration-300",
          isLight
            ? "border-ivory/25 group-hover:border-stone group-hover:bg-ivory group-hover:text-ink"
            : "border-ink/20 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory",
        )}
      >
        <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-3 group-hover:-translate-y-3" />
        <ArrowUpRight className="absolute size-3.5 -translate-x-3 translate-y-3 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </Link>
  );
}

const CLIP_FROM = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/**
 * Architectural photograph frame with sharp edges, GSAP clip-path wipe,
 * settle zoom, and optional scroll parallax.
 */
export function ClipFrame({
  src,
  alt,
  className,
  imgClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  from = "bottom",
  parallax = 10,
  priority = false,
  badge,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  from?: "bottom" | "top" | "left" | "right";
  parallax?: number;
  priority?: boolean;
  badge?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !frameRef.current || !mediaRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          frameRef.current,
          { clipPath: CLIP_FROM[from] },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 86%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          mediaRef.current,
          { scale: 1.16 },
          {
            scale: 1,
            duration: 1.8,
            ease: "expo.out",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 86%",
              once: true,
            },
          },
        );

        if (parallax !== 0) {
          gsap.fromTo(
            mediaRef.current,
            { yPercent: -parallax / 2 },
            {
              yPercent: parallax / 2,
              ease: "none",
              scrollTrigger: {
                trigger: frameRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }
      });

      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          frameRef.current,
          { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.25 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 90%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          mediaRef.current,
          { scale: 1.06 },
          {
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: frameRef },
  );

  return (
    <div ref={frameRef} className={cn("relative overflow-hidden rounded-2xl bg-sand", className)}>
      <div ref={mediaRef} className="absolute inset-[-7%] will-change-transform">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("grade object-cover", imgClassName)} />
      </div>
      {badge && (
        <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-lg border border-white/25 bg-ink/70 px-2.5 py-1 text-[0.68rem] font-medium tracking-[0.12em] text-ivory uppercase backdrop-blur-sm">
          {badge}
        </span>
      )}
    </div>
  );
}

/**
 * Editorial section header eyebrow with hairline chapter marker.
 */
export function ChapterEyebrow({
  index,
  label,
  tone = "dark",
  className,
}: {
  index: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const isLight = tone === "light";
  return (
    <div className={cn("flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase", className)}>
      <span className={cn("font-mono", isLight ? "text-stone" : "text-bronze")}>{index}</span>
      <span className={cn("h-px w-8", isLight ? "bg-stone/35" : "bg-ink/25")} aria-hidden="true" />
      <span className={isLight ? "text-ivory/80" : "text-muted"}>{label}</span>
    </div>
  );
}
