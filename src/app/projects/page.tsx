import type { Metadata } from "next";
import { EditorialCursor } from "@/components/home/EditorialPrimitives";
import { PageHero } from "@/components/layout/PageHero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Projects",
  description: "Studio R portfolio (sample content during development).",
};

export default function ProjectsPage() {
  return (
    <div data-editorial-root>
      <EditorialCursor />
      <PageHero
        eyebrow="Projects"
        title={
          <>
            Work in
            <br />
            every sector.
          </>
        }
        intro="All projects currently shown are illustrative sample content with procedural visualisations. They will be replaced by verified Studio R work before launch."
        crumbs={[{ label: "Projects" }]}
      />
      <FeaturedProjects showHeader={false} />
      <FinalCTA image="/images/villa-day.png
" />
    </div>
  );
}
