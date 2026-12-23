import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileDown, ExternalLink, CheckCircle2, ArrowRight, Eye } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { APPROVED_SERVICES } from "@/data/services";
import { getBrochureFileInfo } from "@/lib/brochure";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Techval Services Corporate Brochure (18-Page PDF)",
  description:
    "Explore our pharmaceutical validation, qualification, engineering and GMP support services. View or download the 18-page Techval Services Corporate Brochure PDF.",
  alternates: { canonical: "/company-brochure" },
};

export default function CompanyBrochurePage() {
  const brochureInfo = getBrochureFileInfo();

  return (
    <>
      <section className="bg-[#10263A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Corporate Brochure" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4BF] mb-2">
            Corporate Profile &bull; {COMPANY_INFO.brochureTotalPages}-Page {COMPANY_INFO.brochureDocumentType} ({brochureInfo.sizeFormatted})
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            {COMPANY_INFO.brochureTitle}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            {COMPANY_INFO.brochureDescription}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={COMPANY_INFO.brochurePath}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Brochure</span>
              <ExternalLink className="h-4 w-4 opacity-80" aria-hidden="true" />
            </a>
            <a
              href={COMPANY_INFO.brochurePath}
              download={COMPANY_INFO.brochureFilename}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Brochure</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Embedded Desktop PDF Viewer + Mobile Compatible Action Panel */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-2xl font-bold text-[#18222C]">
                Brochure Document Preview (All {COMPANY_INFO.brochureTotalPages} Pages)
              </h2>
              <span className="text-xs font-mono font-semibold text-[#075985] bg-[#EEF6FB] px-2.5 py-1 rounded">
                {COMPANY_INFO.brochureDocumentType} &bull; {COMPANY_INFO.brochureTotalPages} Pages &bull; {brochureInfo.sizeFormatted}
              </span>
            </div>

            <div className="hidden md:block rounded-xl border border-[#D7E0E4] overflow-hidden bg-[#F4F7F8] shadow-xs">
              <object
                data={`${COMPANY_INFO.brochurePath}#view=FitH`}
                type="application/pdf"
                aria-label="Techval Services Corporate Brochure (18-Page PDF)"
                className="w-full h-[820px]"
              >
                <div className="p-8 flex flex-col items-center text-center space-y-5 bg-[#F4F7F8]">
                  <div className="relative w-full max-w-[300px] aspect-[1310/1853] rounded-xl overflow-hidden border border-[#B9C8CF] bg-white shadow-md">
                    <Image
                      src={COMPANY_INFO.brochureCoverPath}
                      alt="Cover page of Techval Services Corporate Brochure"
                      fill
                      className="object-contain object-top"
                      sizes="300px"
                    />
                  </div>
                  <p className="text-sm text-[#475569] max-w-md">
                    Inline PDF preview is unavailable in this browser view. Open the 18-page brochure in a new tab or download it directly below.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={COMPANY_INFO.brochurePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-5 py-3 text-sm font-semibold text-white"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>View Brochure</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={COMPANY_INFO.brochurePath}
                      download={COMPANY_INFO.brochureFilename}
                      className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-[#10263A] bg-white px-5 py-3 text-sm font-semibold text-[#10263A]"
                    >
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      <span>Download Brochure</span>
                    </a>
                  </div>
                </div>
              </object>
            </div>

            {/* Mobile Viewer Fallback with Actual Cover & Direct Actions */}
            <div className="md:hidden rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-5 space-y-4">
              <div className="relative mx-auto w-full max-w-[260px] aspect-[1310/1853] rounded-lg overflow-hidden border border-[#B9C8CF] bg-white shadow-md">
                <Image
                  src={COMPANY_INFO.brochureCoverPath}
                  alt="Cover page of Techval Services Corporate Brochure"
                  fill
                  priority
                  className="object-contain object-top"
                  sizes="260px"
                />
              </div>
              <p className="text-xs text-[#475569] leading-relaxed text-center">
                Tap <strong>View Brochure</strong> to read all {COMPANY_INFO.brochureTotalPages} pages in your device PDF viewer, or tap <strong>Download Brochure</strong> to save a copy ({brochureInfo.sizeFormatted}).
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={COMPANY_INFO.brochurePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-4 py-3 text-sm font-semibold text-white"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Brochure</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY_INFO.brochurePath}
                  download={COMPANY_INFO.brochureFilename}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md border border-[#10263A] bg-white px-4 py-3 text-sm font-semibold text-[#10263A]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Brochure</span>
                </a>
              </div>
            </div>
          </div>

          {/* Brochure Cover & Contents Summary */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-5 space-y-4">
              <a
                href={COMPANY_INFO.brochurePath}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative mx-auto w-full max-w-[240px] aspect-[1310/1853] rounded-lg overflow-hidden border border-[#B9C8CF] bg-white shadow-md hover:shadow-lg transition-shadow"
              >
                <Image
                  src={COMPANY_INFO.brochureCoverPath}
                  alt="Cover page of Techval Services Corporate Brochure"
                  fill
                  className="object-contain object-top"
                  sizes="240px"
                />
              </a>

              <dl className="space-y-2 border-t border-[#D7E0E4] pt-4 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#475569] font-medium">Title</dt>
                  <dd className="font-semibold text-[#18222C] text-right">{COMPANY_INFO.brochureTitle}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#475569] font-medium">Document type</dt>
                  <dd className="font-semibold text-[#18222C]">{COMPANY_INFO.brochureDocumentType}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#475569] font-medium">Total pages</dt>
                  <dd className="font-semibold text-[#18222C]">{COMPANY_INFO.brochureTotalPages}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#475569] font-medium">File size</dt>
                  <dd className="font-semibold text-[#18222C]">{brochureInfo.sizeFormatted}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-6 space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#18222C]">
                Services Covered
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
