import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PartnersSection } from "@/components/PartnersSection";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Clients and Core Partners",
  description:
    "Organizations listed in the Techval™ Services corporate brochure across pharmaceutical, injectable, nutraceutical, and healthcare manufacturing.",
  alternates: { canonical: "/clients-partners" },
};

export default function ClientsPartnersPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Clients & Partners" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Trusted by Leading Organizations
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Clients & Core Partners
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Supporting reputed pharmaceutical, sterile injectable, nutraceutical, and healthcare organizations across their engineering, qualification, and compliance journeys.
          </p>
        </div>
      </section>

      <PartnersSection />

      <ConsultationBand />
    </>
  );
}
