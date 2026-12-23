import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Award,
  Layers,
  FileText,
  Users,
  HeartHandshake,
  FileDown,
  Eye,
  Cpu,
  ExternalLink,
  Wrench,
} from "lucide-react";
import {
  APPROVAL_FLAGS,
  COMPANY_INFO,
  CORE_STRENGTHS,
  CREDENTIALS,
  INDUSTRIES,
} from "@/data/company";
import {
  APPROVED_SERVICES,
  CSV_SYSTEMS_SUPPORTED,
  CSV_TECHNICAL_SCOPE,
  TURNKEY_LIFECYCLE,
} from "@/data/services";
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
  const validationTesting = APPROVED_SERVICES.filter(
    (s) => s.group === "validation-testing"
  );
  const cqvGmpTurnkey = APPROVED_SERVICES.filter(
    (s) => s.group === "cqv-gmp-turnkey"
  );

  return (
    <>
      {/* SECTION 1 — HERO (Strict 10-Service Pharmaceutical Validation Focus) */}
      <section className="relative bg-[#F4F7F8] border-b border-[#D7E0E4] overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <HeroEntrance className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#B9C8CF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#10263A]">
                <span className="h-2 w-2 rounded-full bg-[#087F66]" aria-hidden="true" />
                <span>{COMPANY_INFO.tagline}</span>
                <span className="text-[#64748B]">|</span>
                <span className="text-[#075985]">Est. {COMPANY_INFO.established} • India</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[50px] font-extrabold text-[#18222C] leading-[1.08] tracking-tight">
                {COMPANY_INFO.positioning}
              </h1>

              <p className="font-heading text-base sm:text-xl font-semibold text-[#075985]">
                {COMPANY_INFO.subHeadline}
              </p>

              <p className="text-sm sm:text-base text-[#475569] max-w-xl leading-relaxed">
                Dedicated pharmaceutical validation and engineering across 10 specialized disciplines—Airflow Visualization (AFVS), CSV/CSA/PLC, Pure Steam Quality Testing (PSQT), Thermal Validation, Temperature Mapping, Compressed Air & Gases, HVAC Qualification, CQV, GMP Support Services, and Turnkey Projects.
              </p>

              {/* Regulatory Alignment Strip */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "EU-GMP Annex 1, 11 & 15",
                  "FDA 21 CFR Part 11 & CSA",
                  "WHO-GMP & TRS 961",
                  "GAMP® 5",
                  "ISO 14644 & 8573",
                  "EN 285 / HTM 01-01",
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
                  <span>Explore All 10 Services</span>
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
                  src="/assets/images/v3/home-hero.webp"
                  alt="Illustrative visual: Indian pharmaceutical validation engineer inspecting a sterile stainless steel process skid"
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
                    AFVS • CSV/CSA/PLC • PSQT • THERMAL & MAPPING • GASES • HVAC • CQV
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

      {/* SECTION 2 — CONCISE CREDIBILITY & COMPANY INTRODUCTION */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                Who We Are • Techval™ Services
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#18222C] leading-tight">
                Focused Technical Partner for Regulated Life Sciences
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {COMPANY_INFO.summary}
              </p>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {COMPANY_INFO.extendedSummary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {CREDENTIALS.map((cred) => (
                  <div
                    key={cred.label}
                    className="rounded-lg border border-[#D7E0E4] bg-[#F4F7F8] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                        {cred.label}
                      </span>
                      {cred.verificationStatus === "pending-documentation" &&
                        !APPROVAL_FLAGS.certificatesVerified && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-[#B9C8CF] text-[#075985]">
                            Pending Verification
                          </span>
                        )}
                    </div>
                    <div className="mt-1 font-heading text-lg font-bold text-[#18222C]">
                      {cred.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#087F66]"
                >
                  <span>About Techval™ Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/certifications"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#075985]"
                >
                  <span>Credential Verification Status</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#D7E0E4] shadow-md bg-[#10263A]">
                <Image
                  src="/assets/images/v3/about-team-concept.webp"
                  alt="Illustrative visual: Indian pharmaceutical engineers reviewing cleanroom facility blueprints"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                <div className="absolute bottom-3 left-3 rounded bg-[#10263A]/85 px-2.5 py-1 text-[10px] font-medium text-white">
                  Illustrative engineering review concept
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SECTION 3 — VALIDATION & UTILITY TESTING SERVICES (01–07) */}
      <section
        id="validation-services"
        className="py-16 lg:py-22 bg-[#F4F7F8] border-y border-[#D7E0E4]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087F66] mb-2">
                Core Validation & Utility Testing (01–07)
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#18222C]">
                Specialized Pharmaceutical Validation & Testing Portfolio
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                Targeted cleanroom airflow studies, computerized system assurance, pure steam quality testing, thermal chamber/storage qualification, utility gas testing, and HVAC cleanroom balancing.
              </p>
            </div>
            <Link
              href="/services"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#10263A] hover:bg-[#0A1A29] px-5 py-2.5 text-sm font-semibold text-white transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>All 10 Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {validationTesting.map((svc) => (
              <Link
                key={svc.id}
                href={svc.href}
                className="group rounded-xl border border-[#B9C8CF] bg-white hover:border-[#087F66] shadow-2xs p-6 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded bg-[#EAF6F3] text-[#066652]">
                      SERVICE {svc.number}
                    </span>
                    <span className="text-[11px] font-semibold text-[#075985]">
                      {svc.groupLabel}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#18222C] group-hover:text-[#075985] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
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
                <div className="mt-5 pt-3 border-t border-[#D7E0E4] flex items-center justify-between text-xs font-semibold text-[#087F66]">
                  <span>View Protocol & Deliverables</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — FEATURED CSV / CSA / PLC VALIDATION MATRIX */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="rounded-2xl border border-[#D7E0E4] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            <div className="lg:col-span-7 bg-[#F7F6F1] p-7 sm:p-10 lg:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-md bg-white border border-[#D7E0E4] px-3 py-1 text-xs font-semibold text-[#075985]">
                <Cpu className="h-4 w-4 text-[#087F66]" aria-hidden="true" />
                <span>Service 02 • GAMP® 5 & FDA CSA Aligned</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#18222C] leading-tight">
                Computer System Validation (CSV/CSA/PLC)
              </h2>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                End-to-end GAMP 5 CSV, FDA Computer Software Assurance (CSA), and PLC/SCADA automation validation for GxP software across on-premise, cloud, hybrid, and SaaS environments—supporting 21 CFR Part 11, EU Annex 11, and ALCOA+ data integrity.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CSV_TECHNICAL_SCOPE.slice(0, 12).map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-md bg-white border border-[#E2DFD4] px-3 py-2 text-xs font-medium text-[#18222C]"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#087F66] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/services/computer-system-validation"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Full CSV / CSA / PLC Scope</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/request-quote?service=Computer+System+Validation+(CSV%2FCSA%2FPLC)"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-[#B9C8CF] bg-white hover:bg-[#F4F7F8] px-5 py-3 text-sm font-semibold text-[#18222C] transition-colors"
                >
                  <span>Request CSV Consultation</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#10263A] text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#2DD4BF] mb-2">
                  Systems Validated
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-6">
                  Automation, Cloud & Enterprise GxP Platforms
                </h3>
                <div className="space-y-2.5">
                  {CSV_SYSTEMS_SUPPORTED.map((sys) => (
                    <div
                      key={sys.code}
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5"
                    >
                      <span className="font-mono text-xs font-bold text-[#2DD4BF]">
                        {sys.code}
                      </span>
                      <span className="text-xs text-white/85 text-right">{sys.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-6 pt-5 border-t border-white/15 text-xs text-white/75 leading-relaxed">
                Covers URS/FRS/HDS/SDS, IQ/OQ/PQ, PLC IO/interlocks, Part 11/Annex 11 gap assessments, audit trails, electronic signatures, backup/restore, and periodic review.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SECTION 5 — CQV, GMP SUPPORT SERVICES & TURNKEY PHARMACEUTICAL PROJECTS (08–10) */}
      <section className="py-16 lg:py-22 bg-[#F4F7F8] border-y border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
                <Wrench className="h-4 w-4 text-[#087F66]" aria-hidden="true" />
                <span>Integrated Lifecycle Delivery (08–10)</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#18222C]">
                CQV, GMP Support Services & Turnkey Pharmaceutical Projects
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Includes cleanroom containment & sanitary process equipment coverage, clean utility qualification, SOP/QMS/training, third-party audits, and greenfield/brownfield turnkey delivery.
              </p>
            </div>
            <Link
              href="/services/commissioning-qualification-validation"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#087F66]"
            >
              <span>View CQV & Equipment Coverage</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {cqvGmpTurnkey.map((svc) => (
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
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 font-mono text-[11px] font-bold bg-[#10263A]/90 text-[#2DD4BF] px-2.5 py-1 rounded">
                      SERVICE {svc.number}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#075985]">
                      {svc.tagline}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-[#18222C] group-hover:text-[#075985]">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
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
                  <span>Explore Service Details</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — INDUSTRIES WE SERVE */}
      <section className="py-16 lg:py-22 bg-white border-b border-[#D7E0E4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
                Industries We Serve
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#18222C]">
                Engineered for Regulated Life Sciences & Healthcare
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
                    <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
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

      {/* SECTION 7 — CONCEPT-TO-COMMISSIONING LIFECYCLE + SIX STRENGTHS */}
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
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-[#2DD4BF] bg-[#10263A] px-2.5 py-1 rounded">
                      STAGE {stage.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#18222C]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Techval — 6 Strengths */}
          <div className="rounded-2xl bg-[#10263A] text-white p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2DD4BF] mb-2">
                  Why Choose Techval™
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  Focused on Quality, Compliance & Practical Execution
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

      {/* SECTION 8 — BROCHURE-LISTED ORGANIZATIONS + UPDATED CORPORATE BROCHURE */}
      <PartnersSection compact />

      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#D7E0E4] bg-[#F4F7F8] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                Updated V4 Corporate Profile
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
                Download the Techval™ Services Capabilities Brochure
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
                Review our aligned 10-service pharmaceutical portfolio covering AFVS Smoke Studies, CSV/CSA/PLC, Pure Steam Quality Testing (PSQT), Thermal Validation, Temperature Mapping, Compressed Air & Gases, HVAC Qualification, CQV, GMP Support Services, and Turnkey Projects.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={COMPANY_INFO.brochurePath}
                  download={COMPANY_INFO.brochureFilename}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Brochure (PDF)</span>
                </a>
                <Link
                  href="/company-brochure"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-md border border-[#10263A] bg-white hover:bg-[#10263A] hover:text-white px-5 py-3 text-sm font-semibold text-[#10263A] transition-colors"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>Preview Online</span>
                </Link>
                <a
                  href={COMPANY_INFO.brochurePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#075985] hover:underline"
                >
                  <span>Open PDF Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#B9C8CF] bg-[#10263A] p-6 text-white space-y-3">
                <span className="font-mono text-[11px] text-[#2DD4BF] uppercase tracking-wider">
                  PDF Document Summary
                </span>
                <div className="font-heading text-xl font-bold">
                  Techval™ Services Corporate Brochure
                </div>
                <ul className="space-y-1.5 text-xs text-white/80">
                  <li>• 7 Core Validation & Testing Services (AFVS to HVAC)</li>
                  <li>• CQV (Facilities, Utilities, Process & Lab Equipment)</li>
                  <li>• GMP Support, Consulting, Training & Third-Party Audits</li>
                  <li>• Turnkey Pharmaceutical Projects & Rudrapur Contact</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — CONSULTATION BAND */}
      <ConsultationBand />
    </>
  );
}
