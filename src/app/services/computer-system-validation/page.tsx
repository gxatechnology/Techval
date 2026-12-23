import type { Metadata } from "next";
import { CheckCircle2, Cpu, ShieldCheck, Layers } from "lucide-react";
import {
  APPROVED_SERVICES,
  CSV_SYSTEMS_SUPPORTED,
  CSV_TECHNICAL_SCOPE,
} from "@/data/services";
import { REGULATORY_FRAMEWORKS } from "@/data/company";
import { ServicePageShell } from "@/components/ServicePageShell";

const csvService = APPROVED_SERVICES.find(
  (s) => s.id === "computer-system-validation"
)!;

export const metadata: Metadata = {
  title: "Computer System Validation (CSV/CSA/PLC) — GAMP 5 & 21 CFR Part 11",
  description:
    "Computer System Validation (CSV), Computer Software Assurance (CSA), and PLC/SCADA Automation Validation for ERP, LIMS, QMS, DMS, TMS, MES, BMS, and EMS across on-premise, cloud, and SaaS.",
  alternates: { canonical: csvService.href },
};

const CSV_PRACTICE_BLOCKS = [
  {
    title: "Enterprise & GxP Software Validation (CSV)",
    points: [
      "ERP, LIMS, QMS, DMS, TMS, BMS, EMS, MES & eBMR systems",
      "Custom-built and configurable software platforms",
      "On-premise, cloud, hybrid, and SaaS GxP deployments",
      "Used across QA, QC, Manufacturing, Engineering, IT, R&D, Supply Chain & Regulatory",
    ],
  },
  {
    title: "PLC & Automation System Validation",
    points: [
      "PLC, HMI, SCADA, DCS & BMS automated control systems",
      "Manufacturing process equipment & clean utility skids",
      "IO verification & functional logic/sequence testing",
      "Alarm, interlock, fail-safe & MES/ERP integration checks",
    ],
  },
  {
    title: "Computer Software Assurance (CSA)",
    points: [
      "Criticality and risk-based FDA CSA system assessment",
      "Streamlined, non-scripted / ad-hoc testing for lower-risk functions",
      "Assurance activities focused directly on patient safety & product quality",
      "SaaS/cloud update assurance & inspection-ready summary records",
    ],
  },
  {
    title: "Gap & Risk Assessments",
    points: [
      "21 CFR Part 11 & EU GMP Annex 11 compliance gap reviews",
      "Data Integrity (ALCOA+) controls & hybrid record assessment",
      "System impact, intended use & functional risk assessment",
      "Remediation roadmap, action plan & periodic review discipline",
    ],
  },
] as const;

export default function ComputerSystemValidationPage() {
  return (
    <ServicePageShell
      service={csvService}
      serviceNumberOverride="02 / CSV • CSA • PLC"
      overviewParagraphs={[
        "Techval™ Services delivers risk-based Computer System Validation (CSV), FDA Computer Software Assurance (CSA), and PLC/SCADA Automation Validation aligned with GAMP® 5, FDA 21 CFR Part 11, EU GMP Annex 11, WHO-GMP, and ALCOA+ data integrity principles.",
        "From GxP enterprise applications (ERP, LIMS, QMS, DMS, TMS, MES) across on-premise, cloud, and SaaS architectures to shop-floor PLC, HMI, SCADA, DCS, EMS, and BMS automation, we structure lifecycle deliverables—from URS/FRS/HDS/SDS and Traceability Matrix through IQ/OQ/PQ, IO/interlock verification, audit trails, backup/restore, and periodic review.",
      ]}
      capabilities={[
        "Full GAMP 5 CSV lifecycle: Validation Plan, System Impact & Risk Assessment, URS/FRS/HDS/SDS, Traceability Matrix, IQ/OQ/PQ, and Validation Summary Reports.",
        "PLC & Automation Validation covering IO point verification, alarm & safety interlocks, fail-safe responses, and MES/ERP integration.",
        "Risk-based Computer Software Assurance (CSA) matching verification rigor to patient, product, and data integrity risk.",
        "21 CFR Part 11 & ALCOA+ Gap Assessments covering electronic signatures, audit trails, role-based security, and backup/restore validation.",
      ]}
      faqs={[
        {
          question: "Which computerized and automated systems does Techval validate?",
          answer:
            "Coverage includes PLC-HMI equipment panels, SCADA, DCS, EMS, BMS, MES/eBMR, LIMS, QMS, DMS, TMS, and ERP platforms across on-premise, cloud, hybrid, and SaaS installations.",
        },
        {
          question: "How do CSV and Computer Software Assurance (CSA) work together?",
          answer:
            "High-risk product-impact and data-integrity functions receive rigorous scripted OQ/PQ verification, while lower-risk or out-of-the-box functions utilize streamlined CSA critical-thinking and risk-based testing—eliminating low-value paperwork while strengthening inspection defensibility.",
        },
        {
          question: "Do you validate QMS, DMS, and TMS software platforms?",
          answer:
            "Yes. Software validation for Document Management (DMS), Quality Management (QMS), Training Management (TMS), LIMS, and ERP workflows is delivered inside our CSV/CSA practice without selling unrelated standalone software.",
        },
      ]}
    >
      {/* CSV / CSA / PLC 4 Practice Pillars */}
      <section className="py-16 lg:py-20 bg-[#F4F7F8] border-t border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#087F66] mb-2">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>CSV / CSA / PLC Architecture</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
              Software, Automation & Data Integrity Scope
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CSV_PRACTICE_BLOCKS.map((blk) => (
              <div
                key={blk.title}
                className="rounded-xl border border-[#D7E0E4] bg-white p-6 sm:p-7"
              >
                <h3 className="font-heading text-lg font-bold text-[#18222C] mb-4">
                  {blk.title}
                </h3>
                <ul className="space-y-2.5">
                  {blk.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-[#475569]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-[#087F66] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Systems + 17 Lifecycle Deliverables + Regulatory Alignment */}
      <section className="py-16 lg:py-20 bg-[#F7F6F1] border-t border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#D7E0E4] rounded-xl p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#075985] mb-2">
                <Cpu className="h-4 w-4 text-[#087F66]" aria-hidden="true" />
                <span>Systems Supported</span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#18222C] mb-5">
                Automated & Enterprise GxP Platforms
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CSV_SYSTEMS_SUPPORTED.map((sys) => (
                  <div
                    key={sys.code}
                    className="rounded-lg border border-[#D7E0E4] bg-[#F4F7F8] p-4"
                  >
                    <div className="font-mono text-sm font-bold text-[#075985]">
                      {sys.code}
                    </div>
                    <div className="mt-1 text-xs text-[#475569] leading-snug">
                      {sys.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#D7E0E4] rounded-xl p-6 sm:p-8">
              <h3 className="font-heading text-lg font-bold text-[#18222C] mb-4">
                Complete 17-Point CSV Lifecycle Deliverables
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CSV_TECHNICAL_SCOPE.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-[#18222C]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#087F66] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#10263A] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2DD4BF] mb-2">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Compliance Support Areas</span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-white mb-5">
                Regulatory Framework Alignment
              </h2>
              <div className="space-y-3">
                {REGULATORY_FRAMEWORKS.map((fw) => (
                  <div
                    key={fw.code}
                    className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-[#2DD4BF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-mono text-xs font-bold text-white">
                        {fw.code}
                      </div>
                      <p className="text-xs text-white/80 mt-0.5">{fw.scope}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-white/15 text-[11px] text-white/70 leading-relaxed">
              Note: CSV/CSA/PLC deliverables are executed to support alignment with regulatory expectations and each client’s Quality Management System; inspection readiness remains governed by client operational controls.
            </p>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
