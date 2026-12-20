import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Clock, ArrowRight, FileCheck2 } from "lucide-react";
import { APPROVAL_FLAGS, CREDENTIALS } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Certifications and Registrations",
  description:
    "Official credentials and brochure-listed registrations for Techval™ Services including establishment year (2023), team experience (10+ Years), ISO 9001:2015, and Udyam Registration status.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Certifications & Registrations" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Corporate Credentials & Governance
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Certifications & Registrations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Transparent summary of credentials stated in the official Techval™ Services corporate brochure and their verification status prior to public seal publication.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CREDENTIALS.map((cred) => {
              const isVerified =
                cred.verificationStatus === "verified-fact" ||
                APPROVAL_FLAGS.certificatesVerified;

              return (
                <article
                  key={cred.label}
                  className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#075985]">
                        {cred.label}
                      </span>
                      {isVerified ? (
                        <span className="inline-flex items-center gap-1.5 rounded bg-[#ECF7F2] border border-[#0A9B65]/40 px-2.5 py-1 text-xs font-semibold text-[#077D51]">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded bg-[#FFFBEB] border border-[#D97706]/40 px-2.5 py-1 text-xs font-semibold text-[#92400E]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          Brochure-Listed • Certificate Pending
                        </span>
                      )}
                    </div>

                    <h2 className="font-heading text-2xl font-bold text-[#20282D]">
                      {cred.value}
                    </h2>
                    <p className="mt-2 text-sm text-[#46545D] leading-relaxed">
                      {cred.note}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DBE4E2] flex items-center gap-2 text-xs text-[#46545D]">
                    <FileCheck2 className="h-4 w-4 text-[#075985] shrink-0" aria-hidden="true" />
                    <span>Source: {cred.brochureClaim}</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="max-w-2xl">
              <h3 className="font-heading text-lg font-bold text-[#20282D]">
                Need Official Vendor Onboarding Documents?
              </h3>
              <p className="mt-1 text-sm text-[#46545D]">
                Procurement and QA vendor qualification teams can request supporting corporate registrations directly through our contact desk.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-5 py-3 text-sm font-semibold text-white shrink-0 transition-colors"
            >
              <span>Request Vendor Package</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
