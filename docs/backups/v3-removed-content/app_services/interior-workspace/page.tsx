import type { Metadata } from "next";
import { PRIMARY_SERVICES } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = PRIMARY_SERVICES.find((s) => s.id === "interior-workspace")!;

export const metadata: Metadata = {
  title: "Interior Design and Workspace Solutions — Corporate Offices & QC Labs",
  description:
    "Modern, functional and compliant workspace interiors: Corporate Office Interior Design, Modular Workstations, Executive Cabins, Conference Rooms, Reception & Lounge Areas, Laboratory & QC Room Design, and Turnkey Interior Execution.",
  alternates: { canonical: service.href },
};

export default function InteriorWorkspacePage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Techval™ Services designs and executes functional, aesthetic, and compliance-conscious workspaces for pharmaceutical corporate headquarters, quality control (QC) laboratories, microbiology suites, and administrative support areas.",
        "From executive cabins, conference rooms, and modular workstation floors to specialized QC laboratory layouts with cleanable surfaces and glass observation corridors, we deliver turnkey interior execution under one roof.",
      ]}
      capabilities={[
        "Integrated architectural space planning bridging administrative offices, reception lounges, and technical QC/microbiology laboratory zones.",
        "Modular workstation layouts, acoustic conference suites, and executive cabins built for durability and ergonomic workflow.",
        "Laboratory and QC room design emphasizing chemical-resistant surfaces, utilities routing, and clear visibility.",
        "Single-point turnkey interior execution coordinating civil finishes, partitions, lighting, MEP, and custom joinery.",
      ]}
      faqs={[
        {
          question: "Can Techval design both administrative offices and analytical/QC laboratories?",
          answer:
            "Yes. We handle Corporate Office Interior Design, Modular Workstations, Executive Cabins, Conference Rooms, and Reception Areas alongside specialized Laboratory & QC Room Design.",
        },
        {
          question: "Do you manage end-to-end execution or design only?",
          answer:
            "We provide Turnkey Interior Execution—covering space planning, material selection, civil/partition works, lighting, furniture integration, and final handover.",
        },
      ]}
    />
  );
}
