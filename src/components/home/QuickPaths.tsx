import Link from "next/link";
import { ArrowRight, Building2, Home, MessagesSquare, Sofa } from "lucide-react";
import { Stagger } from "@/components/animations/Stagger";

const PATHS = [
  { icon: Home, title: "Build a new home", text: "Villas, residences and farmhouses — from plot to handover.", href: "/sectors/residential" },
  { icon: Building2, title: "Commercial or institutional", text: "Offices, hospitality, healthcare, schools and industrial.", href: "/sectors" },
  { icon: Sofa, title: "Interiors only", text: "Design and execution of interiors for an existing space.", href: "/services/interior-design-execution" },
  { icon: MessagesSquare, title: "Not sure yet?", text: "Tell us about your site and we'll suggest the right starting point.", href: "/contact" },
];

/** Plain-language entry points so visitors can find their route quickly. */
export function QuickPaths() {
  return (
    <section className="relative z-10 -mt-px bg-paper pt-16 pb-8 lg:pt-20" aria-labelledby="paths-title">
      <div className="wrap">
        <h2 id="paths-title" className="text-lg font-semibold text-ink">
          What would you like to build?
        </h2>
        <Stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" y={24}>
          {PATHS.map((p) => (
            <Link key={p.title} href={p.href} data-stagger className="card group flex flex-col p-6 transition-[box-shadow,border-color] duration-300 hover:border-bronze/40 hover:shadow-[0_18px_40px_-28px_rgba(16,16,16,0.45)]">
              <span className="flex size-11 items-center justify-center rounded-xl bg-bronze-wash text-bronze">
                <p.icon className="size-5" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 font-sans text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-1.5 flex-1 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-bronze">
                Find out more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
