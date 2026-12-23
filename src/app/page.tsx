import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, FileDown, Eye, CheckCircle2, ShieldCheck, Award, Layers, FileText, Users, HeartHandshake, ArrowRight, Cpu } from "lucide-react";
import { getBrochureFileInfo } from "@/lib/brochure";
import {
  COMPANY_INFO,
  CORE_STRENGTHS,
  CREDENTIALS,
  INDUSTRIES,
} from "@/data/company";
import { APPROVED_SERVICES, TURNKEY_LIFECYCLE } from "@/data/services";
import { HeroEntrance, RevealSection } from "@/components/MotionPrimitives";
import { PartnersSection } from "@/components/PartnersSection";
import { ConsultationBand } from "@/components/ConsultationBand";

const STRENGTH_ICONS = [
  ShieldCheck,
  Award,
  Layers,
  FileText,
  Users,
  HeartHandshake,
];

export default function HomePage() {
  const brochureInfo = getBrochureFileInfo();
  return (
    <>
      {/* 1. HERO & VALUE PROPOSITION */}
      <section className="relative bg-[#F4F7F8] border-b border-[#D7E0E4] overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <HeroEntrance className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#B9C8CF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#10263A]">
                <span className="h-2 w-2 rounded-full bg-[#087F66]" aria-hidden="true" />
                <span>{COMPANY_INFO.tagline}</span>
                <span className="text-[#64748B]">|</span>
                <span className="text-[#075985]">Est. {COMPANY_INFO.established} • India</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[48px] font-extrabold text-[#18222C] leading-[1.08] tracking-tight">
                {COMPANY_INFO.positioning}
              </h1>

              <p className="font-heading text-base sm:text-xl font-semibold text-[#075985]">
                {COMPANY_INFO.subHeadline}
              </p>

              <p className="text-sm sm:text-base text-[#475569] max-w-xl leading-relaxed">
                Pharmaceutical validation, qualification, Computer System Validation (CSV/CSA/PLC), clean utility testing, GMP support, and turnkey facility execution aligned with global regulatory frameworks.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "EU-GMP Annex 1, 11 & 15",
                  "FDA 21 CFR Part 11 & CSA",
                  "WHO-GMP & TRS 961",
                  "GAMP® 5",
                  "ISO 14644 & 8573",
                ].map((std) => (
                  <span
                    key={std}
                    className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded bg-[#10263A] text-[#2DD4BF]"
                  >
                    {std}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/services"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/request-quote"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-md border border-[#10263A] bg-white hover:bg-[#10263A] hover:text-white px-6 py-3.5 text-sm font-semibold text-[#10263A] transition-colors"
                >
                  <span>Request Technical Consultation</span>
                </Link>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#B9C8CF] shadow-xl bg-[#10263A]">
                <Image
                  src="/assets/images/v5/home-hero.webp"
                  alt="Illustrative photograph: Indian pharmaceutical validation engineer inspecting a sterile stainless steel process skid"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-3 left-3 rounded bg-[#10263A]/85 backdrop-blur-xs px-2.5 py-1 text-[10px] font-medium text-white/90">
                  Illustrative visual
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1A29]/95 via-[#0A1A29]/65 to-transparent p-5 text-white">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#2DD4BF]">
                    AFVS &bull; CSV/CSA/PLC &bull; PSQT &bull; THERMAL &bull; GASES &bull; HVAC &bull; CQV
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-white/90">
                    Clear scope definition, traceable test records, and inspection-ready documentation.
                  </p>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                Who We Are &bull; Techval™ Services
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#18222C] leading-tight">
                Focused Technical Partner for Regulated Life Sciences
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {COMPANY_INFO.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {CREDENTIALS.map((cred) => (
                  <div
                    key={cred.label}
                    className="rounded-lg border border-[#D7E0E4] bg-[#F4F7F8] p-4"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                      {cred.label}
                    </span>
                    <div className="mt-1 font-heading text-lg font-bold text-[#18222C]">
                      {cred.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#087F66]"
                >
                  <span>About Techval™ Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#D7E0E4] shadow-md bg-[#10263A]">
                <Image
                  src="/assets/images/v5/about-corporate.webp"
                  alt="Illustrative photograph: Indian pharmaceutical engineers reviewing cleanroom facility blueprints"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                <div className="absolute bottom-3 left-3 rounded bg-[#10263A]/85 px-2.5 py-1 text-[10px] font-medium text-white">
                  Illustrative visual
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 3. COMPLETE TEN-SERVICE PHOTOGRAPHIC PORTFOLIO */}
      <section
        id="validation-services"
        className="py-16 lg:py-22 bg-[#F4F7F8] border-y border-[#D7E0E4]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F66] mb-2">
                Core Technical Services
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#18222C]">
                Pharmaceutical Validation, CQV, GMP Support &amp; Turnkey Services
              </h2>
            </div>
            <Link
              href="/services"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#10263A] hover:bg-[#0A1A29] px-5 py-2.5 text-sm font-semibold text-white transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Browse All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROVED_SERVICES.map((svc) => (
              <Link
                key={svc.id}
                href={svc.href}
                className="group bg-white border border-[#D7E0E4] rounded-xl overflow-hidden hover:border-[#087F66] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] bg-[#10263A] overflow-hidden">
                    <Image
                      src={svc.heroImage}
                      alt={svc.heroAlt}
                      fill
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-lg font-bold text-[#18222C] group-hover:text-[#075985] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2">
                      {svc.summary}
                    </p>
                    <ul className="mt-4 pt-3 border-t border-[#D7E0E4] space-y-1.5">
                      {svc.subServices.slice(0, 3).map((sub) => (
                        <li key={sub} className="flex items-start gap-2 text-xs text-[#475569]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#087F66] shrink-0 mt-0.5" />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-[#D7E0E4] flex items-center justify-between text-xs font-semibold text-[#087F66]">
                  <span>Explore Service</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          {/* Compact CSV / CSA / PLC Highlight */}
          <div className="mt-10 rounded-xl border border-[#B9C8CF] bg-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#075985]">
                <Cpu className="h-4 w-4 text-[#087F66]" aria-hidden="true" />
                <span>GAMP® 5 &amp; FDA CSA Lifecycle Practice</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#18222C]">
                Computerized &amp; Automated GxP Systems Validation
              </h3>
              <p className="text-sm text-[#475569]">
                Dedicated IQ/OQ/PQ, audit trails, security, and 21 CFR Part 11 support across PLC/SCADA, DCS, BMS/EMS, ERP, LIMS, QMS, DMS, TMS, and MES platforms.
              </p>
            </div>
            <Link
              href="/services/computer-system-validation"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-5 py-3 text-sm font-semibold text-white transition-colors shrink-0"
            >
              <span>View CSV / CSA / PLC Scope</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE */}
      <section className="py-16 lg:py-22 bg-white border-b border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
                Industries We Serve
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#18222C]">
                Engineered for Regulated Life Sciences &amp; Healthcare
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#087F66]"
            >
              <span>All Industry Solutions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries#${ind.slug}`}
                className="group bg-[#F4F7F8] border border-[#D7E0E4] rounded-xl overflow-hidden hover:border-[#075985] hover:bg-white transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/9] bg-[#10263A] overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={ind.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#18222C] group-hover:text-[#075985]">
                      {ind.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3">
                      {ind.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#D7E0E4] flex flex-wrap gap-1.5">
                    {ind.regulatoryFocus.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-medium px-2 py-0.5 rounded bg-white text-[#10263A] border border-[#D7E0E4]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5 & 6. EXECUTION METHODOLOGY + WHY CHOOSE TECHVAL */}
      <section className="py-16 lg:py-22 bg-[#F4F7F8] border-b border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F66] mb-2">
                Integrated Execution Methodology
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#18222C]">
                Concept-to-Commissioning Project Lifecycle
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TURNKEY_LIFECYCLE.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-xl border border-[#D7E0E4] bg-white p-5"
                >
                  <span className="font-mono text-xs font-bold text-[#2DD4BF] bg-[#10263A] px-2.5 py-1 rounded">
                    STAGE {stage.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#18222C]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#10263A] text-white p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4BF] mb-2">
                  Why Choose Techval™
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  Focused on Quality, Compliance &amp; Practical Execution
                </h2>
              </div>
              <Link
                href="/why-techval"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2DD4BF] hover:text-white shrink-0"
              >
                <span>Six Core Pillars</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CORE_STRENGTHS.map((strength, idx) => {
                const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
                return (
                  <div
                    key={strength.title}
                    className="rounded-xl border border-white/15 bg-white/5 p-6"
                  >
                    <div className="h-10 w-10 rounded-lg bg-[#087F66]/30 border border-[#2DD4BF]/30 flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5 text-[#2DD4BF]" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {strength.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/80 leading-relaxed">
                      {strength.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. AUTHORIZED CLIENT RELATIONSHIPS (Hidden cleanly unless approved) */}
      <PartnersSection compact />

      {/* 8. COMPANY BROCHURE */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#D7E0E4] bg-[#F4F7F8] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                Corporate Profile &bull; {COMPANY_INFO.brochureTotalPages}-Page PDF
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
                {COMPANY_INFO.brochureTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
                {COMPANY_INFO.brochureDescription}
              </p>

              <dl className="grid grid-cols-3 gap-3 max-w-lg pt-1">
                <div className="rounded-lg bg-white border border-[#D7E0E4] px-3.5 py-2.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Document type
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-[#18222C]">
                    {COMPANY_INFO.brochureDocumentType}
                  </dd>
                </div>
                <div className="rounded-lg bg-white border border-[#D7E0E4] px-3.5 py-2.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Total pages
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-[#18222C]">
                    {COMPANY_INFO.brochureTotalPages}
                  </dd>
                </div>
                <div className="rounded-lg bg-white border border-[#D7E0E4] px-3.5 py-2.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    File size
                  </dt>
                  <dd className="mt-0.5 text-sm font-bold text-[#18222C]">
                    {brochureInfo.sizeFormatted}
                  </dd>
                </div>
              </dl>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={COMPANY_INFO.brochurePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Brochure</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY_INFO.brochurePath}
                  download={COMPANY_INFO.brochureFilename}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-[#10263A] bg-white hover:bg-[#10263A] hover:text-white px-5 py-3 text-sm font-semibold text-[#10263A] transition-colors"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Brochure</span>
                </a>
                <Link
                  href="/company-brochure"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#075985] hover:underline"
                >
                  <span>Online Preview Page</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <a
                href={COMPANY_INFO.brochurePath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Techval Services Corporate Brochure PDF"
                className="group relative block w-full max-w-[260px] aspect-[1310/1853] rounded-xl overflow-hidden border border-[#B9C8CF] bg-white shadow-lg hover:shadow-xl transition-shadow"
              >
                <Image
                  src={COMPANY_INFO.brochureCoverPath}
                  alt="Cover page of Techval Services Corporate Brochure (18-page PDF)"
                  fill
                  className="object-contain object-top group-hover:scale-[1.01] transition-transform duration-200"
                  sizes="260px"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT & QUOTATION CTA */}
      <ConsultationBand />
    </>
  );
}
