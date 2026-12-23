"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageSquare, FileText } from "lucide-react";
import { COMPANY_INFO, buildWhatsAppLink } from "@/data/company";
import { PRIMARY_SERVICES, VALIDATION_DIVISIONS } from "@/data/services";

export function MobileContactBar() {
  const pathname = usePathname();
  const [inputFocused, setInputFocused] = useState(false);

  useEffect(() => {
    function handleFocusIn(e: FocusEvent) {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        setInputFocused(true);
      }
    }
    function handleFocusOut() {
      // Small delay so switching between form fields does not flash bar
      setTimeout(() => {
        const active = document.activeElement?.tagName;
        if (active !== "INPUT" && active !== "TEXTAREA" && active !== "SELECT") {
          setInputFocused(false);
        }
      }, 120);
    }
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  // Derive contextual service label for WhatsApp & Quote prefill
  const matchedService =
    VALIDATION_DIVISIONS.find((v) => v.href === pathname)?.title ||
    PRIMARY_SERVICES.find((s) => s.href === pathname)?.title ||
    "Pharmaceutical Engineering & Validation";

  const quoteHref =
    pathname === "/request-quote"
      ? "#main-content"
      : `/request-quote?service=${encodeURIComponent(matchedService)}`;

  if (inputFocused) return null;

  return (
    <div
      role="region"
      aria-label="Quick mobile contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D7E0E4] px-3 pt-2 pb-safe-mobile shadow-[0_-6px_20px_rgba(16,38,58,0.10)]"
    >
      <div className="mx-auto max-w-md grid grid-cols-3 gap-2">
        <a
          href={COMPANY_INFO.phoneHref}
          aria-label={`Call Techval Services at ${COMPANY_INFO.phone}`}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-md bg-[#10263A] active:bg-[#0A1A29] text-white text-xs font-semibold px-2 transition-colors"
        >
          <Phone className="h-4 w-4 text-[#2DD4BF] shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={buildWhatsAppLink(
            `Hello Techval Services, I would like to enquire about ${matchedService}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Techval Services"
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-md bg-[#087F66] active:bg-[#066652] text-white text-xs font-semibold px-2 transition-colors"
        >
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <Link
          href={quoteHref}
          aria-label="Request a technical quote"
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-md border border-[#075985] bg-[#EEF6FB] active:bg-[#DCEDF8] text-[#075985] text-xs font-semibold px-2 transition-colors"
        >
          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Quote</span>
        </Link>
      </div>
    </div>
  );
}
