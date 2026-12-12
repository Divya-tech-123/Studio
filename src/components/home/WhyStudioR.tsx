import { Handshake, Layers, MessageSquareText, ShieldCheck, SlidersHorizontal, Users } from "lucide-react";
import { whyStudioR } from "@/data/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Stagger } from "@/components/animations/Stagger";

const ICONS = [Layers, Handshake, Users, ShieldCheck, MessageSquareText, SlidersHorizontal];

export function WhyStudioR() {
  return (
    <section className="bg-sand py-20 lg:py-28" aria-labelledby="why-title">
      <div className="wrap">
        <div className="max-w-2xl">
          <SectionLabel>Why Studio R</SectionLabel>
          <h2 id="why-title" className="type-lg mt-4">
            Built on coordination, not compromise
          </h2>
        </div>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" y={24}>
          {whyStudioR.map((w, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article key={w.title} data-stagger className="card p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-bronze-wash text-bronze">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-sans text-lg font-semibold text-ink">{w.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{w.text}</p>
              </article>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
