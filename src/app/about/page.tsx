import type { Metadata } from "next";
import { EditorialCursor } from "@/components/home/EditorialPrimitives";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutPhilosophy } from "@/components/about/AboutPhilosophy";
import { AboutApproach } from "@/components/about/AboutApproach";
import { AboutCommitment } from "@/components/about/AboutCommitment";
import { AboutClosing } from "@/components/about/AboutClosing";

export const metadata: Metadata = {
  title: "About",
  description:
    "Studio R is an integrated design-build practice across India — uniting architecture, planning, civil construction, interiors, landscape, and MEP engineering from ground to grandeur.",
};

export default function AboutPage() {
  return (
    <div data-editorial-root>
      <EditorialCursor />
      <AboutHero />
      <AboutPhilosophy />
      <AboutApproach />
      <AboutCommitment />
      <AboutClosing />
    </div>
  );
}
