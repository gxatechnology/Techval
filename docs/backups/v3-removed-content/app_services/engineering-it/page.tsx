import type { Metadata } from "next";
import Link from "next/link";
import { Wrench, Gauge, Server, ShieldCheck, ArrowRight } from "lucide-react";
import { PRIMARY_SERVICES } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = PRIMARY_SERVICES.find((s) => s.id === "engineering-it")!;

export const metadata: Metadata = {
  title: "Engineering and IT Solutions — SCADA, Networking & Calibration Support",
  description:
    "Integrated pharmaceutical engineering and IT solutions: Compressed Air & Gas Systems, SCADA & Automation, IT Infrastructure & Networking, Server & Data Backup, Environmental Monitoring Systems (EMS), and Calibration & Maintenance Support.",
  alternates: { canonical: service.href },
};

export default function EngineeringItPage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Modern regulated manufacturing relies on tightly integrated plant utilities, automated control layers, and resilient IT infrastructure. Techval™ Services supports both industrial engineering systems and validated enterprise IT backbones.",
        "From compressed air and process gas lines to SCADA/EMS automation, structured networking, data backup resilience, and ongoing Calibration & Maintenance Support, our solutions bridge operational reliability with GMP data integrity.",
      ]}
      capabilities={[
        "Industrial utility engineering for Compressed Air & Gas Systems alongside Environmental Monitoring Systems (EMS).",
        "SCADA and PLC automation integration built with audit trails, alarm logging, and CSV readiness.",
        "Regulated IT Infrastructure, segmented plant-to-enterprise networking, and Server & Data Backup architecture supporting business continuity.",
        "Dedicated Calibration & Maintenance Support programs keeping critical sensors, controllers, and facility utilities within verified tolerances.",
      ]}
      faqs={[
        {
          question: "Does Techval provide ongoing Calibration and Maintenance Support?",
          answer:
            "Yes. Calibration and Maintenance Support is a dedicated pillar of our Engineering & IT practice—helping sites maintain instrument accuracy, calibration schedules, and documented preventive maintenance records.",
        },
        {
          question: "How do your IT Infrastructure and Server Backup solutions support GMP compliance?",
          answer:
            "We design structured network segmentation, access governance, and verified server backup & restore workflows aligned with GxP data retention and disaster-recovery expectations.",
        },
        {
          question: "Can Environmental Monitoring Systems (EMS) and SCADA deployments be paired with CSV?",
          answer:
            "Yes. Engineering & IT deployments can be seamlessly combined with our Computer System Validation (CSV) team for complete IQ/OQ/PQ and 21 CFR Part 11 support.",
        },
      ]}
    >
      {/* Prominent Calibration & Maintenance + Infrastructure Highlights */}
      <section className="py-16 lg:py-20 bg-[#F4F8F7] border-t border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-xl bg-[#123B4A] text-white p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded bg-white/10 px-3 py-1 text-xs font-semibold text-[#6EE7B7] mb-4">
                  <Gauge className="h-4 w-4" aria-hidden="true" />
                  <span>Featured Engineering Pillar</span>
                </div>
                <h2 className="font-heading text-2xl font-bold text-white">
                  Calibration & Maintenance Support
                </h2>
                <p className="mt-3 text-sm text-white/85 leading-relaxed">
                  Consistent measurement accuracy across temperature, differential pressure, humidity, flow, and process instrumentation is foundational to GMP product quality and thermal validation.
                </p>
              </div>
              <ul className="mt-6 pt-5 border-t border-white/15 space-y-2 text-xs text-white/85">
                <li>• Scheduled calibration tracking & tolerance verification</li>
                <li>• Preventive maintenance support for utilities & HVAC sensors</li>
                <li>• Traceable documentation aligned with site quality SOPs</li>
              </ul>
              <Link
                href="/services/calibration"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#2DD4BF] hover:underline"
              >
                <span>View Dedicated Calibration Services Page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-white border border-[#DBE4E2] p-6">
                <Wrench className="h-5 w-5 text-[#0A9B65] mb-3" aria-hidden="true" />
                <h3 className="font-heading text-base font-bold text-[#20282D]">
                  Plant Utilities & Automation
                </h3>
                <p className="mt-1.5 text-sm text-[#46545D]">
                  Compressed air & gas distribution, SCADA supervisory control, and real-time Environmental Monitoring Systems (EMS).
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#DBE4E2] p-6">
                <Server className="h-5 w-5 text-[#075985] mb-3" aria-hidden="true" />
                <h3 className="font-heading text-base font-bold text-[#20282D]">
                  IT Infrastructure & Data Backup
                </h3>
                <p className="mt-1.5 text-sm text-[#46545D]">
                  Resilient plant networking, server architecture, and structured backup/restore workflows protecting GxP electronic records.
                </p>
              </div>
              <div className="sm:col-span-2 rounded-xl bg-white border border-[#DBE4E2] p-6 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-[#077D51] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-base font-bold text-[#20282D]">
                    Built for Integrated Qualification
                  </h3>
                  <p className="mt-1 text-sm text-[#46545D]">
                    Every utility, SCADA node, EMS sensor, and server backup setup is engineered cleanly for downstream IQ/OQ/PQ and CSV compliance verification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
