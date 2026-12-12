import type { Metadata } from "next";
import { EditorialCursor } from "@/components/home/EditorialPrimitives";
import { PageHero } from "@/components/layout/PageHero";
import { InsightCard } from "@/components/home/Insights";
import { InsightsMobileGallery } from "@/components/insights/InsightsMobileGallery";
import { FinalCTA } from "@/components/home/FinalCTA";
import { insights } from "@/data/content";

export const metadata: Metadata = {
  title: "Insights",
  description: "Notes on architecture, engineering and construction from Studio R.",
};

export default function InsightsPage() {
  const [lead, ...rest] = insights;
  return (
    <div data-editorial-root>
      <EditorialCursor />
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Notes from
            <br />
            the studio.
          </>
        }
        intro="Thinking on design-build delivery, climate-responsive architecture and the craft of execution."
        crumbs={[{ label: "Insights" }]}
      />
      <section className="bg-ivory pt-8 pb-24 lg:pb-36">
        <InsightsMobileGallery />
        <div className="wrap hidden md:block">
          {lead && <InsightCard post={lead} large />}
          {rest.length > 0 && (
            <div className="mt-20 grid gap-12 border-t border-ink/12 pt-16 md:grid-cols-2 lg:gap-16">
              {rest.map((p) => (
                <InsightCard key={p.slug} post={p} />
              ))}
            </div>
          )}
        </div>
      </section>
      <FinalCTA image="/images/interior-light.webp" />
    </div>
  );
}
