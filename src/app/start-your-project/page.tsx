import type { Metadata } from "next";
import { EditorialCursor } from "@/components/home/EditorialPrimitives";
import { PageHero } from "@/components/layout/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Start Your Project",
  description: "Tell Studio R about your site, brief, budget and timeline.",
};

export default function StartProjectPage() {
  return (
    <div data-editorial-root>
      <EditorialCursor />
      <PageHero
        eyebrow="Start Your Project"
        title={
          <>
            Tell us what
            <br />
            you&apos;d like to build.
          </>
        }
        intro="Five short steps. The more we know about your site and ambitions, the more useful our first conversation will be."
        crumbs={[{ label: "Start Your Project" }]}
      />
      <section className="bg-ivory pt-8 pb-32 lg:pb-44">
        <div className="wrap">
          <EnquiryForm />
        </div>
      </section>
    </div>
  );
}
