import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, CheckCircle2 } from "lucide-react";
import { PRIMARY_SERVICES, VALIDATION_DIVISIONS } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = PRIMARY_SERVICES.find(
  (s) => s.id === "validation-qualification"
)!;

export const metadata: Metadata = {
  title: "Validation and Qualification Services — IQ/OQ/PQ, HVAC, Thermal & CSV",
  description:
    "Comprehensive GMP validation services: Computer System Validation (CSV), Equipment Qualification (IQ/OQ/PQ), Utility, Process, Cleaning, HVAC & Cleanroom, Thermal Mapping, Smoke Study, Sterilization, and Compressed Air/Gas Validation.",
  alternates: { canonical: service.href },
};

export default function ValidationQualificationPage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Techval™ Services delivers comprehensive validation and qualification programs designed to establish documented, traceable evidence that pharmaceutical systems, utilities, equipment, and manufacturing processes consistently perform as intended.",
        "Our validation specialists follow risk-based methodologies aligned with WHO-GMP, EU-GMP, US FDA, MHRA, GAMP 5, and 21 CFR Part 11 expectations—covering all ten core validation disciplines from Computer System Validation to Compressed Air & Gas Validation.",
      ]}
      capabilities={[
        "Full lifecycle protocol authoring (VMP, DQ, IQ, OQ, PQ, and Validation Summary Reports) tailored to your Quality Management System.",
        "Dedicated GAMP 5 Computer System Validation (CSV) practice for automated equipment, SCADA, EMS/BMS, and enterprise GxP software.",
        "Field execution for HVAC balancing, cleanroom classification, airflow visualization (smoke studies), and multi-point thermal mapping.",
        "Risk-based deviation evaluation, acceptance criteria verification, and inspection-ready audit documentation packages.",
      ]}
      faqs={[
        {
          question: "Which ten validation divisions does Techval Services cover?",
          answer:
            "We cover Computer System Validation (CSV), Equipment Qualification (IQ/OQ/PQ), Utility Qualification, Process Validation, Cleaning Validation, HVAC & Cleanroom Validation, Thermal Validation & Temperature Mapping, Airflow Visualization (Smoke Study), Sterilization Validation, and Compressed Air & Gas Validation.",
        },
        {
          question: "Do you execute protocols on-site as well as author the documentation?",
          answer:
            "Yes. Our engineers support both protocol authoring aligned with your site SOPs and on-site execution, data analysis, deviation handling, and final summary reporting.",
        },
        {
          question: "Where can I view the detailed Computer System Validation (CSV) scope?",
          answer:
            "You can visit our dedicated Computer System Validation page to review all 17 CSV technical deliverables and supported systems including PLC-HMI, SCADA, EMS, BMS, LIMS, QMS, DMS, TMS, and ERP.",
        },
      ]}
    >
      {/* All 10 Validation Divisions */}
      <section className="py-16 lg:py-20 bg-[#F4F8F7] border-t border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
              Ten Specialized Validation Divisions
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              Complete Validation & Qualification Portfolio
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALIDATION_DIVISIONS.map((div, index) => (
              <div
                key={div.id}
                className={`rounded-xl border p-6 sm:p-7 flex flex-col justify-between ${
                  div.featured
                    ? "bg-[#F6F5EF] border-[#075985] shadow-sm md:col-span-2"
                    : "bg-white border-[#DBE4E2]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#123B4A] text-white">
                      DIVISION {String(index + 1).padStart(2, "0")}
                    </span>
                    {div.featured && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#077D51]">
                        <Cpu className="h-4 w-4" aria-hidden="true" />
                        Primary Specialized Practice
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#20282D]">
                    {div.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#46545D] leading-relaxed">
                    {div.summary}
                  </p>
                </div>

                {"href" in div && div.href ? (
                  <div className="mt-5 pt-4 border-t border-[#E0DDD1] flex flex-wrap items-center gap-4">
                    <Link
                      href={div.href}
                      className="inline-flex items-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                    >
                      <span>View Dedicated CSV Technical Scope</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#46545D]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0A9B65]" />
                      PLC-HMI • SCADA • EMS • BMS • LIMS • QMS • DMS • TMS • ERP
                    </span>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
