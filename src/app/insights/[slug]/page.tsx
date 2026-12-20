import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { INSIGHTS_ARTICLES } from "@/data/corporate";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/insights/${article.slug}` },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { label: "Insights", href: "/insights" },
              { label: article.category },
            ]}
          />
          <div className="flex items-center gap-3 text-xs text-[#6EE7B7] font-semibold uppercase tracking-wider mb-3">
            <span>{article.category}</span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1 text-white/80 normal-case">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-white leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-base text-white/85 leading-relaxed">
            {article.summary}
          </p>
        </div>
      </section>

      <article className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-6">
            <h2 className="font-heading text-base font-bold text-[#20282D] mb-3">
              Key Technical Takeaways
            </h2>
            <ul className="space-y-2">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#46545D]">
                  <CheckCircle2 className="h-4 w-4 text-[#0A9B65] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 text-base text-[#20282D] leading-relaxed">
            {article.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-[#DBE4E2] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#46545D] hover:text-[#075985]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Insights</span>
            </Link>

            <Link
              href={article.relatedServiceHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <span>{article.relatedServiceLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      <ConsultationBand />
    </>
  );
}
