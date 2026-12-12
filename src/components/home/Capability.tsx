import { ChapterEyebrow, ClipFrame } from "@/components/home/EditorialPrimitives";
import { RevealText } from "@/components/animations/RevealText";
import { MobileSnapSlider } from "@/components/ui/MobileSnapSlider";

const LAYERS = [
  {
    num: "01",
    name: "Architecture",
    text: "Site strategy, spatial planning and the design idea everything builds on.",
  },
  {
    num: "02",
    name: "Engineering",
    text: "Structure and building services coordinated with the design in one model.",
  },
  {
    num: "03",
    name: "Construction",
    text: "Built to a shared programme with staged site quality checks.",
  },
  {
    num: "04",
    name: "Interiors",
    text: "Layouts, lighting and bespoke joinery designed alongside the structure.",
  },
  {
    num: "05",
    name: "Finishing",
    text: "Stone, faÃ§ade and specialist finishes, sampled and approved before installation.",
  },
];

/** How the disciplines connect â€” one team carrying the project through every layer. */
export function Capability() {
  return (
    <section className="bg-sand py-20 text-ink lg:py-32" aria-labelledby="cap-title">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 border-b border-ink/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <ChapterEyebrow index="â†—" label="How We Work" />
            <RevealText
              as="h2"
              className="mt-5 font-serif text-[clamp(1.85rem,3.6vw,3.25rem)] leading-[1.04] font-normal tracking-[-0.014em] text-ink"
            >
              <span id="cap-title">
                One Vision. One Team.{" "}
                <span className="italic font-normal text-charcoal">Complete Execution.</span>
              </span>
            </RevealText>
          </div>
          <p className="max-w-md text-[0.98rem] leading-relaxed text-body/85">
            Every discipline is a layer of the same building, so we plan them together. Studio R leads design, coordination and site management; specialist trades are delivered by vetted partners under our direction.
          </p>
        </div>

        {/* Desktop Asymmetric Ledger + Architectural Detail */}
        <div className="mt-14 hidden items-start gap-12 lg:grid lg:grid-cols-12">
          <ol className="divide-y divide-ink/12 border-b border-ink/12 lg:col-span-7">
            {LAYERS.map((layer) => (
              <li key={layer.num} className="grid grid-cols-12 items-baseline gap-4 py-6">
                <span className="col-span-2 font-mono text-xs tracking-[0.2em] text-bronze">
                  {layer.num}
                </span>
                <h3 className="col-span-4 font-serif text-2xl font-normal text-ink">
                  {layer.name}
                </h3>
                <p className="col-span-6 text-sm leading-relaxed text-muted">
                  {layer.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="lg:col-span-5">
            <ClipFrame
              src="/images/facade-fins.webp"
              alt="Architectural faÃ§ade fins and material precision â€” visualisation"
              className="aspect-[4/5] w-full"
              from="right"
              parallax={8}
              sizes="(min-width: 1024px) 38vw, 100vw"
              badge="Visualisation"
            />
          </div>
        </div>

        {/* Mobile Auto-Sliding Capability Layers */}
        <div className="-mx-5 mt-10 lg:hidden">
          <MobileSnapSlider
            label="Delivery layers"
            count={LAYERS.length}
            tone="light"
            nextLabels={LAYERS.map((s) => s.name)}
            swipeCue="Swipe layers"
          >
            {LAYERS.map((layer) => (
              <div
                key={layer.num}
                className="w-[82vw] max-w-[380px] shrink-0 snap-start rounded-2xl border border-ink/12 bg-ivory p-6"
              >
                <span className="font-mono text-xs tracking-[0.2em] text-bronze">
                  Layer {layer.num}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-normal text-ink">
                  {layer.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {layer.text}
                </p>
              </div>
            ))}
          </MobileSnapSlider>
        </div>
      </div>
    </section>
  );
}
