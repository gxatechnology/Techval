import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Mail, MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";
import { APPROVAL_FLAGS, COMPANY_INFO, buildWhatsAppLink } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Careers — Join Our Engineering & Validation Team",
  description:
    "Explore career opportunities and technical domains at Techval™ Services in pharmaceutical engineering, Computer System Validation (CSV), HVAC qualification, and GMP compliance.",
  alternates: { canonical: "/careers" },
};

const PRACTICE_AREAS = [
  {
    area: "Computer System Validation (CSV/CSA/PLC)",
    focus: "GAMP 5, FDA CSA, PLC/SCADA/EMS/BMS/LIMS/ERP validation, 21 CFR Part 11, and ALCOA+ reviews.",
  },
  {
    area: "Cleanroom, Thermal & Utility Validation",
    focus: "AFVS smoke studies, HVAC IQ/OQ/PQ, PSQT, thermal validation, temperature mapping, and compressed air & gas testing.",
  },
  {
    area: "CQV & Turnkey Pharmaceutical Projects",
    focus: "Facilities, PW/WFI/steam utilities, process & containment equipment DQ/IQ/OQ/PQ, and cleanroom turnkey builds.",
  },
  {
    area: "GMP Support, Audits & Training",
    focus: "SOP/QMS documentation, LIMS/eBMR data compliance, gap assessments, mock audits, and GMP/ALCOA+ workshops.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Careers" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Build Your Career in Regulated Engineering
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Careers at Techval™ Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Our team brings 10–15 years of domain experience across pharmaceutical engineering, validation, compliance, and industrial automation.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              Technical Domains We Work Across
            </h2>
            <p className="text-sm sm:text-base text-[#46545D] leading-relaxed">
              We value professionals who combine hands-on plant practicality with disciplined documentation and attention to regulatory integrity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRACTICE_AREAS.map((item) => (
                <div
                  key={item.area}
                  className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-5"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle2
                      className="h-4 w-4 text-[#0A9B65] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-base font-bold text-[#20282D]">
                      {item.area}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#46545D] leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#DBE4E2] bg-[#F4F8F7] p-6 sm:p-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded bg-white border border-[#C2D1CE] px-3 py-1 text-xs font-semibold text-[#075985]">
                <Briefcase className="h-4 w-4 text-[#0A9B65]" aria-hidden="true" />
                <span>Current Openings Status</span>
              </div>

              {!APPROVAL_FLAGS.activeVacanciesPublished && (
                <>
                  <h2 className="font-heading text-xl font-bold text-[#20282D]">
                    General Career Enquiries Welcome
                  </h2>
                  <p className="text-sm text-[#46545D] leading-relaxed">
                    No verified active vacancies are currently listed on the public portal. However, engineers, validation specialists, and QA consultants are welcome to submit their profile directly to our hiring desk for upcoming project requirements.
                  </p>
                </>
              )}

              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                    "Career Application / Profile Submission — Techval Services"
                  )}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Profile via Email ({COMPANY_INFO.email})</span>
                </a>

                <a
                  href={buildWhatsAppLink(
                    "Hello Techval Services, I would like to enquire about career opportunities in pharmaceutical engineering / validation."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#075985] bg-white hover:bg-[#EEF6FB] px-5 py-3 text-sm font-semibold text-[#075985] transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Career Enquiry via WhatsApp</span>
                </a>

                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#46545D] hover:text-[#075985] pt-1"
                >
                  <span>Or reach us via the Contact Page</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
