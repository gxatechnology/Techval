import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileDown, ExternalLink, CheckCircle2, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { APPROVED_SERVICES } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Company Profile & Brochure (PDF Download)",
  description:
    "View and download the Techval™ Services corporate capabilities brochure covering Airflow Visualization (AFVS), CSV/CSA/PLC, PSQT, Thermal Validation, Temperature Mapping, Compressed Air & Gases, HVAC Qualification, CQV, GMP Support & Turnkey Projects.",
  alternates: { canonical: "/company-brochure" },
};

export default function CompanyBrochurePage() {
  return (
    <>
      <section className="bg-[#10263A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Company Profile & Brochure" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4BF] mb-2">
            Corporate Capabilities Document
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Company Profile &amp; Brochure
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            View or download the Techval™ Services corporate brochure detailing our specialized pharmaceutical validation, CQV, GMP support, and turnkey project capabilities.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={COMPANY_INFO.brochurePath}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <span>View Brochure</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={COMPANY_INFO.brochurePath}
              download={COMPANY_INFO.brochureFilename}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Embedded Desktop PDF Viewer + Mobile Compatible Action Panel */}
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-heading text-2xl font-bold text-[#18222C]">
              Brochure Document Preview
            </h2>

            <div className="hidden md:block rounded-xl border border-[#D7E0E4] overflow-hidden bg-[#F4F7F8] shadow-xs">
              <iframe
                src={`${COMPANY_INFO.brochurePath}#view=FitH`}
                title="Techval Services Corporate Capabilities Brochure PDF"
                className="w-full h-[760px]"
              />
            </div>

            <div className="md:hidden rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-5 space-y-4">
              <p className="text-xs text-[#475569] leading-relaxed">
                Mobile devices display PDF documents smoothly in your native viewer. Use the actions below to open or download the corporate brochure.
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={COMPANY_INFO.brochurePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-4 py-3 text-sm font-semibold text-white"
                >
                  <span>View Brochure</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY_INFO.brochurePath}
                  download={COMPANY_INFO.brochureFilename}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md border border-[#10263A] bg-white px-4 py-3 text-sm font-semibold text-[#10263A]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>

          {/* Brochure Contents Summary */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-5 space-y-3">
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-[#B9C8CF] bg-[#10263A]">
                <Image
                  src="/assets/images/v5/home-hero.webp"
                  alt="Illustrative photograph: Indian pharmaceutical validation engineer in a cleanroom suite"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 32vw"
                />
              </div>
              <p className="text-xs text-[#475569]">
                Corporate capabilities PDF summary. Photography shown is illustrative.
              </p>
            </div>

            <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-6 space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#18222C]">
                Services Featured
              </h3>
              <ul className="space-y-2.5">
                {APPROVED_SERVICES.map((svc) => (
                  <li key={svc.id} className="flex items-start gap-2 text-sm text-[#475569]">
                    <CheckCircle2
                      className="h-4 w-4 text-[#087F66] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <Link href={svc.href} className="hover:text-[#075985] font-medium">
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#D7E0E4]">
                <Link
                  href="/request-quote"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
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
