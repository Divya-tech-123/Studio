import type { Metadata } from "next";
import { EditorialCursor } from "@/components/home/EditorialPrimitives";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceIndex } from "@/components/ui/ServiceIndex";
import { Capability } from "@/components/home/Capability";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Services",
  description: "Architecture, civil construction, interiors, landscape, MEP and specialist finishing — delivered by one coordinated team.",
};

export default function ServicesPage() {
  return (
    <div data-editorial-root>
      <EditorialCursor />
      <PageHero
        eyebrow="Services"
        title={
          <>
            Every discipline
            <br />
            a building needs.
          </>
        }
        intro="Six services, one coordinated team. Engage us for the complete design-build journey or for the single discipline your project requires."
        crumbs={[{ label: "Services" }]}
      />
      <section className="bg-ivory pt-4 pb-24 lg:pb-32">
        <div className="wrap">
          <ServiceIndex />
        </div>
      </section>
      <Capability />
      <FinalCTA image="/images/construction.webp" />
    </div>
  );
}
