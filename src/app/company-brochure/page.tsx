import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileDown, ExternalLink, CheckCircle2, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PRIMARY_SERVICES } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Company Profile & Brochure (PDF Download)",
  description:
    "Preview and download the updated Techval™ Services capabilities brochure covering AFVS, CSV/CSA/PLC, PSQT, Thermal Validation, Temperature Mapping, Compressed Air & Gases, HVAC Qualification, CQV, GMP Support & Turnkey Projects.",
  alternates: { canonical: "/company-brochure" },
};

export default function CompanyBrochurePage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Company Profile & Brochure" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Official Corporate Document
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Company Profile & Capabilities Brochure
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Preview or download the updated Techval™ Services capabilities brochure detailing our 10 approved pharmaceutical validation, CQV, GMP support, and turnkey project divisions.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={COMPANY_INFO.brochurePath}
              download={COMPANY_INFO.brochureFilename}
              className="inline-flex items-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Company Brochure (PDF)</span>
            </a>
            <a
              href={COMPANY_INFO.brochurePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <span>Open PDF in New Tab</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Embedded Desktop PDF Viewer + Mobile Compatible Action Panel */}
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-heading text-2xl font-bold text-[#20282D]">
              Brochure Document Preview
            </h2>

            <div className="hidden md:block rounded-xl border border-[#DBE4E2] overflow-hidden bg-[#F4F8F7] shadow-xs">
              <iframe
                src={`${COMPANY_INFO.brochurePath}#view=FitH`}
                title="Techval Services Official Corporate Brochure PDF"
                className="w-full h-[760px]"
              />
            </div>

            <div className="md:hidden rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-5 space-y-4">
              <p className="text-xs text-[#46545D] leading-relaxed">
                Mobile browsers render PDFs best in your native viewer. Use the actions below to download or open the full 2-page high-resolution brochure PDF.
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={COMPANY_INFO.brochurePath}
                  download={COMPANY_INFO.brochureFilename}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-4 py-3 text-sm font-semibold text-white"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF Brochure</span>
                </a>
                <a
                  href={COMPANY_INFO.brochurePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#123B4A] bg-white px-4 py-3 text-sm font-semibold text-[#123B4A]"
                >
                  <span>Open PDF in Browser</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Brochure Cover & Contents Summary */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-5 space-y-3">
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-[#C2D1CE] bg-[#10263A]">
                <Image
                  src="/assets/images/v3/home-hero.webp"
                  alt="Illustrative visual: Techval Services Indian pharmaceutical engineering overview"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 32vw"
                />
              </div>
              <p className="text-xs text-[#46545D]">
                Official 2-page corporate capabilities brochure (PDF). Visual above is illustrative.
              </p>
            </div>

            <div className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-6 space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#20282D]">
                Covered in the Brochure
              </h3>
              <ul className="space-y-2.5">
                {PRIMARY_SERVICES.map((svc) => (
                  <li key={svc.id} className="flex items-start gap-2 text-sm text-[#46545D]">
                    <CheckCircle2
                      className="h-4 w-4 text-[#0A9B65] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <Link href={svc.href} className="hover:text-[#075985] font-medium">
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#DBE4E2]">
                <Link
                  href="/request-quote"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>Request a Technical Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
