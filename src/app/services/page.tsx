import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";
import { ServicesDirectoryClient } from "@/components/ServicesDirectoryClient";

export const metadata: Metadata = {
  title: "Services — Pharmaceutical Validation, CQV, GMP Support & Turnkey Projects",
  description:
    "Explore Techval™ Services across Airflow Visualization (AFVS), Computer System Validation (CSV/CSA/PLC), Pure Steam Quality Testing (PSQT), Thermal Validation, Temperature Mapping, Compressed Air & Gases Testing, HVAC Qualification, CQV, GMP Support, and Turnkey Pharmaceutical Projects.",
  alternates: { canonical: "/services" },
};

const QUICK_VALIDATION_TOPICS = [
  { label: "Airflow Visualization (AFVS)", href: "/services/airflow-visualization" },
  { label: "Pure Steam Quality (PSQT)", href: "/services/pure-steam-quality-testing" },
  { label: "Compressed Air & Nitrogen Gas", href: "/services/compressed-air-gas-validation" },
  { label: "Temperature Mapping", href: "/services/temperature-mapping" },
  { label: "HVAC Validation", href: "/services/hvac-cleanroom-validation" },
];

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="bg-[#10263A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Services" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4BF] mb-2">
            Pharmaceutical Validation &amp; Engineering Services
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Pharmaceutical Validation, CQV, GMP Support &amp; Turnkey Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Ten specialized cleanroom validation, utility qualification, computerized system assurance, regulatory support, and turnkey engineering disciplines for life-sciences facilities.
          </p>
        </div>
      </section>

      {/* Priority Utility & Cleanroom Testing Quick Links */}
      <section className="py-6 bg-[#F7F6F1] border-b border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#075985]">
            <ShieldCheck className="h-4 w-4 text-[#087F66]" aria-hidden="true" />
            <span>Direct Utility &amp; Cleanroom Testing Access:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK_VALIDATION_TOPICS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="inline-flex items-center gap-1 rounded-md bg-white border border-[#B9C8CF] hover:border-[#087F66] px-3 py-1.5 text-xs font-semibold text-[#10263A] transition-colors"
              >
                <span>{t.label}</span>
                <ArrowRight className="h-3 w-3 text-[#087F66]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServicesDirectoryClient />

      <ConsultationBand />
    </>
  );
}
