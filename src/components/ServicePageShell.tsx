import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight, Layers, HelpCircle, ExternalLink, FileDown } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";
import { PRIMARY_SERVICES, type ApprovedService } from "@/data/services";
import { INDUSTRIES } from "@/data/company";

export interface FaqItem {
  question: string;
  answer: string;
}

interface ServicePageShellProps {
  service: ApprovedService;
  overviewParagraphs: string[];
  capabilities: string[];
  faqs: FaqItem[];
  children?: React.ReactNode;
  serviceNumberOverride?: string;
}

export function ServicePageShell({
  service,
  overviewParagraphs,
  capabilities,
  faqs,
  children,
  serviceNumberOverride,
}: ServicePageShellProps) {
  const relatedServices = PRIMARY_SERVICES.filter((s) =>
    service.relatedHrefs.includes(s.href)
  );
  const serviceIndustries = INDUSTRIES.filter((ind) =>
    service.industries.includes(ind.name)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: {
      "@type": "Organization",
      name: "Techval™ Services",
      url: "https://www.techval.in",
    },
    areaServed: "India",
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-[#10263A] text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Breadcrumbs
                light
                items={[
                  { label: "Services", href: "/services" },
                  { label: service.title },
                ]}
              />

              <div className="inline-flex flex-wrap items-center gap-2 rounded-md bg-white/10 border border-white/15 px-3 py-1 text-xs font-mono font-semibold text-[#2DD4BF] mb-4">
                <span>{serviceNumberOverride ?? service.groupLabel.toUpperCase()}</span>
                <span aria-hidden="true">•</span>
                <span className="font-sans uppercase tracking-wider text-white/90">{service.tagline}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {service.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
                {service.summary}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/request-quote?service=${encodeURIComponent(service.title)}`}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Request Technical Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={COMPANY_INFO.brochurePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>View Brochure</span>
                  <ExternalLink className="h-4 w-4 opacity-80" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY_INFO.brochurePath}
                  download={COMPANY_INFO.brochureFilename}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-[#0A1A29]">
                <Image
                  src={service.heroImage}
                  alt={service.heroAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
              <p className="mt-2 text-[11px] text-white/65 text-right">
                {service.isIllustrativePeople
                  ? "Illustrative capability scene — not actual Techval premises or client staff."
                  : "Conceptual engineering schematic / equipment capability illustration."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Introduction & Scope */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                Technical Overview
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
                Structured Execution Aligned with Quality Systems
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                {overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5">
                  <Layers className="h-5 w-5 text-[#087F66]" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-[#18222C]">
                    Service Scope & Deliverables
                  </h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.subServices.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg bg-white border border-[#D7E0E4] px-4 py-3 text-sm font-medium text-[#18222C]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-[#087F66] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Service Content Slot */}
      {children}

      {/* Capabilities & Regulated Sector Applications */}
      <section className="py-14 lg:py-20 bg-[#F4F7F8] border-y border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white border border-[#D7E0E4] rounded-xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F66] mb-2">
              Delivery Discipline
            </p>
            <h2 className="font-heading text-2xl font-bold text-[#18222C] mb-5">
              Key Technical Capabilities
            </h2>
            <ul className="space-y-3">
              {capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-3 text-sm sm:text-base text-[#475569]">
                  <CheckCircle2 className="h-5 w-5 text-[#075985] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D7E0E4] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
                Regulated Sectors
              </p>
              <h2 className="font-heading text-2xl font-bold text-[#18222C] mb-4">
                Industry Applications
              </h2>
              <div className="space-y-3">
                {serviceIndustries.map((ind) => (
                  <div
                    key={ind.slug}
                    className="rounded-lg border border-[#D7E0E4] bg-[#F4F7F8] p-4"
                  >
                    <div className="font-heading text-sm font-bold text-[#18222C]">
                      {ind.name}
                    </div>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                      {ind.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/industries"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#087F66]"
            >
              <span>Explore All Regulated Industries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5 mb-3">
              <HelpCircle className="h-5 w-5 text-[#075985]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                Technical FAQs
              </p>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C] mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-5 open:bg-white open:shadow-xs transition-colors"
                >
                  <summary className="cursor-pointer font-heading text-base font-semibold text-[#18222C] list-none flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-[#075985] font-mono text-lg group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-14 bg-[#F4F7F8] border-t border-[#D7E0E4]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#18222C]">
                Related Services
              </h2>
              <Link
                href="/services"
                className="text-sm font-semibold text-[#075985] hover:text-[#087F66] inline-flex items-center gap-1"
              >
                <span>All Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  href={rel.href}
                  className="group rounded-xl border border-[#D7E0E4] bg-white p-6 hover:border-[#087F66] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#087F66]">
                      {rel.number} • {rel.groupLabel}
                    </span>
                    <h3 className="mt-2 font-heading text-lg font-bold text-[#18222C] group-hover:text-[#075985]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {rel.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F66]">
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationBand serviceInterest={service.title} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
