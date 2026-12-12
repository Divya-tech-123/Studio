import { cn } from "@/lib/utils";

/** Small label that opens a section. `index` and `tone` are kept for API compatibility. */
export function SectionLabel({ children, className }: { index?: string; children: React.ReactNode; className?: string; tone?: "light" | "dark" }) {
  return (
    <p className={cn("eyebrow inline-flex items-center gap-2 text-bronze", className)}>
      <span className="size-1.5 rounded-full bg-bronze" aria-hidden />
      {children}
    </p>
  );
}
