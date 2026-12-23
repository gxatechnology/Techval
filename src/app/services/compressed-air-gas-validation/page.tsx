import type { Metadata } from "next";
import { ShieldAlert, CheckCircle2 } from "lucide-react";
import { APPROVAL_FLAGS } from "@/data/company";
import { SPECIALIZED_VALIDATION_PAGES } from "@/data/validation-details";
import { SpecializedValidationPage } from "@/components/SpecializedValidationPage";

const config = SPECIALIZED_VALIDATION_PAGES["compressed-air-gas-validation"];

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
          id="nitrogen-validation"
          className="py-12 bg-[#F7F6F1] border-b border-[#D7E0E4]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-[#D7E0E4] bg-white p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#18222C]">
                  Process Gas & Nitrogen (N₂) Qualification Scope
                </h2>
                {!APPROVAL_FLAGS.nitrogenSpecificValidationApproved && (
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#FFFBEB] border border-[#F59E0B]/40 px-3 py-1 text-xs font-semibold text-[#92400E]">
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                    Nitrogen-Specific Analyzer Scope Pending Client Confirmation
                  </span>
                )}
              </div>
              <p className="text-sm text-[#475569] leading-relaxed max-w-3xl">
                While Compressed Air and general process gas qualification is part of Techval™ Services’ documented validation portfolio, specific process gases—such as Nitrogen (N₂) purity, trace oxygen/moisture limits, and point-of-use sampling protocols—are confirmed individually based on intended product-contact use and pharmacopeial/ISO criteria.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {[
                  "Intended Use & Drop Risk Review",
                  "Moisture, Particulate & Microbial Scope",
                  "Gas-Specific Acceptance Limits & Protocol",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg bg-[#F4F7F8] border border-[#D7E0E4] px-3.5 py-2.5 text-xs font-semibold text-[#18222C]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#087F66] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      }
    />
  );
}
