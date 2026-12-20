import type { Metadata } from "next";
import { PRIMARY_SERVICES, TURNKEY_LIFECYCLE } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = PRIMARY_SERVICES.find(
  (s) => s.id === "turnkey-pharmaceutical-projects"
)!;

export const metadata: Metadata = {
  title: "Turnkey Pharmaceutical Projects — Concept to Commissioning",
  description:
    "End-to-end turnkey pharmaceutical project execution: GMP layout design, cleanrooms, HVAC, electrical & instrumentation, utility piping, water systems, SCADA, equipment installation, commissioning & qualification.",
  alternates: { canonical: service.href },
};

export default function TurnkeyPharmaceuticalProjectsPage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Techval™ Services delivers single-point turnkey project execution for pharmaceutical and life-sciences manufacturing facilities—integrating architectural zoning, cleanroom infrastructure, HVAC, critical utilities, process piping, automation, and qualification under one coordinated schedule.",
        "Rather than splitting accountability across disconnected contractors, our engineering and validation teams embed GMP requirements from early concept layout through commissioning, qualification protocols, and final regulatory documentation handover.",
      ]}
      capabilities={[
        "Coordinated personnel, material, and waste flow zoning aligned with WHO-GMP, EU-GMP, and US FDA facility design expectations.",
        "Integrated mechanical, electrical, instrumentation, cleanroom panel, and sanitary SS piping execution.",
        "Synchronized purified water (PW), WFI, clean steam, and SCADA/automation engineering with built-in CSV readiness.",
        "Structured Factory Acceptance (FAT), Site Acceptance (SAT), Commissioning, and DQ/IQ/OQ/PQ handover dossiers.",
      ]}
      faqs={[
        {
          question: "What does Techval's turnkey scope cover from concept to commissioning?",
          answer:
            "Our turnkey scope encompasses Facility Planning & GMP Layout Design, Cleanroom Design & Installation, HVAC System Design & Qualification, Electrical & Instrumentation, Utility & Process Piping, Water System Integration, Automation & SCADA Solutions, Process Equipment Installation, Commissioning & Qualification, Validation Documentation, and Regulatory Compliance Support.",
        },
        {
          question: "Can Techval handle brownfield facility upgrades alongside greenfield plants?",
          answer:
            "Yes. We support both greenfield pharmaceutical manufacturing facilities and brownfield cleanroom, HVAC, water system, or utility expansions with phased execution to minimize disruption to active operations.",
        },
        {
          question: "Is validation documentation included in turnkey project delivery?",
          answer:
            "Yes. Validation documentation—including Design Qualification, IQ/OQ/PQ protocols, HVAC & cleanroom qualification, and SCADA/CSV alignment—is integrated directly into project handover.",
        },
      ]}
    >
      {/* Visual 8-Stage Project Lifecycle */}
      <section className="py-16 lg:py-20 bg-[#F4F8F7] border-t border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#077D51] mb-2">
              End-to-End Execution Methodology
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              Turnkey Project Lifecycle
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#46545D]">
              Concept &rarr; Planning &rarr; Design &rarr; Engineering &rarr; Installation &rarr; Commissioning &rarr; Qualification &rarr; Documentation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TURNKEY_LIFECYCLE.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-[#DBE4E2] bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-white bg-[#075985] px-2.5 py-1 rounded">
                    {stage.step}
                  </span>
                  <span className="text-xs font-semibold text-[#077D51]">Phase {stage.step}</span>
                </div>
                <h3 className="font-heading text-lg font-bold text-[#20282D]">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#46545D] leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
