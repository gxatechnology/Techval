import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageSquare, ArrowRight, Mail } from "lucide-react";
import { COMPANY_INFO, buildWhatsAppLink } from "@/data/company";

interface ConsultationBandProps {
  title?: string;
  subtitle?: string;
  serviceInterest?: string;
}

export function ConsultationBand({
  title = "Let’s Build Compliant, Reliable & Future-Ready Facilities",
  subtitle = "Discuss your pharmaceutical engineering, qualification, Computer System Validation, or compliance consulting scope directly with our technical team.",
  serviceInterest = "Pharmaceutical Engineering & Validation",
}: ConsultationBandProps) {
  const quoteHref = serviceInterest
    ? `/request-quote?service=${encodeURIComponent(serviceInterest)}`
    : "/request-quote";

  return (
    <section className="relative bg-[#123B4A] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <Image
          src="/assets/hero/cta-engineer.webp"
          alt=""
          fill
          className="object-cover object-right"
          sizes="100vw"
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6EE7B7]">
              Technical Consultation & Project Scoping
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              {title}
            </h2>
            <p className="text-base text-white/85 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href={quoteHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-6 py-3.5 text-sm font-semibold text-white transition-colors shadow-sm"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white text-[#123B4A] hover:bg-[#F4F8F7] px-4 py-3 text-sm font-semibold transition-colors"
              >
                <Phone className="h-4 w-4 text-[#077D51]" aria-hidden="true" />
                <span>{COMPANY_INFO.phone}</span>
              </a>

              <a
                href={buildWhatsAppLink(
                  `Hello Techval Services, I would like to discuss ${serviceInterest}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 hover:bg-white/20 px-4 py-3 text-sm font-semibold text-white transition-colors"
              >
                <MessageSquare className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs text-white/80 hover:text-white pt-1"
            >
              <Mail className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
              <span>Email: {COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
