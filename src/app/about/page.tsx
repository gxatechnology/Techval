import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Building2 } from "lucide-react";
import {
  APPROVAL_FLAGS,
  COMPANY_INFO,
  CORE_STRENGTHS,
  CREDENTIALS,
} from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "About Us — Pharmaceutical Validation, CQV & GMP Compliance",
  description:
    "Established in 2023, Techval™ Services brings 10–15 years of combined team experience in pharmaceutical validation, CSV/CSA/PLC, HVAC qualification, PSQT, thermal mapping, CQV, GMP support, and turnkey projects.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "About Us" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            We Are Techval™ Services
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            A Focused Technical Services Partner for Regulated Environments
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            {COMPANY_INFO.tagline} Established in {COMPANY_INFO.established}, combining practical engineering execution with structured GMP documentation.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              Engineering Discipline Built on Documented Evidence
            </h2>
            <p className="text-sm sm:text-base text-[#46545D] leading-relaxed">
              {COMPANY_INFO.summary}
            </p>
            <p className="text-sm sm:text-base text-[#46545D] leading-relaxed">
              {COMPANY_INFO.extendedSummary}
            </p>

            <div className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-5 space-y-2.5">
              <div className="flex items-start gap-2.5 text-sm text-[#20282D]">
                <MapPin className="h-4 w-4 text-[#077D51] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong>Headquarters:</strong> {COMPANY_INFO.address}
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-[#20282D]">
                <Building2 className="h-4 w-4 text-[#075985] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong>Sectors Served:</strong> Pharmaceutical, Biotechnology, Medical Devices, and Hospitals & Healthcare.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#DBE4E2] shadow-md">
              <Image
                src="/assets/images/v3/about-team-concept.webp"
                alt="Illustrative visual: Indian pharmaceutical engineers reviewing cleanroom facility blueprints"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
            </div>
            <p className="mt-2 text-[11px] text-[#475569] text-right">
              Illustrative engineering review concept — not actual Techval staff or premises.
            </p>
          </div>
        </div>
      </section>

      {/* Credentials Summary */}
      <section className="py-16 bg-[#F4F8F7] border-y border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
              Company Credentials
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              Key Organizational Details
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.label}
                className="rounded-xl border border-[#DBE4E2] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#075985]">
                    {cred.label}
                  </span>
                  <div className="mt-2 font-heading text-2xl font-bold text-[#20282D]">
                    {cred.value}
                  </div>
                  <p className="mt-2 text-xs text-[#46545D] leading-relaxed">
                    {cred.note}
                  </p>
                </div>
                {cred.verificationStatus === "pending-documentation" &&
                  !APPROVAL_FLAGS.certificatesVerified && (
                    <span className="mt-4 inline-block self-start text-[11px] font-medium px-2 py-0.5 rounded bg-[#F4F8F7] border border-[#C2D1CE] text-[#075985]">
                      Pending Certificate Verification
                    </span>
                  )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Six Core Strengths Preview */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#077D51] mb-2">
                Operational Ethos
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
                How We Execute Every Engagement
              </h2>
            </div>
            <Link
              href="/why-techval"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#0A9B65]"
            >
              <span>Why Choose Techval</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_STRENGTHS.map((str) => (
              <div
                key={str.title}
                className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-5 w-5 text-[#0A9B65]" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-[#20282D]">
                    {str.title}
                  </h3>
                </div>
                <p className="text-sm text-[#46545D] leading-relaxed">
                  {str.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
