import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FolderKanban, ShieldCheck, FileText, CheckCircle2 } from "lucide-react";
import { APPROVED_SERVICES, TURNKEY_LIFECYCLE } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Project Capabilities — Engineering & Validation Delivery Model",
  description:
    "Explore Techval™ Services project execution capabilities across cleanroom validation, Computer System Validation (CSV/CSA/PLC), utility testing, CQV, GMP support, and turnkey pharmaceutical engineering.",
  alternates: { canonical: "/projects" },
};

export default function ProjectCapabilitiesPage() {
  return (
    <>
      <section className="bg-[#10263A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Project Capabilities" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4BF] mb-2">
            Delivery Methodology & Execution
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Project Capabilities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Structured execution across greenfield and brownfield pharmaceutical facilities, validation campaigns, cleanroom utilities, and automated GxP systems.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Core Project Delivery Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-6">
              <ShieldCheck className="h-6 w-6 text-[#087F66] mb-3" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-[#18222C]">
                Clear Scope &amp; URS Definition
              </h2>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Every turnkey, HVAC, utility testing, CQV, or CSV engagement begins with structured scope mapping, GxP criticality evaluation, and regulatory alignment.
              </p>
            </div>
            <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-6">
              <FolderKanban className="h-6 w-6 text-[#075985] mb-3" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-[#18222C]">
                Eight-Stage Lifecycle Control
              </h2>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Disciplined execution from {TURNKEY_LIFECYCLE[0].title} through {TURNKEY_LIFECYCLE[7].title} with milestone verification and traceability checks.
              </p>
            </div>
            <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-6">
              <FileText className="h-6 w-6 text-[#087F66] mb-3" aria-hidden="true" />
              <h2 className="font-heading text-lg font-bold text-[#18222C]">
                Inspection-Ready Handover
              </h2>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Engagements conclude with traceable raw test records, instrument calibration certificates, deviation closures, and signed Validation Summary Reports.
              </p>
            </div>
          </div>

          {/* 8-Stage Methodology Grid */}
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F66] mb-2">
                Execution Blueprint
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
                How Facility &amp; Validation Projects Progress
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TURNKEY_LIFECYCLE.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-5"
                >
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#10263A] text-[#2DD4BF]">
                    STAGE {stage.step}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold text-[#18222C]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Links to All 10 Practice Areas */}
          <div className="rounded-2xl border border-[#D7E0E4] bg-[#F4F7F8] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#18222C]">
                  Technical Practice Areas Supported
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Select any discipline to review test parameters, protocol scope, and deliverables, or request a tailored capability overview during consultation.
                </p>
              </div>
              <Link
                href="/request-quote?service=Turnkey+Pharmaceutical+Projects"
                className="inline-flex items-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-5 py-3 text-sm font-semibold text-white transition-colors shrink-0"
              >
                <span>Request Technical Scoping</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {APPROVED_SERVICES.map((svc) => (
                <Link
                  key={svc.id}
                  href={svc.href}
                  className="rounded-lg border border-[#D7E0E4] bg-white px-4 py-3.5 hover:border-[#087F66] flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#087F66] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#18222C]">{svc.title}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#075985] shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
