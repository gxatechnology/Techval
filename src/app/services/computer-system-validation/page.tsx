import type { Metadata } from "next";
import { CheckCircle2, Cpu, ShieldCheck, ShieldAlert } from "lucide-react";
import {
  CSV_SYSTEMS_SUPPORTED,
  CSV_TECHNICAL_SCOPE,
  type ServiceCategory,
} from "@/data/services";
import { APPROVAL_FLAGS, REGULATORY_FRAMEWORKS } from "@/data/company";
import { ServicePageShell } from "@/components/ServicePageShell";

const csvService: ServiceCategory = {
  id: "computer-system-validation",
  number: "01A",
  slug: "computer-system-validation",
  href: "/services/computer-system-validation",
  family: "validation",
  familyLabel: "Validation & Qualification",
  title: "Computer System Validation (CSV)",
  shortTitle: "Computer System Validation",
  tagline: "GAMP 5 Risk-Based Validation for GMP Computerized Systems",
  summary:
    "Comprehensive Computer System Validation supporting compliance with FDA 21 CFR Part 11, EU Annex 11, WHO-GMP, EU-GMP, US FDA requirements, and ALCOA+ data integrity principles.",
  heroImage: "/assets/images/v3/csv.svg",
  heroAlt: "Conceptual schematic of GAMP 5 Computer System Validation lifecycle for PLC, SCADA, EMS and GxP systems",
  isIllustrativePeople: false,
  subServices: [...CSV_TECHNICAL_SCOPE],
  industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices", "Hospitals & Healthcare"],
  relatedHrefs: [
    "/services/validation-qualification",
    "/services/regulatory-compliance",
    "/services/engineering-it",
  ],
};

export const metadata: Metadata = {
  title: "Computer System Validation (CSV) — GAMP 5 & 21 CFR Part 11 Services",
  description:
    "GAMP 5 Computer System Validation (CSV) in India for PLC-HMI, SCADA, EMS, BMS, LIMS, QMS, DMS, TMS, and ERP. URS/FRS/HDS/SDS, IQ/OQ/PQ, audit trail, backup/restore, and ALCOA+ data integrity support.",
  alternates: { canonical: csvService.href },
};

export default function ComputerSystemValidationPage() {
  return (
    <ServicePageShell
      service={csvService}
      serviceNumberOverride="02 / CSV"
      overviewParagraphs={[
        "Techval™ Services provides end-to-end Computer System Validation (CSV) using a structured, risk-based GAMP 5 approach for computerized and automated systems operating in regulated life-sciences facilities.",
        "From initial CSV Master Plan and URS/FRS/HDS/SDS authoring to IQ/OQ/PQ execution, audit trail checks, user access security verification, backup & restore testing, and periodic review, our deliverables are structured to support your quality system across FDA 21 CFR Part 11, EU Annex 11, WHO-GMP, EU-GMP, and US FDA compliance expectations.",
      ]}
      capabilities={[
        "Complete lifecycle documentation: CSV Master Plan, Validation Plan, URS, FRS, HDS, SDS, Risk & Impact Assessment, and Functional Risk Assessment.",
        "Rigorous verification of Audit Trails, Role-Based User Access & Security, Electronic Records & Electronic Signatures (ERES), and Backup & Restore procedures.",
        "Dedicated validation execution across PLC, HMI, SCADA, EMS, BMS, LIMS, QMS, DMS, TMS, and ERP platforms.",
        "Structured Deviation Handling, Validation Summary Reports (VSR), and Periodic Review & Revalidation programs aligned with ALCOA+ principles.",
      ]}
      faqs={[
        {
          question: "Which computerized systems does Techval validate?",
          answer:
            "Our CSV practice supports PLC-HMI equipment control panels, SCADA supervisory systems, Environmental Monitoring Systems (EMS), Building Management Systems (BMS), LIMS, QMS, DMS, TMS, and ERP environments.",
        },
        {
          question: "How do you address 21 CFR Part 11 and EU Annex 11 requirements?",
          answer:
            "We verify technical and procedural controls including unique user authentication, privilege segregation, immutable time-stamped audit trails, electronic signature linking, record retention, and verified backup/restore processes—supporting compliance alignment within your site quality system.",
        },
        {
          question: "Can Techval perform retrospective validation or periodic reviews for existing systems?",
          answer:
            "Yes. We perform gap assessments, functional risk evaluations, retrospective documentation remediation where appropriate, and scheduled periodic reviews to maintain ongoing validated status.",
        },
      ]}
    >
      {/* Supported Systems + Regulatory Alignment */}
      <section className="py-16 lg:py-20 bg-[#F6F5EF] border-t border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* 9 Supported Systems */}
          <div className="lg:col-span-6 bg-white border border-[#DBE4E2] rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#075985] mb-2">
              <Cpu className="h-4 w-4 text-[#0A9B65]" aria-hidden="true" />
              <span>Systems Supported</span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#20282D] mb-5">
              Automated & Enterprise GxP Systems
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CSV_SYSTEMS_SUPPORTED.map((sys) => (
                <div
                  key={sys.code}
                  className="rounded-lg border border-[#DBE4E2] bg-[#F4F8F7] p-4"
                >
                  <div className="font-mono text-sm font-bold text-[#075985]">
                    {sys.code}
                  </div>
                  <div className="mt-1 text-xs text-[#46545D] leading-snug">
                    {sys.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Regulatory Alignment */}
          <div className="lg:col-span-6 bg-[#10263A] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6EE7B7] mb-2">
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
                      className="h-4 w-4 text-[#6EE7B7] shrink-0 mt-0.5"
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
              Note: Validation activities are executed to support alignment with applicable regulatory guidelines and the client’s approved quality management system; regulatory inspection outcomes remain the responsibility of the regulated organization.
            </p>
          </div>
        </div>

        {/* CSA Governance Note */}
        <div id="csa-staging" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
          <div className="rounded-xl border border-[#D7E0E4] bg-white p-5 flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-[#075985] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              <strong className="text-[#18222C]">
                Computer Software Assurance (CSA) Scope Status:
              </strong>{" "}
              {APPROVAL_FLAGS.csaApproved
                ? "Risk-based FDA Computer Software Assurance (CSA) execution is supported alongside traditional GAMP 5 CSV."
                : "Techval™ Services delivers risk-based GAMP 5 CSV. Standalone FDA Computer Software Assurance (CSA) consulting scope is pending client confirmation prior to formal service listing."}
            </div>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
