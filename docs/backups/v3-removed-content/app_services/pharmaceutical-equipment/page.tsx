import type { Metadata } from "next";
import { PRIMARY_SERVICES } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";
import { EquipmentCatalogueClient } from "@/components/EquipmentCatalogueClient";

const service = PRIMARY_SERVICES.find(
  (s) => s.id === "pharmaceutical-equipment"
)!;

export const metadata: Metadata = {
  title: "Pharmaceutical Equipment Supply — Cleanroom & Process Equipment",
  description:
    "B2B pharmaceutical equipment supply: AHUs, Dynamic & Static Pass Boxes, LAF, RLAF, Biosafety Cabinets, Air Showers, Terminal HEPA Modules, Cleanroom Panels, Sterile Vessels, CIP/SIP, Filtration & SS Piping.",
  alternates: { canonical: service.href },
};

export default function PharmaceuticalEquipmentPage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Techval™ Services supplies and supports cleanroom containment equipment and sanitary stainless steel process systems engineered for GMP-regulated pharmaceutical, biotechnology, medical device, and hospital sterile facilities.",
        "Every equipment item is scoped directly against your facility layout, process requirements, and User Requirements Specification (URS)—with optional installation, commissioning, and IQ/OQ/PQ qualification support.",
      ]}
      capabilities={[
        "Complete cleanroom hardware suite: AHUs, pass boxes, LAF/RLAF stations, biosafety cabinets, air showers, terminal HEPA housings, and modular panels.",
        "Sanitary stainless steel process solutions: sterile vessels, mixing/storage tanks, CIP/SIP systems, pressure & filtration vessels, transfer skids, and SS piping.",
        "Seamless alignment with cleanroom HVAC balancing and Equipment Qualification (IQ/OQ/PQ) protocols.",
        "Custom technical quotation workflow tailored to capacity, room classification, and utility requirements without speculative pricing.",
      ]}
      faqs={[
        {
          question: "How do I request technical specifications or a commercial quotation?",
          answer:
            "Select 'Request a Quote' on any equipment item in the catalogue below. Our engineering team will coordinate with your URS, capacity, material-of-construction, and cleanroom grade requirements.",
        },
        {
          question: "Does Techval also provide installation and IQ/OQ qualification for supplied equipment?",
          answer:
            "Yes. Equipment supply can be paired with site installation, HVAC/utility hookup, and complete Installation, Operational, and Performance Qualification (IQ/OQ/PQ) documentation.",
        },
        {
          question: "Are online checkout or fixed catalog prices displayed?",
          answer:
            "No. Pharmaceutical cleanroom and process equipment is configured to site-specific URS parameters, dimensional layouts, and instrumentation scope, so quotations are issued formally after technical review.",
        },
      ]}
    >
      <EquipmentCatalogueClient />
    </ServicePageShell>
  );
}
