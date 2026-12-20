import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Info, ShieldCheck } from "lucide-react";
import { PRIMARY_SERVICES, SOFTWARE_SOLUTIONS } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = PRIMARY_SERVICES.find(
  (s) => s.id === "pharmaceutical-software"
)!;

export const metadata: Metadata = {
  title: "Pharmaceutical Software Solutions — DMS, QMS & TMS Workflows",
  description:
    "Smart digital solutions for GMP compliance & efficiency: Document Management System (DMS), Quality Management System (QMS), and Training Management System (TMS) supporting 21 CFR Part 11 data integrity.",
  alternates: { canonical: service.href },
};

export default function PharmaceuticalSoftwarePage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Techval™ Services designs and supports digital quality workflow architectures tailored for GMP-regulated pharmaceutical, biotechnology, and healthcare organizations transitioning away from manual, paper-heavy processes.",
        "Our software solution framework focuses on three structured pillars—Document Management (DMS), Quality Management (QMS), and Training Management (TMS)—built around data integrity, role-based security, scalability, and FDA 21 CFR Part 11 compliance support.",
      ]}
      capabilities={[
        "Controlled SOP lifecycle, automated version control, electronic approval workflows, and time-stamped audit trails.",
        "Structured QMS handling across CAPA, Deviations, Change Control, Audits, and Compliance Tracking.",
        "Integrated Training Management connecting SOP updates directly to role-based personnel training records.",
        "Scalable architecture engineered with CSV lifecycle validation support in mind.",
      ]}
      faqs={[
        {
          question: "Are DMS, QMS, and TMS available as instant self-serve software subscriptions?",
          answer:
            "No. Pharmaceutical software deployments in regulated environments are scoped, configured, and validated against each organization's URS, IT infrastructure, and quality procedures. Please request a demo or technical discussion to review deployment requirements.",
        },
        {
          question: "How do these solutions support FDA 21 CFR Part 11 compliance?",
          answer:
            "The workflow design incorporates unique user authentication, role-based access control, electronic approval workflows, revision history, and immutable audit trails—paired with our CSV validation support.",
        },
        {
          question: "Is the laptop dashboard image shown an operational live application?",
          answer:
            "No. Visual interface previews shown in our brochure and on this page are illustrative conceptual dashboards demonstrating workflow structure prior to custom client scoping.",
        },
      ]}
    >
      {/* Three Clearly Separated Product Solution Sections: DMS, QMS, TMS */}
      <section className="py-16 lg:py-20 bg-[#F4F8F7] border-t border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
                Core Digital Modules
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
                DMS, QMS & TMS Solution Architecture
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                "21 CFR Part 11 Support",
                "Data Integrity",
                "Secure Access",
                "Scalable",
                "User-Friendly Workflows",
              ].map((pill) => (
                <span
                  key={pill}
                  className="text-xs font-semibold px-3 py-1 rounded bg-white border border-[#DBE4E2] text-[#123B4A]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SOFTWARE_SOLUTIONS.map((mod) => (
              <article
                key={mod.code}
                className="rounded-xl border border-[#DBE4E2] bg-white p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-sm font-bold px-3 py-1 rounded bg-[#075985] text-white">
                      {mod.code}
                    </span>
                    <ShieldCheck className="h-5 w-5 text-[#0A9B65]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#20282D]">
                    {mod.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#46545D] leading-relaxed">
                    {mod.summary}
                  </p>
                  <ul className="mt-5 pt-5 border-t border-[#DBE4E2] space-y-2.5">
                    {mod.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#20282D]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#0A9B65] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DBE4E2]">
                  <Link
                    href={`/request-quote?service=${encodeURIComponent(
                      `Pharmaceutical Software Solutions — ${mod.code} (${mod.name})`
                    )}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Request a Demo / Discuss Requirements</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-lg bg-white border border-[#DBE4E2] px-4 py-3 text-xs text-[#46545D]">
            <Info className="h-4 w-4 text-[#075985] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Conceptual Solution Disclosure:</strong> Dashboard imagery shown in the hero banner is an illustrative concept visual. DMS, QMS, and TMS implementations are scoped, configured, and validated on a per-organization basis following requirements assessment.
            </p>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
