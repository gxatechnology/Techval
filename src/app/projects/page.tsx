import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FolderKanban, ShieldCheck, FileText } from "lucide-react";
import { APPROVAL_FLAGS } from "@/data/company";
import { PRIMARY_SERVICES, TURNKEY_LIFECYCLE } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Projects & Case Studies — Capability & Execution Framework",
  description:
    "Explore Techval™ Services project execution model across turnkey pharmaceutical facilities, cleanroom & utility CQV, HVAC qualification, and Computer System Validation. Client-approved case studies published upon authorization.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Projects & Case Studies" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Project Delivery Architecture
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Projects & Case Studies
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Structured execution across greenfield and brownfield pharmaceutical facilities, validation campaigns, and regulated automation deployments.
          </p>
        </div>
      </section>

      {/* Honest Case Study Governance Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!APPROVAL_FLAGS.caseStudiesApproved && (
            <div className="rounded-2xl border border-[#DBE4E2] bg-[#F4F8F7] p-8 sm:p-10 lg:p-12">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-md bg-white border border-[#C2D1CE] px-3 py-1 text-xs font-semibold text-[#075985]">
                  <FolderKanban className="h-4 w-4 text-[#0A9B65]" aria-hidden="true" />
                  <span>Confidentiality & Client Authorization Policy</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
                  Detailed Project Case Studies Are Shared Upon Client Authorization
                </h2>
                <p className="text-sm sm:text-base text-[#46545D] leading-relaxed">
                  In respect of client confidentiality and regulatory NDA obligations, Techval™ Services publishes only formally approved project summaries and verified outcomes. Full capability credentials, sample validation documentation structures, and relevant experience briefs are available directly during technical scoping.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/request-quote?service=Turnkey+Pharmaceutical+Projects"
                    className="inline-flex items-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-5 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Request Capability Brief / Project Discussion</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/clients-partners"
                    className="inline-flex items-center gap-2 rounded-md border border-[#123B4A] bg-white hover:bg-[#123B4A] hover:text-white px-5 py-3 text-sm font-semibold text-[#123B4A] transition-colors"
                  >
                    <span>View Organizations Listed in Brochure</span>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Reusable Project Execution Blueprint */}
          <div className="mt-14">
            <h2 className="font-heading text-2xl font-bold text-[#20282D] mb-6">
              How Projects Are Scoped & Delivered
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-xl border border-[#DBE4E2] bg-white p-6">
                <ShieldCheck className="h-6 w-6 text-[#0A9B65] mb-3" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-[#20282D]">
                  Clear Scope & URS Definition
                </h3>
                <p className="mt-2 text-sm text-[#46545D] leading-relaxed">
                  Every turnkey, HVAC, equipment, or CSV engagement begins with structured scope mapping and regulatory risk assessment.
                </p>
              </div>
              <div className="rounded-xl border border-[#DBE4E2] bg-white p-6">
                <FolderKanban className="h-6 w-6 text-[#075985] mb-3" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-[#20282D]">
                  8-Stage Lifecycle Control
                </h3>
                <p className="mt-2 text-sm text-[#46545D] leading-relaxed">
                  Disciplined progression from {TURNKEY_LIFECYCLE[0].title} through {TURNKEY_LIFECYCLE[7].title} with milestone sign-offs.
                </p>
              </div>
              <div className="rounded-xl border border-[#DBE4E2] bg-white p-6">
                <FileText className="h-6 w-6 text-[#077D51] mb-3" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-[#20282D]">
                  Inspection-Ready Handover
                </h3>
                <p className="mt-2 text-sm text-[#46545D] leading-relaxed">
                  Deliverables conclude with complete IQ/OQ/PQ dossiers, calibration logs, and Validation Summary Reports.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRIMARY_SERVICES.slice(0, 6).map((svc) => (
              <Link
                key={svc.id}
                href={svc.href}
                className="rounded-lg border border-[#DBE4E2] bg-[#F4F8F7] px-5 py-4 hover:border-[#0A9B65] flex items-center justify-between gap-3"
              >
                <span className="text-sm font-semibold text-[#20282D]">{svc.title}</span>
                <ArrowRight className="h-4 w-4 text-[#077D51] shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
