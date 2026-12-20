import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { INSIGHTS_ARTICLES } from "@/data/corporate";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Blog and Insights — Pharmaceutical Validation & GMP Technical Briefs",
  description:
    "Technical articles and compliance insights from Techval™ Services covering GAMP 5 Computer System Validation, HVAC & cleanroom smoke studies, ALCOA+ data integrity, and warehouse thermal mapping.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Blog & Insights" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Technical Knowledge Base
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Engineering & Compliance Insights
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Practical engineering and regulatory guidance across Computer System Validation, cleanroom qualification, thermal mapping, and data integrity.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-7">
          {INSIGHTS_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-7 flex flex-col justify-between hover:border-[#0A9B65] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs mb-3">
                  <span className="font-semibold uppercase tracking-wider text-[#075985]">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#5D6C75]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#20282D] leading-snug">
                  <Link href={`/insights/${article.slug}`} className="hover:text-[#075985]">
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm text-[#46545D] leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DBE4E2] flex items-center justify-between">
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#077D51] hover:text-[#075985]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Read Technical Brief</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
