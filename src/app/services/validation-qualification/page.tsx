import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";
import { PRIMARY_SERVICES, VALIDATION_DIVISIONS } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = PRIMARY_SERVICES.find(
  (s) => s.id === "validation-qualification"
)!;

export const metadata: Metadata = {
  title: "Validation and Qualification Services — All 12 Divisions",
  description:
    "Comprehensive GMP validation services: CSV, AFVS Smoke Studies, HVAC & Cleanroom Validation, Thermal Validation, Temperature Mapping, Compressed Air & Gas, CQV, Utility, Process, Cleaning, Sterilization & Calibration.",
  alternates: { canonical: service.href },
};

export default function ValidationQualificationPage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Techval™ Services delivers risk-based pharmaceutical validation and qualification programs designed to establish documented, traceable evidence that facilities, utilities, equipment, processes, and computerized systems perform as intended.",
        "Every specialized validation discipline now has its own dedicated technical page below—outlining test parameters, supported equipment, workflow steps, required inputs, deliverables, and applicable regulatory references.",
      ]}
      capabilities={[
        "Full lifecycle protocol authoring (VMP, DQ, IQ, OQ, PQ, and Validation Summary Reports) tailored to your Quality Management System.",
        "Dedicated GAMP 5 Computer System Validation (CSV) practice for PLC-HMI, SCADA, EMS, BMS, LIMS, QMS, DMS, TMS, and ERP.",
        "Field execution for HVAC balancing, cleanroom classification, airflow visualization (smoke studies), thermal validation, and multi-point temperature mapping.",
        "Point-of-use compressed air & gas qualification, CQV, utility, process, cleaning, sterilization, and traceable instrument calibration support.",
      ]}
      faqs={[
        {
          question: "Can we engage Techval for individual validation studies as well as plant-wide VMP execution?",
          answer:
            "Yes. Clients regularly engage us for targeted studies—such as a warehouse temperature mapping campaign, Grade A/B smoke study, or SCADA CSV package—as well as complete facility qualification.",
        },
        {
          question: "Do you execute protocols on-site and compile final signed dossiers?",
          answer:
            "Yes. Our validation team handles protocol drafting aligned with your SOP numbering, on-site study execution, deviation assessment, and final Validation Summary Reporting.",
        },
      ]}
    >
      {/* All 12 Dedicated Validation & Calibration Pages */}
      <section className="py-16 lg:py-20 bg-[#F4F7F8] border-t border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
              Dedicated Technical Pages
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
              Explore Each Validation & Calibration Discipline
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALIDATION_DIVISIONS.map((div, index) => (
              <Link
                key={div.id}
                href={div.href}
                className={`group rounded-xl border p-6 flex flex-col justify-between transition-all ${
                  div.featured
                    ? "bg-white border-[#B9C8CF] hover:border-[#087F66] shadow-2xs"
                    : "bg-white/95 border-[#D7E0E4] hover:border-[#075985]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#10263A] text-[#2DD4BF]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {div.featured && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#087F66]">
                        <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                        Priority Practice
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#18222C] group-hover:text-[#075985]">
                    {div.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {div.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#D7E0E4] flex items-center justify-between text-xs font-semibold text-[#087F66]">
                  <span>Open Dedicated Page</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
