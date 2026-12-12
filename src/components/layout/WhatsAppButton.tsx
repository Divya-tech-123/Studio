"use client";

import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

/** Floating quick-contact button — the way many clients in India prefer to reach a studio. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(site.whatsapp)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Studio R on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex size-12 items-center justify-center gap-2 rounded-full bg-[#1f7a4d] text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(16,16,16,0.5)] transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6 sm:h-auto sm:w-auto sm:py-3 sm:pr-5 sm:pl-4"
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
