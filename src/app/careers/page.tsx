import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ChapterEyebrow, EditorialCursor } from "@/components/home/EditorialPrimitives";
import { RevealImage } from "@/components/animations/RevealImage";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Studio R â€” architects, engineers, site teams and interior designers.",
};

const disciplines = [
  "Architecture",
  "Interior Design",
  "Project & Site Management",
  "Structural & MEP Coordination",
  "Quantity Surveying",
  "Landscape Design",
];

const values = [
  {
    t: "Learn across disciplines",
    d: "Designers spend time on site; site teams review drawings. Everyone understands the whole building.",
  },
  {
    t: "Own the outcome",
    d: "Small teams carry projects from brief to handover and see the result of their decisions.",
  },
  {
    t: "Craft and care",
    d: "We hold ourselves to the standard that was drawn â€” and expect the same of each other.",
  },
];

export default function CareersPage() {
  return (
    <div data-editorial-root>
      <EditorialCursor />
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Build with
            <br />
            Studio R.
          </>
        }
        intro="We look for people who care about how buildings are made â€” not only how they look."
        crumbs={[{ label: "Careers" }]}
        image="/images/massing-model.webp"
        imageAlt="Architectural massing model â€” visualisation"
      />

      <section className="bg-sand py-20 text-ink sm:py-24 lg:py-32">
        <div className="wrap">
          <div className="border-b border-ink/12 pb-6">
            <ChapterEyebrow index="01" label="Working Here" />
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {values.map((v, i) => (
              <div key={v.t} className="border-t border-ink/12 pt-6 md:border-t-0 md:pt-0">
                <span className="font-mono text-xs tracking-[0.2em] text-bronze">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-2xl font-normal text-ink">{v.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-body/85">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24 lg:py-36">
        <div className="wrap grid items-start gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ChapterEyebrow index="02" label="Open Roles" />
            <h2 className="type-md mt-8">No positions are listed right now.</h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-body/85">
              We still welcome speculative applications from people in the disciplines below. Send your CV and a short portfolio, and tell us which projects you are proudest of and why.
            </p>
            <ul className="mt-10 border-t border-ink/12">
              {disciplines.map((d) => (
                <li key={d} className="border-b border-ink/12 py-4 font-serif text-xl text-ink">
                  {d}
                </li>
              ))}
            </ul>
            <Button href={`mailto:${site.email}?subject=Career%20enquiry`} className="mt-12">
              Send an application
            </Button>
          </div>
          <RevealImage
            src="/images/interior-warm.webp"
            alt="Warm timber interior â€” visualisation"
            className="aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5 lg:col-start-8"
            label="Visualisation"
            sizes="(min-width:1024px) 40vw, 100vw"
          />
        </div>
      </section>
    </div>
  );
}
