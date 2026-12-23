import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  FileText,
  ClipboardList,
  ShieldCheck,
  HelpCircle,
  Cpu,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";
import { TechnicalWorkflowDiagram } from "@/components/TechnicalDiagrams";
import { VALIDATION_DIVISIONS } from "@/data/services";
import type { SpecializedValidationConfig } from "@/data/validation-details";

interface SpecializedValidationPageProps {
  config: SpecializedValidationConfig;
  extraBanner?: React.ReactNode;
  extraSection?: React.ReactNode;
}

export function SpecializedValidationPage({
  config,
  extraBanner,
  extraSection,
}: SpecializedValidationPageProps) {
  const related = VALIDATION_DIVISIONS.filter((d) =>
    config.relatedHrefs.includes(d.href)
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: config.title,
    description: config.metaDescription,
    provider: {
      "@type": "Organization",
      name: "Techval™ Services",
      url: "https://www.techval.in",
    },
    areaServed: "India",
  };

  return (
    <>
      {extraBanner}

      {/* Hero Section */}
      <section className="bg-[#10263A] text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Breadcrumbs
                light
                items={[
                  { label: "Services", href: "/services" },
                  {
                    label: "Validation & Qualification",
                    href: "/services/validation-qualification",
                  },
                  { label: config.title },
                ]}
              />

              <div className="inline-flex items-center gap-2 rounded-md bg-white/10 border border-white/15 px-3 py-1 text-xs font-mono font-semibold text-[#2DD4BF] mb-4">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{config.badgeCode}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {config.title}
              </h1>

              <p className="mt-3 font-heading text-base sm:text-lg font-medium text-[#2DD4BF]">
                {config.tagline}
              </p>

              <p className="mt-4 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                {config.whatAndWhy[0]}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/request-quote?service=${encodeURIComponent(config.title)}`}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Request Protocol & Scope Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services/validation-qualification"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>All Validation Divisions</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-[#0A1A29]">
                <Image
                  src={config.heroImage}
                  alt={config.heroAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
              <p className="mt-2 text-[11px] text-white/65 text-right">
                Conceptual engineering schematic — illustrative visual only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1. What It Is & Why It Matters + Scope & Supported Equipment */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
              Technical Purpose & Regulatory Context
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
              Scope, Methodology & Controlled Execution
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">
              {config.whatAndWhy.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="pt-2">
              <h3 className="font-heading text-base font-bold text-[#18222C] mb-3">
                Supported Equipment & Facility Areas
              </h3>
              <ul className="space-y-2.5">
                {config.supportedSystemsAndAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-sm text-[#475569]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-[#075985] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-6 sm:p-8">
              <h3 className="font-heading text-lg font-bold text-[#18222C] mb-4">
                Parameters & Activities Evaluated
              </h3>
              <ul className="space-y-3">
                {config.scopeAndParameters.map((param) => (
                  <li
                    key={param}
                    className="flex items-start gap-2.5 rounded-lg bg-white border border-[#D7E0E4] px-4 py-3 text-sm font-medium text-[#18222C]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-[#087F66] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{param}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#D7E0E4] bg-[#0A1A29]">
              <Image
                src={config.supportingImage}
                alt={config.supportingAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Conceptual Technical Diagram + Engagement Steps */}
      <section className="py-14 lg:py-20 bg-[#F4F7F8] border-y border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <TechnicalWorkflowDiagram variant={config.diagramType} />

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F66] mb-2">
              How Engagement Proceeds
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C] mb-6">
              Four-Stage Field & Documentation Workflow
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {config.workflowSteps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-xl border border-[#D7E0E4] bg-white p-5"
                >
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#10263A] text-[#2DD4BF]">
                    STEP {st.step}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold text-[#18222C]">
                    {st.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Optional extra section (e.g., Nitrogen Approval Note on Compressed Air) */}
      {extraSection}

      {/* 3. Inputs, Deliverables & Source-Qualified Applicable Standards */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-6">
            <div className="flex items-center gap-2 text-[#075985] mb-3">
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-[#18222C]">
                Required Client Inputs
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              {config.inputsRequired.map((inp) => (
                <li key={inp} className="flex items-start gap-2">
                  <span className="text-[#087F66] font-bold">•</span>
                  <span>{inp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-6">
            <div className="flex items-center gap-2 text-[#087F66] mb-3">
              <FileText className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-[#18222C]">
                Deliverables & Outputs
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              {config.deliverablesOutputs.map((out) => (
                <li key={out} className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-4 w-4 text-[#087F66] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-[#D7E0E4] bg-[#10263A] text-white p-6">
            <div className="flex items-center gap-2 text-[#2DD4BF] mb-3">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-white">
                Referenced Standards
              </h2>
            </div>
            <div className="space-y-3">
              {config.applicableStandards.map((std) => (
                <div
                  key={std.code}
                  className="rounded-lg bg-white/5 border border-white/10 p-3"
                >
                  <div className="font-mono text-xs font-bold text-[#2DD4BF]">
                    {std.code}
                  </div>
                  <p className="mt-1 text-xs text-white/80 leading-relaxed">
                    {std.note}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-white/60 leading-relaxed">
              Execution aligns with client-approved protocols and site quality systems.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Practical FAQs */}
      {config.faqs.length > 0 && (
        <section className="py-14 bg-[#F7F6F1] border-t border-[#D7E0E4]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-3">
              <HelpCircle className="h-5 w-5 text-[#075985]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#075985]">
                Technical Clarifications
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {config.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-[#D7E0E4] bg-white p-5"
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

      {/* 5. Related Validation Services */}
      {related.length > 0 && (
        <section className="py-14 bg-white border-t border-[#D7E0E4]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#18222C]">
                Related Qualification Services
              </h2>
              <Link
                href="/services/validation-qualification"
                className="text-sm font-semibold text-[#075985] hover:text-[#087F66] inline-flex items-center gap-1"
              >
                <span>All Validation Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] hover:bg-white hover:border-[#087F66] p-6 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#18222C] group-hover:text-[#075985]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F66]">
                    <span>Explore Scope</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationBand serviceInterest={config.title} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
