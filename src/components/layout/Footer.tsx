import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { legalNav, mainNav, secondaryNav, site } from "@/data/site";
import { services } from "@/data/services";
import { sectors } from "@/data/sectors";
import { whatsappLink } from "@/lib/utils";

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 font-sans text-sm font-semibold text-ink">{title}</h3>
      <ul className="flex flex-col gap-2.5 text-[0.95rem] text-muted">{children}</ul>
    </div>
  );
}

const linkCls = "transition-colors hover:text-bronze";

export function Footer() {
  return (
    <footer className="border-t border-line bg-sand">
      <div className="wrap py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-muted">{site.description}</p>
            <ul className="mt-6 flex flex-col gap-3 text-[0.95rem]">
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2.5 text-ink hover:text-bronze">
                  <Phone className="size-4 text-bronze" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 text-ink hover:text-bronze">
                  <Mail className="size-4 text-bronze" /> {site.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-muted">
                <MapPin className="mt-1 size-4 shrink-0 text-bronze" /> {site.address.slice(1).join(", ")}
              </li>
            </ul>
            <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1f7a4d] px-5 text-sm font-semibold text-white hover:bg-[#19633e]">
              <MessageCircle className="size-4" /> Chat on WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-10 lg:col-span-8">
            <Col title="Company">
              {[...mainNav.slice(1), ...secondaryNav.slice(0, 2)].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={linkCls}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </Col>
            <Col title="Services">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkCls}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </Col>
            <Col title="Sectors">
              {sectors.map((s) => (
                <li key={s.slug}>
                  <Link href={`/sectors/${s.slug}`} className={linkCls}>
                    {s.title}
                  </Link>
                </li>
              ))}
              <li className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {site.social.map((s) => (
                  <a key={s.label} href={s.href} className={linkCls}>
                    {s.label}
                  </a>
                ))}
              </li>
            </Col>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-clay pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© Studio R. From ground to grandeur.</p>
          <ul className="flex gap-6">
            {legalNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
