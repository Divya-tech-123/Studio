import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { RevealImage } from "@/components/animations/RevealImage";
import { RevealText } from "@/components/animations/RevealText";

interface Crumb {
  label: string;
  href?: string;
}

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  image?: string;
  imageAlt?: string;
  imageLabel?: string;
  crumbs?: Crumb[];
  layout?: "split" | "stacked";
  children?: React.ReactNode;
}

/** Shared inner-page editorial header: breadcrumb, headline, intro and optional wide architectural plate. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  imageLabel = "Visualisation",
  crumbs,
  children,
}: Props) {
  return (
    <section className="bg-ivory pt-24 pb-10 sm:pt-28 lg:pt-36 lg:pb-14">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-5">
          {crumbs ? (
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-muted uppercase">
                <li>
                  <Link href="/" className="transition-colors hover:text-bronze">
                    Home
                  </Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    <ChevronRight className="size-3.5 text-muted/60" />
                    {c.href ? (
                      <Link href={c.href} className="transition-colors hover:text-bronze">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="font-semibold text-ink" aria-current="page">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          ) : (
            <span />
          )}

          <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-bronze uppercase">
            <span className="h-px w-6 bg-bronze/60" aria-hidden="true" />
            {eyebrow}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <RevealText
              as="h1"
              mode="words"
              scroll={false}
              className="font-serif text-[clamp(2.25rem,4.8vw,4.25rem)] leading-[1.0] font-normal tracking-[-0.018em] text-ink"
            >
              {title}
            </RevealText>
          </div>
          {intro && (
            <p className="lede text-body/90 lg:col-span-5 lg:pb-2">{intro}</p>
          )}
        </div>

        {children}
      </div>

      {image && (
        <div className="wrap mt-12 lg:mt-16">
          <RevealImage
            src={image}
            alt={imageAlt}
            priority
            className="aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/9] lg:aspect-[21/9]"
            label={imageLabel}
            parallax={8}
          />
        </div>
      )}
    </section>
  );
}
