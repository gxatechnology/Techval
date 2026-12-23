import type { Metadata } from "next";
import { CheckCircle2, ClipboardCheck, GraduationCap, ShieldCheck, Building } from "lucide-react";
import { APPROVED_SERVICES } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = APPROVED_SERVICES.find((s) => s.id === "gmp-support-services")!;

export const metadata: Metadata = {
  title: "GMP Support Services — Pharma Consulting, Training & Third-Party Audits",
  description:
    "GMP Support Services in India: SOPs, QMS, QC/LIMS/eBMR data compliance, ALCOA+ data integrity, gap & risk assessments, validation consulting, GMP training programs, and third-party audits.",
  alternates: { canonical: service.href },
};

const GMP_FOUR_PILLARS = [
  {
    code: "PILLAR 01",
    title: "GMP Support Services",
    icon: ClipboardCheck,
    items: [
      "GMP Compliance Support",
      "Documentation Review & Controlled Authoring",
      "SOP Development & Periodic Review",
      "Quality Management System (QMS) Support",
      "QC Compliance and QC Data Upload",
      "Data Integrity (ALCOA+) Assessment",
      "Audit Trail Review Governance",
      "LIMS Implementation & Master Data Creation",
      "GxP IT Infrastructure & Application Support",
      "Vendor Management & Qualification",
      "Regulatory Inspection Readiness",
      "eBMR, eBPR, ERP & Software Data Upload",
    ],
  },
  {
    code: "PILLAR 02",
    title: "Pharma Consulting",
    icon: Building,
    items: [
      "GMP Quality System Consulting",
      "Validation Master Plan & Validation Consulting",
      "Facility & Clean Utility Consulting",
      "CSV, CSA & Digital Compliance Consulting",
      "Commissioning, Qualification & Validation (CQV) Consulting",
      "Process Improvement & Workflow Alignment",
      "Regulatory Compliance Consulting",
      "Inspection Remediation Projects",
      "Greenfield Pharmaceutical Project Support",
    ],
  },
  {
    code: "PILLAR 03",
    title: "Training Programs",
    icon: GraduationCap,
    items: [
      "Good Manufacturing Practices (GMP) Training",
      "Good Distribution Practice (GDP) Training",
      "Data Integrity & ALCOA+ Principles Training",
      "CSV & Computer Software Assurance (CSA) Training",
      "GAMP® 5 Lifecycle Training",
      "CQV & Qualification Fundamentals",
      "HVAC Validation & Cleanroom Behaviour Training",
      "Thermal Validation & Mapping Training",
      "Regulatory Inspection Readiness Workshops",
    ],
  },
  {
    code: "PILLAR 04",
    title: "Third-Party Audit Services",
    icon: ShieldCheck,
    items: [
      "GMP Compliance Audits",
      "Internal Quality Audits",
      "Supplier & Vendor Qualification Audits",
      "Facility & Cleanroom Readiness Audits",
      "Quality Management System (QMS) Audits",
      "Data Integrity Audits (Hybrid & Electronic)",
      "Mock Regulatory Audits (FDA / EU / WHO)",
      "Gap Assessment Audits",
      "Audit Observation & CAPA Closure Support",
    ],
  },
] as const;

const KEY_DELIVERABLES = [
  "Gap Assessment Reports",
  "Third-Party & Mock Audit Reports",
  "Risk Assessments & Rationale Logs",
  "Approved SOPs & Quality Policies",
  "Structured CAPA Action Plans",
  "Customized Training Material & Slides",
  "Training Attendance Records",
  "Personnel Competency Assessments",
  "Validation Master Plans & Documentation",
  "Remediation Compliance Roadmaps",
  "Vendor Qualification Checklists",
  "Executive Summary Reports",
] as const;

export default function GmpSupportServicesPage() {
  return (
    <ServicePageShell
      service={service}
      serviceNumberOverride="09 / GMP SUPPORT SERVICES"
      overviewParagraphs={[
        "Techval™ Services provides comprehensive GMP Support Services, Pharma Consulting, Training Programs, and Third-Party Audit support for pharmaceutical, biotechnology, and medical device quality operations.",
        "From interim QMS/QC documentation and LIMS/eBMR/ERP master data compliance to gap assessments, mock regulatory inspections, and ALCOA+ competency workshops, our team helps bridge operational workload while sustaining inspection readiness.",
      ]}
      capabilities={[
        "End-to-end GMP Support covering SOP development, QMS/CAPA tracking, audit trail reviews, vendor qualification, LIMS master data, and eBMR/ERP compliance support.",
        "Targeted Pharma Consulting across greenfield project readiness, CSV/CQV strategy, remediation roadmaps, and inspection preparation.",
        "Role-tailored GMP, GDP, GAMP 5, CSV/CSA, HVAC, Thermal Validation, Cleanroom Behaviour, and ALCOA+ Training Programs with competency records.",
        "Objective Third-Party, Internal, Supplier, Data Integrity, and Mock Regulatory Audits backed by practical observation-closure guidance.",
      ]}
      faqs={[
        {
          question: "What areas are included under GMP Support Services?",
          answer:
            "Our GMP Support covers four structured pillars: ongoing GMP Compliance & QMS/LIMS/Data Support, Strategic Pharma Consulting & Remediation, Role-Based GMP/CSV/Cleanroom Training Programs, and Independent Third-Party & Mock Audits.",
        },
        {
          question: "Can Techval support data uploads and application governance for LIMS, eBMR, and ERP systems?",
          answer:
            "Yes. We provide structured compliance review, master data governance, GxP application/IT infrastructure support, and audit trail review aligned with 21 CFR Part 11 and EU Annex 11.",
        },
        {
          question: "Do training sessions include attendance and competency documentation?",
          answer:
            "Yes. Delivered training modules include structured training material, signed attendance records, and competency assessments suitable for client QA training matrices.",
        },
      ]}
    >
      {/* 4 Structured Pillars + Deliverables */}
      <section className="py-16 lg:py-20 bg-[#F4F7F8] border-t border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
              Integrated Quality & Compliance Coverage
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
              GMP Support, Consulting, Training & Audit Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GMP_FOUR_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#D7E0E4] bg-white p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#087F66]">
                      {pillar.code}
                    </span>
                    <Icon className="h-5 w-5 text-[#075985]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#18222C] mb-4">
                    {pillar.title}
                  </h3>
                  <ul className="space-y-2">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#475569]"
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
              );
            })}
          </div>

          <div className="rounded-xl border border-[#D7E0E4] bg-white p-6 sm:p-8">
            <h3 className="font-heading text-lg font-bold text-[#18222C] mb-4">
              Key Deliverables
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {KEY_DELIVERABLES.map((del) => (
                <div
                  key={del}
                  className="flex items-center gap-2 rounded-lg bg-[#F4F7F8] border border-[#D7E0E4] px-3.5 py-2.5 text-xs font-semibold text-[#18222C]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#075985] shrink-0" />
                  <span>{del}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
