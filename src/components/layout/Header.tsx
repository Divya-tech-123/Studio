"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { mainNav, secondaryNav, site } from "@/data/site";
import { cn, whatsappLink } from "@/lib/utils";
import { useLenis } from "@/components/animations/SmoothScroll";

/** Pathname is injected so the header can render inside a Suspense fallback (Cache Components). */
export function Header({ pathname }: { pathname: string | null }) {
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- closing drawer in response to route change
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => (pathname ? (href === "/" ? pathname === "/" : pathname.startsWith(href)) : false);

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-[60] border-b bg-paper/90 backdrop-blur-md transition-shadow duration-300", scrolled ? "border-line shadow-[0_6px_24px_-18px_rgba(16,16,16,0.35)]" : "border-transparent")}>
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <Logo className="relative z-[60]" />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {mainNav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative rounded-md px-3.5 py-2 text-[0.95rem] font-medium transition-colors",
                      isActive(item.href) ? "text-ink" : "text-body hover:text-ink",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3.5 bottom-1 h-px origin-left bg-bronze transition-transform duration-300 ease-[var(--ease-architect)]",
                        isActive(item.href) ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hidden items-center gap-2 rounded-md px-3 py-2 text-[0.95rem] font-medium text-body hover:bg-sand/70 lg:inline-flex">
              <Phone className="size-4 text-bronze" strokeWidth={2} /> {site.phone}
            </a>
            <span className="hidden md:block">
              <Button href="/start-your-project" className="min-h-11 px-5">
                Start your project
              </Button>
            </span>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen((v) => !v)}
              className="relative z-[60] flex size-11 items-center justify-center rounded-md border border-line bg-white text-ink xl:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[55] flex flex-col bg-paper xl:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="wrap flex flex-1 flex-col justify-between overflow-y-auto pt-20 pb-6 sm:pt-24 sm:pb-8" data-lenis-prevent>
              <ul className="flex flex-col">
                {mainNav.map((item) => (
                  <li key={item.href} className="border-b border-line">
                    <Link href={item.href} className="flex min-h-11 items-center justify-between py-2.5 sm:py-3.5" onClick={() => setOpen(false)}>
                      <span className={cn("font-serif text-xl sm:text-3xl", isActive(item.href) ? "text-bronze" : "text-ink")}>{item.label}</span>
                      <span aria-hidden className="text-muted">→</span>
                    </Link>
                  </li>
                ))}
                {secondaryNav.slice(0, 2).map((item) => (
                  <li key={item.href} className="border-b border-line">
                    <Link href={item.href} className="flex min-h-11 items-center py-2.5 text-sm text-body sm:py-3 sm:text-base" onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3 sm:mt-8">
                <Button href="/start-your-project" className="w-full">Start your project</Button>
                <div className="grid grid-cols-2 gap-3">
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-white font-semibold text-ink">
                    <Phone className="size-4" /> Call
                  </a>
                  <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-white font-semibold text-ink">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
