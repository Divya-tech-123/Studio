import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Studio R â€” home" className={cn("inline-flex items-center gap-2.5 text-ink", className)}>
      <span className="flex size-9 items-center justify-center rounded-md bg-ink text-white">
        <svg viewBox="0 0 28 28" className="size-5" aria-hidden>
          <path d="M8 21V7h7a4.5 4.5 0 0 1 0 9H8m7 0 5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.4rem] font-normal tracking-[-0.01em] whitespace-nowrap">Studio R</span>
        <span className="mt-0.5 hidden text-[0.68rem] font-medium whitespace-nowrap text-muted sm:block">Design Â· Build Â· Interiors</span>
      </span>
    </Link>
  );
}
