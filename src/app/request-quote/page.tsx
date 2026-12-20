import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2, Phone, MessageSquare, Mail } from "lucide-react";
import { COMPANY_INFO, buildWhatsAppLink } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Request a Quote — Technical Proposal & Consultation",
  description:
    "Request a technical quotation or project consultation from Techval™ Services across turnkey projects, pharmaceutical equipment, validation, CSV, regulatory consulting, IT, and flooring solutions.",
  alternates: { canonical: "/request-quote" },
};

async function RequestQuoteFormSlot({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const service = params?.service ?? "";
  return <EnquiryForm key={service} defaultService={service} mode="quote" />;
}

export default function RequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Request a Quote" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Commercial & Technical Scoping
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Request a Technical Quotation
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Share your facility requirements, equipment list, validation scope, or CSV systems so our engineering team can prepare an accurate proposal.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F8F7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="bg-white border border-[#DBE4E2] rounded-xl p-8 text-sm text-[#46545D]">
                  Loading quote form...
                </div>
              }
            >
              <RequestQuoteFormSlot searchParams={searchParams} />
            </Suspense>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#DBE4E2] rounded-xl p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#20282D]">
                Helpful Details to Include
              </h2>
              <ul className="space-y-2.5 text-sm text-[#46545D]">
                {[
                  "Facility type (OSD, Sterile, API, Biotech, Medical Device, Hospital)",
                  "Applicable regulatory target (WHO-GMP, EU-GMP, US FDA, MHRA, ISO)",
                  "List of systems or equipment requiring supply or qualification",
                  "Project site city/region and expected execution window",
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-[#0A9B65] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#123B4A] text-white rounded-xl p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-white">
                Immediate Direct Channels
              </h2>
              <p className="text-xs text-white/80 leading-relaxed">
                Prefer speaking directly with an engineer or sharing URS documents? Connect via phone, WhatsApp, or email.
              </p>
              <div className="space-y-2.5">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-white text-[#123B4A] px-4 py-2.5 text-xs font-semibold"
                >
                  <Phone className="h-4 w-4 text-[#077D51]" aria-hidden="true" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={buildWhatsAppLink(
                    "Hello Techval Services, I would like to request a quote for a project."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] text-white px-4 py-2.5 text-xs font-semibold"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-white/25 text-white px-4 py-2.5 text-xs font-semibold"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
