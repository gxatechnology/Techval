import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { PRIMARY_SERVICES } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = PRIMARY_SERVICES.find(
  (s) => s.id === "epoxy-flooring-waterproofing"
)!;

export const metadata: Metadata = {
  title: "Epoxy Flooring and Waterproofing Solutions — Cleanroom & Industrial Floors",
  description:
    "Durable pharmaceutical cleanroom & industrial flooring: Epoxy Flooring (4 mm / Heavy Duty), Sika, BASF & Fosroc product solutions, Warehouse & Parking Floors, Roof/Terrace/Basement Waterproofing, and Surface Preparation.",
  alternates: { canonical: service.href },
};

export default function EpoxyFlooringWaterproofingPage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Seamless, chemical-resistant, non-dusting flooring and reliable structural waterproofing are essential for GMP cleanrooms, formulation suites, pharmaceutical warehouses, and mechanical plant rooms.",
        "Techval™ Services executes heavy-duty 4 mm epoxy flooring systems, industrial warehouse and parking coatings, and multi-layer roof, terrace, and basement waterproofing—backed by disciplined mechanical surface preparation and application quality control.",
      ]}
      capabilities={[
        "Mechanical surface preparation (grinding, crack treatment, moisture barrier priming) ensuring long-term substrate adhesion.",
        "Cleanroom-grade and heavy-duty 4 mm epoxy flooring engineered to resist cleaning disinfectants, pallet traffic, and chemical spills.",
        "Application using proven industrial material systems from Sika, BASF, and Fosroc matched to site environmental conditions.",
        "Comprehensive waterproofing systems protecting roofs, terraces, and underground basements from moisture ingress.",
      ]}
      faqs={[
        {
          question: "Why is surface preparation emphasized before epoxy flooring application?",
          answer:
            "Substrate moisture, laitance, and micro-cracks are the primary causes of epoxy delamination. Thorough mechanical preparation, profiling, and primer sealing ensure durable bonding under heavy industrial and cleanroom washdown cycles.",
        },
        {
          question: "What product brands are used for flooring and waterproofing?",
          answer:
            "As outlined in our corporate brochure, we execute projects using proven material systems such as Sika, BASF, and Fosroc selected according to structural and chemical resistance requirements.",
        },
      ]}
    >
      {/* Factual Material Representation Disclosure */}
      <section className="py-10 bg-[#F4F8F7] border-t border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-white border border-[#DBE4E2] p-5 flex items-start gap-3">
            <ShieldAlert
              className="h-5 w-5 text-[#075985] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="text-xs sm:text-sm text-[#46545D] leading-relaxed">
              <strong className="text-[#20282D]">Material Specification Note:</strong>{" "}
              References to Sika, BASF, and Fosroc indicate established industrial flooring and waterproofing material systems utilized during execution. Techval™ Services does not claim authorized dealership, exclusive distribution rights, or formal OEM partnership status with these manufacturers unless independently confirmed in writing.
            </div>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
