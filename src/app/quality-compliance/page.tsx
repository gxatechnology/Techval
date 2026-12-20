import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { REGULATORY_FRAMEWORKS } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Quality and Compliance — GMP, GAMP 5 & Data Integrity Alignment",
  description:
    "Learn how Techval™ Services aligns engineering, validation, CSV, and documentation workflows with FDA 21 CFR Part 11, EU Annex 11, GAMP 5, WHO-GMP, EU-GMP, MHRA, and ALCOA+.",
  alternates: { canonical: "/quality-compliance" },
};

const ALCOA_ITEMS = [
  { term: "Attributable", detail: "Unique individual user IDs and electronic signatures linking actions to operators." },
  { term: "Legible", detail: "Clear, human-readable records, protocols, and exported audit logs." },
  { term: "Contemporaneous", detail: "Time-synchronized systems recording events and approvals as they occur." },
  { term: "Original", detail: "Preserved primary raw electronic data, metadata, and approved master records." },
  { term: "Accurate", detail: "Calibrated instrumentation, validated calculations, and verified audit trails." },
  { term: "Complete, Consistent, Enduring & Available (+)", detail: "Verified backup/restore, controlled retention, and rapid inspection retrieval." },
];

export default function QualityCompliancePage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Quality & Compliance" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Compliance Discipline
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Quality & Regulatory Compliance Alignment
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Our work is structured around clear scope definition, risk-based assessment, documented evidence, and alignment with each client’s Quality Management System.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
              Standards & Guidelines
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              Regulatory Alignment Areas
            </h2>
            <p className="mt-2 text-sm text-[#46545D]">
              The frameworks below describe the technical compliance areas Techval™ Services supports through engineering, validation, and consulting deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REGULATORY_FRAMEWORKS.map((fw) => (
              <div
                key={fw.code}
                className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="h-5 w-5 text-[#0A9B65]" aria-hidden="true" />
                  <h3 className="font-mono text-base font-bold text-[#123B4A]">
                    {fw.code}
                  </h3>
                </div>
                <p className="text-sm text-[#46545D] leading-relaxed">{fw.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F6F5EF] border-y border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#077D51] mb-2">
              Data Integrity Foundation
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              ALCOA+ Principles Across Operations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ALCOA_ITEMS.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-[#E5E2D7] bg-white p-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0A9B65]" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-[#20282D]">
                    {item.term}
                  </h3>
                </div>
                <p className="text-sm text-[#46545D] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/services/computer-system-validation"
              className="inline-flex items-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <span>Computer System Validation Scope</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services/regulatory-compliance"
              className="inline-flex items-center gap-2 rounded-md border border-[#123B4A] bg-white px-5 py-3 text-sm font-semibold text-[#123B4A]"
            >
              <span>Regulatory Consulting Services</span>
            </Link>
          </div>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
