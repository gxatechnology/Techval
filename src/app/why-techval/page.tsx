import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Layers,
  FileText,
  Users,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";
import { CORE_STRENGTHS, REGULATORY_FRAMEWORKS } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Why Choose Techval — Six Core Execution Strengths",
  description:
    "Discover why regulated life-sciences organizations work with Techval™ Services: Regulatory Expertise, Quality-Driven Approach, Turnkey Execution, Inspection-Ready Documentation, Industry Experience, and Customer Commitment.",
  alternates: { canonical: "/why-techval" },
};

const ICONS = [ShieldCheck, Award, Layers, FileText, Users, HeartHandshake];

export default function WhyTechvalPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { label: "About Us", href: "/about" },
              { label: "Why Choose Techval" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Our Competitive Value
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Why Choose Techval™ Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            A partner focused on quality, compliance, and practical execution—combining 10–15 years of hands-on industry experience with clear scope definition and documented evidence.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_STRENGTHS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="h-11 w-11 rounded-lg bg-[#123B4A] text-[#6EE7B7] flex items-center justify-center mb-5">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#075985]">
                    PILLAR 0{idx + 1}
                  </span>
                  <h2 className="mt-1 font-heading text-xl font-bold text-[#20282D]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#46545D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 bg-[#F4F8F7] border-t border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              Aligned with Global Regulatory Expectations
            </h2>
            <p className="text-sm sm:text-base text-[#46545D]">
              Our engineering and validation teams structure every deliverable around {REGULATORY_FRAMEWORKS.map((f) => f.code).join(", ")}.
            </p>
          </div>
          <Link
            href="/quality-compliance"
            className="inline-flex items-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-5 py-3 text-sm font-semibold text-white transition-colors shrink-0"
          >
            <span>Explore Quality & Compliance</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
