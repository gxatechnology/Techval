import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConsultationBand } from "@/components/ConsultationBand";

export const metadata: Metadata = {
  title: "Industries We Serve — Pharma, Biotech, Medical Devices & Healthcare",
  description:
    "Techval™ Services delivers specialized validation, CSV/CSA/PLC, PSQT, HVAC qualification, thermal mapping, gas testing, CQV, GMP support, and turnkey projects across Pharmaceutical, Biotechnology, Medical Devices, and Hospitals & Healthcare.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-[#10263A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Industries We Serve" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4BF] mb-2">
            Regulated Sectors
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Industries We Serve
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Tailored validation, qualification, CQV, GMP support, and turnkey compliance execution across four core regulated life-sciences and healthcare sectors.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {INDUSTRIES.map((ind, idx) => (
            <article
              key={ind.slug}
              id={ind.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-[#D7E0E4] bg-[#F4F7F8] p-6 sm:p-8 lg:p-10"
            >
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#B9C8CF] bg-[#10263A]">
                  <Image
                    src={ind.image}
                    alt={ind.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-7 space-y-4 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="font-mono text-xs font-bold text-[#087F66]">
                  SECTOR 0{idx + 1}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
                  {ind.name}
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {ind.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {ind.subSegments.map((seg) => (
                    <span
                      key={seg}
                      className="text-xs font-medium px-2.5 py-1 rounded bg-white border border-[#D7E0E4] text-[#18222C]"
                    >
                      {seg}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {ind.regulatoryFocus.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-[#10263A] text-[#2DD4BF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#D7E0E4]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#075985] mb-2">
                    Primary Capabilities Applied
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {ind.keyServices.map((svc) => (
                      <li key={svc.href}>
                        <Link
                          href={svc.href}
                          className="flex items-center gap-2 text-sm text-[#18222C] hover:text-[#075985] font-medium"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-[#087F66] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{svc.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/request-quote?service=${encodeURIComponent(ind.keyServices[0].label)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#087F66] hover:text-[#075985]"
                  >
                    <span>Discuss a {ind.shortTitle} Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ConsultationBand />
    </>
  );
}
