import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { APPROVED_SERVICES, TURNKEY_LIFECYCLE } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";
import { EquipmentCatalogueClient } from "@/components/EquipmentCatalogueClient";

const service = APPROVED_SERVICES.find(
  (s) => s.id === "turnkey-pharmaceutical-projects"
)!;

const TURNKEY_INCLUSIONS = [
  "Project Planning & Feasibility",
  "Facility Design & GMP Engineering",
  "Cleanroom Construction (Modular Panels, Air Showers, Pass Boxes)",
  "HVAC & Clean Utility Systems (AHUs, PW, WFI, Pure Steam, Gas)",
  "Process & Containment Equipment Installation & Sanitary SS Piping",
  "Electrical, PLC, SCADA & Automation Solutions",
  "QC & Microbiology Laboratory Setup",
  "GMP Documentation & Regulatory Compliance",
  "Audit Readiness & Inspection Support",
  "Training, Annual Maintenance & Requalification Support",
] as const;

export const metadata: Metadata = {
  title: "Turnkey Pharmaceutical Projects — End-to-End Engineering & Compliance",
  description:
    "End-to-end Turnkey Pharmaceutical Projects: feasibility, GMP layout, cleanroom construction, HVAC & clean utilities, process equipment, PLC/SCADA automation, QC lab setup & CQV handover.",
  alternates: { canonical: service.href },
};

export default function TurnkeyPharmaceuticalProjectsPage() {
  return (
    <ServicePageShell
      service={service}
      serviceNumberOverride="10 / TURNKEY PHARMA PROJECTS"
      overviewParagraphs={[
        "Techval™ Services delivers comprehensive turnkey execution for pharmaceutical, biopharmaceutical, medical device, and healthcare facilities—integrating project planning, cleanroom construction, HVAC & clean utilities, process equipment installation, PLC/SCADA automation, QC/microbiology laboratory setup, and CQV qualification under one coordinated team.",
        "Rather than splitting accountability across disconnected contractors, our engineering and validation specialists embed GMP compliance, cleanroom hygiene, and CSV readiness from concept layout through lifecycle requalification support.",
      ]}
      capabilities={[
        "Coordinated personnel, material, and waste flow zoning aligned with WHO-GMP, EU-GMP, US FDA, PIC/S, and ISO 14644 expectations.",
        "Integrated cleanroom construction, HVAC/AHU engineering, clean utility distribution (PW, WFI, Pure Steam, Nitrogen/Air), and sanitary SS316L piping.",
        "Synchronized electrical, PLC, HMI, SCADA, and EMS automation with GAMP 5 CSV and CQV handover dossiers.",
        "Turnkey QC analytical & microbiology lab readiness backed by audit readiness, team training, and annual requalification planning.",
      ]}
      faqs={[
        {
          question: "What does Techval's Turnkey Pharmaceutical Projects scope cover?",
          answer:
            "Scope spans Project Planning & Feasibility, Facility Design & Engineering, Cleanroom Construction, HVAC & Clean Utility Systems, Process Equipment Installation, Electrical/PLC/SCADA Automation, QC & Microbiology Lab Setup, GMP Documentation, Audit Readiness, and Training/Annual Requalification Support.",
        },
        {
          question: "Can Techval handle brownfield facility expansions alongside greenfield sites?",
          answer:
            "Yes. We execute both greenfield manufacturing facilities and brownfield cleanroom, HVAC, utility loop, or laboratory expansions with phased shutdown planning.",
        },
        {
          question: "Are cleanroom & process equipment units supplied standalone or as part of turnkey/CQV scope?",
          answer:
            "Technical cleanroom containment equipment (AHUs, Pass Boxes, LAF, RLAF, BSCs, Air Showers, Terminal HEPA Modules, Panels) and sanitary process equipment (Vessels, CIP/SIP, Filtration, SS Piping) are integrated strictly within Turnkey Projects and CQV engineering delivery.",
        },
      ]}
    >
      {/* 10 Turnkey Inclusions + 8-Stage Execution Lifecycle */}
      <section className="py-16 lg:py-20 bg-[#F4F7F8] border-t border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-xl border border-[#D7E0E4] bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
              Comprehensive Delivery Scope
            </p>
            <h2 className="font-heading text-2xl font-bold text-[#18222C] mb-5">
              Our Turnkey Services Include
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TURNKEY_INCLUSIONS.map((inc) => (
                <div
                  key={inc}
                  className="flex items-start gap-2.5 rounded-lg bg-[#F4F7F8] border border-[#D7E0E4] px-4 py-3 text-sm font-medium text-[#18222C]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#087F66] shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F66] mb-2">
                End-to-End Execution Methodology
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
                Eight-Stage Turnkey Project Lifecycle
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TURNKEY_LIFECYCLE.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-xl border border-[#D7E0E4] bg-white p-5 shadow-2xs"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-white bg-[#075985] px-2.5 py-1 rounded">
                      {stage.step}
                    </span>
                    <span className="text-xs font-semibold text-[#087F66]">
                      Phase {stage.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#18222C]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EquipmentCatalogueClient />
    </ServicePageShell>
  );
}
