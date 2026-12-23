import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { SPECIALIZED_VALIDATION_PAGES } from "@/data/validation-details";
import { SpecializedValidationPage } from "@/components/SpecializedValidationPage";
import { EquipmentCatalogueClient } from "@/components/EquipmentCatalogueClient";

const config = SPECIALIZED_VALIDATION_PAGES["commissioning-qualification-validation"];

const CQV_ASSET_GROUPS = [
  {
    title: "1. Facilities",
    items: [
      "Cleanrooms (ISO Class 5–9 / Grades A–D)",
      "QC & Microbiology Laboratories",
      "Pharmaceutical Warehouses",
      "Controlled Storage Areas",
    ],
  },
  {
    title: "2. Clean & Plant Utilities",
    items: [
      "Purified Water (PW) & Water for Injection (WFI)",
      "Pure Steam Generation & Distribution Systems",
      "Compressed Air, Process Gases & Nitrogen Systems",
      "Vacuum Systems, Chilled Water & Boiler Systems",
    ],
  },
  {
    title: "3. Process & Containment Equipment",
    items: [
      "Reactors, Mixing Vessels & Manufacturing Tanks",
      "CIP & SIP Systems, Autoclaves & Dry Heat Sterilizers",
      "Depyrogenation Tunnels, Ovens & Fluid Bed Dryers",
      "Granulators, Tablet Compression, Coating & Filling Machines",
    ],
  },
  {
    title: "4. Analytical & QC Laboratory Equipment",
    items: [
      "HPLC, GC & UV-Visible Spectrophotometers",
      "FTIR & TOC Analyzers",
      "Stability & Climatic Chambers",
      "Refrigerators & Deep Freezers",
    ],
  },
] as const;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.href },
};

export default function CommissioningQualificationValidationPage() {
  return (
    <SpecializedValidationPage
      config={config}
      extraSection={
        <>
          <section className="py-14 bg-[#F7F6F1] border-b border-[#D7E0E4]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
                  Complete Asset Coverage Matrix
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
                  Facilities, Utilities, Process & Laboratory Equipment
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {CQV_ASSET_GROUPS.map((grp) => (
                  <div
                    key={grp.title}
                    className="rounded-xl border border-[#D7E0E4] bg-white p-5 space-y-3"
                  >
                    <h3 className="font-heading text-base font-bold text-[#18222C]">
                      {grp.title}
                    </h3>
                    <ul className="space-y-2">
                      {grp.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#475569]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#087F66] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#D7E0E4] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087F66]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Included Technical Verification</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#18222C]">
                    Vent Filter Integrity Testing (EU GMP Annex 1 / WHO TRS 961 / PDA TR 26)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569]">
                    Covers Bubble Point Testing, Diffusion Flow Measurements, Pressure Decay Testing, and Forward Flow Testing with traceable integrity documentation across PW/WFI tanks and formulation vessels.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <EquipmentCatalogueClient />
        </>
      }
    />
  );
}
