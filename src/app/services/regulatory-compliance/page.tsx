import type { Metadata } from "next";
import { PRIMARY_SERVICES } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = PRIMARY_SERVICES.find(
  (s) => s.id === "regulatory-compliance"
)!;

export const metadata: Metadata = {
  title: "Regulatory and Compliance Consulting — GMP Quality Systems & Audit Readiness",
  description:
    "Pharmaceutical regulatory & compliance consulting: SOP & Protocol Development, Validation Master Plan (VMP), Risk Assessment, Data Integrity, Audit Readiness, Vendor Qualification, Gap Assessment, QMS Documentation & GMP Workshops.",
  alternates: { canonical: service.href },
};

export default function RegulatoryCompliancePage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Techval™ Services partners with pharmaceutical, biotechnology, and medical device quality teams to establish, remediate, and sustain compliant quality management systems and inspection-ready documentation.",
        "Our consulting approach focuses on practical operational alignment: translating regulatory expectations into clear SOPs, structured Validation Master Plans (VMPs), documented risk assessments, and ALCOA+ data integrity controls tailored to your site's workflows.",
      ]}
      capabilities={[
        "End-to-end authoring and harmonization of SOPs, Validation Master Plans (VMP), and QMS documentation.",
        "Structured Gap Assessments, Quality Risk Management (QRM) studies, and Data Integrity remediation plans.",
        "Vendor Qualification support and practical Audit Readiness preparation ahead of regulatory or client inspections.",
        "Interactive GMP Training & Technical Workshops equipping plant engineers, QA, and QC teams with day-to-day compliance discipline.",
      ]}
      faqs={[
        {
          question: "How does Techval support audit readiness without making unrealistic guarantees?",
          answer:
            "We conduct structured documentation reviews, gap assessments, mock walkthroughs, and remediation tracking against WHO-GMP, EU-GMP, US FDA, and MHRA expectations so your team enters inspections organized and well-documented. Formal inspection outcomes always depend on site execution and regulatory assessment.",
        },
        {
          question: "Can you customize SOPs and VMPs to our existing QMS templates?",
          answer:
            "Yes. All SOPs, protocols, and Validation Master Plans are developed directly in alignment with your site's numbering, approval, and document control conventions.",
        },
        {
          question: "What do your Training & GMP Workshops cover?",
          answer:
            "Workshops cover ALCOA+ Data Integrity, Computer System Validation fundamentals, HVAC/cleanroom monitoring practices, deviation/CAPA discipline, and qualification documentation standards.",
        },
      ]}
    />
  );
}
