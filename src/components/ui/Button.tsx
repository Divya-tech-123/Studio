import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-charcoal",
  accent: "bg-bronze text-white hover:bg-[#744c29]",
  outline: "border border-ink/20 bg-white/60 text-ink hover:border-ink hover:bg-white",
  light: "bg-white text-ink hover:bg-ivory",
};

interface Props {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}

/** Clear, friendly call-to-action. */
export function Button({ href, children, variant = "primary", className, icon = true, type = "button", onClick, disabled }: Props) {
  const cls = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-[0.95rem] font-semibold transition-colors duration-300",
    "disabled:pointer-events-none disabled:opacity-50",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2} />}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {inner}
    </button>
  );
}

/** Inline text link with an arrow. */
export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-1.5 font-semibold text-bronze hover:text-ink", className)}>
      <span className="underline decoration-bronze/30 underline-offset-4 transition-colors group-hover:decoration-ink">{children}</span>
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2} />
    </Link>
  );
}
