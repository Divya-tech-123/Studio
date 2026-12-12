import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { ChapterEyebrow, EditorialLink } from "@/components/home/EditorialPrimitives";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

export function FinalCTA({
  image = "/images/hero-villa-dusk.webp",
  eyebrow = "Next Step",
  title = "Let's build something exceptional.",
  description = "Share your site, ambition, and timeline. Our architects and project leads respond with clear next steps â€” whether you need full design-build delivery or a single discipline.",
}: {
  image?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-ivory lg:py-28" aria-labelledby="cta-title">
      {/* Subtle architectural backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image
          src={image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/90" />
      </div>

      <div className="wrap relative z-10">
        <div className="border-b border-ivory/15 pb-6">
          <ChapterEyebrow index="â†—" label={eyebrow} tone="light" />
        </div>

        <div className="mt-10 grid items-end gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              id="cta-title"
              className="font-serif text-[clamp(1.95rem,3.8vw,3.45rem)] leading-[1.03] font-normal tracking-[-0.015em] text-ivory"
            >
              {title}
            </h2>
            <p className="lede mt-5 max-w-xl text-stone">{description}</p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <EditorialLink href="/start-your-project" tone="light">
                Start Your Project
              </EditorialLink>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl border border-ivory/25 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-ink"
              >
                General Enquiry
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-ivory/15 bg-charcoal/55 p-6 backdrop-blur-sm sm:p-8">
              <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-bronze-soft uppercase">
                Direct Studio Desk
              </p>
              <ul className="mt-5 divide-y divide-ivory/10 text-sm">
                <li>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className="group flex items-center justify-between py-3.5 text-ivory/90 transition-colors hover:text-ivory"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Phone className="size-4 text-bronze-soft" />
                      {site.phone}
                    </span>
                    <ArrowUpRight className="size-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink(site.whatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between py-3.5 text-ivory/90 transition-colors hover:text-ivory"
                  >
                    <span className="inline-flex items-center gap-3">
                      <MessageCircle className="size-4 text-bronze-soft" />
                      WhatsApp Studio Desk
                    </span>
                    <ArrowUpRight className="size-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-center justify-between pt-3.5 text-ivory/90 transition-colors hover:text-ivory"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Mail className="size-4 text-bronze-soft" />
                      {site.email}
                    </span>
                    <ArrowUpRight className="size-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
