import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Process } from "@/components/home/Process";
import { ChapterEyebrow, EditorialCursor } from "@/components/home/EditorialPrimitives";
import { RevealText } from "@/components/animations/RevealText";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Process",
  description: "Seven stages from discovery to handover.",
};

const models = [
  {
    t: "Full design-build",
    d: "One contract from brief to handover. Studio R designs, coordinates and builds, with a single point of accountability.",
    best: "Clients who want one accountable team and predictable delivery.",
  },
  {
    t: "Design & coordination",
    d: "Architecture, interiors and engineering coordination through to a construction-ready drawing set.",
    best: "Clients with a preferred contractor.",
  },
  {
    t: "Build & execution",
    d: "Construction and project management against an existing, approved design â€” with buildability review first.",
    best: "Projects already designed and approved.",
  },
];

export default function ProcessPage() {
  return (
    <div data-editorial-root>
      <EditorialCursor />
      <PageHero
        eyebrow="Process"
        title={
          <>
            Clarity at
            <br />
            every stage.
          </>
        }
        intro="A defined route from first conversation to handover, with clear outputs and decisions recorded at every step."
        crumbs={[{ label: "Process" }]}
        image="/images/construction-early.png
"
        imageAlt="Concrete frame in early construction â€” visualisation"
      />
      <div className="bg-paper">
        <Process />
      </div>

      {/* Dark Architectural Engagement Models */}
      <section className="bg-charcoal py-24 text-ivory lg:py-36">
        <div className="wrap">
          <div className="border-b border-ivory/15 pb-8">
            <ChapterEyebrow index="02" label="Engagement Models" tone="light" />
            <RevealText
              as="h2"
              className="mt-6 font-serif text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.03] font-normal text-ivory"
            >
              Flexible, by Design.
            </RevealText>
          </div>

          <div className="mt-12 divide-y divide-ivory/12 border-b border-ivory/12">
            {models.map((m, i) => (
              <article key={m.t} className="grid gap-6 py-10 lg:grid-cols-12 lg:items-baseline lg:gap-10">
                <span className="font-mono text-xs tracking-[0.22em] text-bronze-soft lg:col-span-1">
                  0{i + 1}
                </span>
                <h3 className="font-serif text-3xl font-normal text-ivory lg:col-span-4">{m.t}</h3>
                <p className="text-sm leading-relaxed text-stone/90 lg:col-span-4">{m.d}</p>
                <p className="text-xs leading-relaxed text-stone/70 lg:col-span-3">
                  <span className="block font-semibold tracking-[0.14em] text-bronze-soft uppercase">
                    Best for
                  </span>
                  <span className="mt-1 block">{m.best}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
