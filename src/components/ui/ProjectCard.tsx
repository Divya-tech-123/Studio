import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/types";
import { getSector } from "@/data/sectors";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project: p,
  aspect = "aspect-[4/3]",
  index,
  tone = "light",
}: {
  project: Project;
  aspect?: string;
  index?: number;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  const sectorTitle = getSector(p.category)?.title ?? p.category;
  const num = index !== undefined ? String(index + 1).padStart(2, "0") : null;

  return (
    <Link href={`/projects/${p.slug}`} data-cursor="View" className="group block">
      <div className={cn("relative overflow-hidden rounded-2xl", isDark ? "bg-charcoal" : "bg-sand", aspect)}>
        <Image
          src={p.cover}
          alt={`${p.title} â€” ${p.sample ? "illustrative visualisation" : "architectural photography"}`}
          fill
          sizes="(min-width:1024px) 42vw, (min-width:640px) 50vw, 100vw"
          className="grade object-cover transition-transform duration-[1000ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-ivory/0 transition-colors duration-500 group-hover:border-ivory/40"
        />
        {p.sample && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-ink/75 px-2.5 py-1 text-[0.65rem] font-medium tracking-[0.12em] text-ivory/90 uppercase backdrop-blur-sm">
            Sample Study
          </span>
        )}
      </div>

      <div
        className={cn(
          "mt-4 flex items-start justify-between gap-4 border-t pt-3.5 transition-colors duration-300",
          isDark
            ? "border-ivory/15 group-hover:border-stone"
            : "border-ink/12 group-hover:border-bronze",
        )}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[0.7rem] font-semibold tracking-[0.14em] uppercase">
            {num && <span className="font-mono text-bronze">{num}</span>}
            {num && <span className={isDark ? "text-ivory/30" : "text-ink/25"}>Â·</span>}
            <span className={isDark ? "text-bronze-soft" : "text-bronze"}>{sectorTitle}</span>
            <span className={isDark ? "text-ivory/30" : "text-ink/25"}>Â·</span>
            <span className={cn("inline-flex items-center gap-1", isDark ? "text-stone/80" : "text-muted")}>
              <MapPin className="size-3" />
              {p.location}
            </span>
          </div>
          <h3
            className={cn(
              "mt-2 font-serif text-[clamp(1.45rem,2.1vw,1.9rem)] leading-[1.15] font-normal transition-colors duration-300",
              isDark ? "text-ivory group-hover:text-stone" : "text-ink group-hover:text-bronze",
            )}
          >
            {p.title}
          </h3>
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300",
            isDark
              ? "border-ivory/20 text-ivory/75 group-hover:border-ivory group-hover:bg-ivory group-hover:text-ink"
              : "border-ink/15 text-ink/75 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory",
          )}
        >
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
