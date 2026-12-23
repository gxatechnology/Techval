import type { Metadata } from "next";
import { CheckCircle2, Wind } from "lucide-react";
import { SPECIALIZED_VALIDATION_PAGES } from "@/data/validation-details";
import { SpecializedValidationPage } from "@/components/SpecializedValidationPage";

const config = SPECIALIZED_VALIDATION_PAGES["compressed-air-gas-validation"];

const CLEANSTEP_GAS_STREAMS = [
  {
    gas: "Compressed Air",
    variants: "Clean Dry Air (CDA), Process Air & Instrument Air",
    focus: "Product-contact & pneumatic actuation drops evaluated for particles, oil vapor, dew point, and microbes per ISO 8573.",
  },
  {
    gas: "Nitrogen (N₂)",
    variants: "Nitrogen Inerting, Blanketing & Vial Purging",
    focus: "Point-of-use moisture/dew point, particulate, oil, and microbial testing across sterile filling, holding tanks, and API lines.",
  },
  {
    gas: "Oxygen (O₂) & Carbon Dioxide (CO₂)",
    variants: "Bioprocess Sparging & Incubator Feed Lines",
    focus: "Controlled gas purity, particle, oil, moisture, and biological checks supporting bioreactors and medical/pharma operations.",
  },
  {
    gas: "Medical Gases",
    variants: "Hospital & Healthcare Pipeline Drops",
    focus: "Point-of-use cleanliness and pressure dew point testing aligned with applicable pharmacopeial and healthcare criteria.",
  },
] as const;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.href },
};

export default function CompressedAirGasValidationPage() {
  return (
    <SpecializedValidationPage
      config={config}
      extraSection={
        <section
          id="gas-coverage"
          className="py-14 bg-[#F7F6F1] border-b border-[#D7E0E4]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#087F66] mb-2">
                <Wind className="h-4 w-4" aria-hidden="true" />
                <span>Gas Streams Covered</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
                Compressed Air, Nitrogen (N₂), Oxygen, CO₂ & Medical Gases
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {CLEANSTEP_GAS_STREAMS.map((item) => (
                <div
                  key={item.gas}
                  className="rounded-xl border border-[#D7E0E4] bg-white p-6 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-[#18222C]">
                      {item.gas}
                    </h3>
                    <CheckCircle2 className="h-4 w-4 text-[#087F66] shrink-0" />
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#075985]">
                    {item.variants}
                  </p>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    />
  );
}
