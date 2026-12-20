import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight, Layers, HelpCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";
import { PRIMARY_SERVICES, type ServiceCategory } from "@/data/services";
import { INDUSTRIES } from "@/data/company";

export interface FaqItem {
  question: string;
  answer: string;
}

interface ServicePageShellProps {
  service: ServiceCategory;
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
      <section className="relative bg-[#123B4A] text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Breadcrumbs
                light
                items={[
                  { label: "Services", href: "/services" },
                  { label: service.title },
                ]}
              />

              <div className="inline-flex items-center gap-2 rounded-md bg-white/10 border border-white/15 px-3 py-1 text-xs font-mono font-semibold text-[#6EE7B7] mb-4">
                <span>SERVICE {serviceNumberOverride ?? service.number}</span>
                <span aria-hidden="true">•</span>
                <span className="font-sans uppercase tracking-wider">{service.tagline}</span>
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
                  className="inline-flex items-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/company-brochure"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>View Corporate Brochure</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-[#0B2732]">
                <Image
                  src={service.heroImage}
                  alt={service.heroAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Introduction & Sub-Services */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                Technical Overview
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
                Structured Execution Aligned with Quality Systems
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#46545D] leading-relaxed">
                {overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5">
                  <Layers className="h-5 w-5 text-[#077D51]" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-[#20282D]">
                    Service Scope & Deliverables
                  </h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.subServices.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg bg-white border border-[#DBE4E2] px-4 py-3 text-sm font-medium text-[#20282D]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-[#0A9B65] shrink-0 mt-0.5"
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

      {/* Service Capabilities & Industry Applications */}
      <section className="py-16 lg:py-20 bg-[#F4F8F7] border-y border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white border border-[#DBE4E2] rounded-xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#077D51] mb-2">
              Delivery Discipline
            </p>
            <h2 className="font-heading text-2xl font-bold text-[#20282D] mb-5">
              Key Technical Capabilities
            </h2>
            <ul className="space-y-3">
              {capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-3 text-sm sm:text-base text-[#46545D]">
                  <CheckCircle2 className="h-5 w-5 text-[#075985] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DBE4E2] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
                Regulated Sectors
              </p>
              <h2 className="font-heading text-2xl font-bold text-[#20282D] mb-4">
                Industry Applications
              </h2>
              <div className="space-y-3">
                {serviceIndustries.map((ind) => (
                  <div
                    key={ind.slug}
                    className="rounded-lg border border-[#DBE4E2] bg-[#F4F8F7] p-4"
                  >
                    <div className="font-heading text-sm font-bold text-[#20282D]">
                      {ind.name}
                    </div>
                    <p className="mt-1 text-xs text-[#46545D] leading-relaxed">
                      {ind.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/industries"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#0A9B65]"
            >
              <span>Explore All Regulated Industries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-16 lg:py-20 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5 mb-3">
              <HelpCircle className="h-5 w-5 text-[#075985]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                Technical FAQs
              </p>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D] mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-5 open:bg-white open:shadow-xs transition-colors"
                >
                  <summary className="cursor-pointer font-heading text-base font-semibold text-[#20282D] list-none flex items-center justify-between gap-4">
                    <span>{faq.question}</span>
                    <span className="text-[#075985] font-mono text-lg group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-[#46545D] leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="py-14 bg-[#F4F8F7] border-t border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#20282D]">
              Related Services
            </h2>
            <Link
              href="/services"
              className="text-sm font-semibold text-[#075985] hover:text-[#0A9B65] inline-flex items-center gap-1"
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
                className="group rounded-xl border border-[#DBE4E2] bg-white p-6 hover:border-[#0A9B65] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#077D51]">
                    SERVICE {rel.number}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#20282D] group-hover:text-[#075985]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#46545D] leading-relaxed">
                    {rel.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#077D51]">
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBand serviceInterest={service.title} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
