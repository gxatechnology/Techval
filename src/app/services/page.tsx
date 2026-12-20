import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Cpu } from "lucide-react";
import { PRIMARY_SERVICES } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Services — Engineering, Validation, Equipment & Compliance",
  description:
    "Explore Techval™ Services across all nine core divisions plus Computer System Validation (CSV): turnkey pharma projects, equipment supply, validation, regulatory consulting, engineering & IT, software, branding, interiors, and epoxy flooring.",
  alternates: { canonical: "/services" },
};

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Services" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Complete Service Portfolio
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Engineering, Validation, Equipment & Compliance Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Techval™ Services provides integrated technical capabilities across nine core divisions—plus dedicated Computer System Validation (CSV)—to support regulated pharmaceutical, biotech, medical device, and healthcare facilities.
          </p>
        </div>
      </section>

      {/* Featured CSV Banner */}
      <section className="py-10 bg-[#F6F5EF] border-b border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#075985]">
              <Cpu className="h-4 w-4 text-[#0A9B65]" aria-hidden="true" />
              <span>Dedicated Technical Practice</span>
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#20282D]">
              Computer System Validation (CSV) — GAMP 5 & 21 CFR Part 11 Support
            </h2>
            <p className="text-sm text-[#46545D]">
              Full lifecycle validation for PLC-HMI, SCADA, EMS, BMS, LIMS, QMS, DMS, TMS, and ERP platforms.
            </p>
          </div>
          <Link
            href="/services/computer-system-validation"
            className="inline-flex items-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-5 py-3 text-sm font-semibold text-white transition-colors shrink-0"
          >
            <span>Explore CSV Service Page</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* All 9 Primary Services */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PRIMARY_SERVICES.map((svc) => (
            <Link
              key={svc.id}
              href={svc.href}
              className="group rounded-xl border border-[#DBE4E2] bg-white overflow-hidden hover:border-[#0A9B65] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] bg-[#E8EFED] overflow-hidden">
                  <Image
                    src={svc.heroImage}
                    alt={svc.heroAlt}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <span className="absolute top-3 left-3 font-mono text-xs font-bold bg-[#123B4A]/90 text-white px-2.5 py-1 rounded">
                    {svc.number}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#075985]">
                    {svc.tagline}
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-bold text-[#20282D] group-hover:text-[#075985]">
                    {svc.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#46545D] leading-relaxed">
                    {svc.summary}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-[#DBE4E2] space-y-1.5">
                    {svc.subServices.slice(0, 4).map((sub) => (
                      <li key={sub} className="flex items-start gap-2 text-xs text-[#46545D]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#0A9B65] shrink-0 mt-0.5" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-6 pb-6 flex items-center justify-between text-sm font-semibold text-[#077D51]">
                <span>Open Service Details</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
