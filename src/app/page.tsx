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
} from "lucide-react";
import {
  APPROVAL_FLAGS,
  COMPANY_INFO,
  CORE_STRENGTHS,
  CREDENTIALS,
  INDUSTRIES,
} from "@/data/company";
import {
  CSV_SYSTEMS_SUPPORTED,
  CSV_TECHNICAL_SCOPE,
  PRIMARY_SERVICES,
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
  return (
    <>
      {/* SECTION 1 — HERO */}
      <section className="relative bg-[#F4F8F7] border-b border-[#DBE4E2] overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <HeroEntrance className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#C2D1CE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123B4A]">
                <span className="h-2 w-2 rounded-full bg-[#0A9B65]" aria-hidden="true" />
                <span>{COMPANY_INFO.tagline}</span>
                <span className="text-[#5D6C75]">|</span>
                <span className="text-[#075985]">Est. {COMPANY_INFO.established}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#20282D] leading-[1.08] tracking-tight">
                {COMPANY_INFO.positioning}
              </h1>

              <p className="font-heading text-lg sm:text-xl font-semibold text-[#075985]">
                {COMPANY_INFO.subHeadline}
              </p>

              <p className="text-sm sm:text-base text-[#46545D] max-w-2xl leading-relaxed">
                Turnkey Projects, Validation & Qualification, Computer System Validation (CSV), Pharmaceutical Equipment Supply, and Regulatory Consulting—engineered so your data stays trusted and your operations stay inspection-ready.
              </p>

              {/* Compliance Alignment Strip from Brochure */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "FDA 21 CFR Part 11",
                  "EU-GMP",
                  "WHO-GMP",
                  "MHRA",
                  "ISO Standards",
                ].map((std) => (
                  <span
                    key={std}
                    className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-[#077D51] text-white"
                  >
                    {std}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/request-quote"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#123B4A] bg-white hover:bg-[#123B4A] hover:text-white px-6 py-3.5 text-sm font-semibold text-[#123B4A] transition-colors"
                >
                  <span>Request a Consultation</span>
                </Link>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.12} className="lg:col-span-5">
              <div className="relative aspect-[4/4.2] max-h-[540px] w-full rounded-2xl overflow-hidden border border-[#C2D1CE] shadow-xl bg-white">
                <Image
                  src="/assets/hero/hero-cleanroom-engineer.webp"
                  alt="Pharmaceutical engineer inspecting automated sterile manufacturing facility"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#123B4A]/95 via-[#123B4A]/70 to-transparent p-5 text-white">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#6EE7B7]">
                    PLC • SCADA • LIMS • QMS • HVAC
                  </p>
                  <p className="mt-1 text-sm font-medium text-white/95">
                    Risk-based engineering and validation grounded in documented evidence.
                  </p>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* SECTION 2 — COMPANY INTRODUCTION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                We Are Techval™ Services
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#20282D] leading-tight">
                A Focused Technical Services Partner for Regulated Environments
              </h2>
              <p className="text-sm sm:text-base text-[#46545D] leading-relaxed">
                {COMPANY_INFO.summary}
              </p>
              <p className="text-sm sm:text-base text-[#46545D] leading-relaxed">
                {COMPANY_INFO.extendedSummary}
              </p>

              {/* Credentials Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {CREDENTIALS.map((cred) => (
                  <div
                    key={cred.label}
                    className="rounded-lg border border-[#DBE4E2] bg-[#F4F8F7] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#46545D]">
                        {cred.label}
                      </span>
                      {cred.verificationStatus === "pending-documentation" &&
                        !APPROVAL_FLAGS.certificatesVerified && (
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white border border-[#C2D1CE] text-[#075985]">
                            Brochure Claim
                          </span>
                        )}
                    </div>
                    <div className="mt-1 font-heading text-lg font-bold text-[#20282D]">
                      {cred.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#0A9B65]"
                >
                  <span>Read About Our Approach</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/certifications"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#46545D] hover:text-[#075985]"
                >
                  <span>View Credential Status</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#DBE4E2] shadow-md">
                <Image
                  src="/assets/services/about-techval-team.webp"
                  alt="Techval engineering, validation, and compliance specialists reviewing facility drawings"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
              </div>
              <div className="rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#075985]">
                    Regulatory Framework Alignment
                  </p>
                  <p className="text-xs text-[#46545D] mt-0.5">
                    WHO-GMP • EU-GMP • US FDA • MHRA • ISO Standards
                  </p>
                </div>
                <Link
                  href="/quality-compliance"
                  className="text-xs font-semibold text-[#077D51] hover:underline inline-flex items-center gap-1"
                >
                  <span>Quality & Compliance</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SECTION 3 — CORE SERVICE PORTFOLIO (ALL 9 CATEGORIES) */}
      <section
        id="services"
        className="py-16 lg:py-24 bg-[#F4F8F7] border-y border-[#DBE4E2]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
                Core Service Portfolio
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#20282D]">
                Nine Integrated Technical & Business Divisions
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#46545D] leading-relaxed">
                Every engineering, equipment, validation, software, workspace, and digital capability listed in the Techval™ Services brochure—structured for end-to-end facility delivery.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md border border-[#123B4A] bg-white hover:bg-[#123B4A] hover:text-white px-4 py-2.5 text-sm font-semibold text-[#123B4A] transition-colors shrink-0"
            >
              <span>All Service Divisions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRIMARY_SERVICES.map((svc) => (
              <Link
                key={svc.id}
                href={svc.href}
                className="group bg-white border border-[#DBE4E2] rounded-xl overflow-hidden hover:border-[#0A9B65] hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[16/9] bg-[#E8EFED] overflow-hidden">
                  <Image
                    src={svc.heroImage}
                    alt={svc.heroAlt}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 font-mono text-xs font-bold bg-[#123B4A]/90 text-white px-2.5 py-1 rounded">
                    {svc.number}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#075985]">
                      {svc.tagline}
                    </p>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-[#20282D] group-hover:text-[#075985] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#46545D] leading-relaxed">
                      {svc.summary}
                    </p>
                    <ul className="mt-4 pt-4 border-t border-[#DBE4E2] space-y-1.5">
                      {svc.subServices.slice(0, 3).map((sub) => (
                        <li
                          key={sub}
                          className="flex items-start gap-2 text-xs text-[#46545D]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#0A9B65] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-3 flex items-center justify-between text-sm font-semibold text-[#077D51]">
                    <span>Explore Service</span>
                    <ArrowRight
                      className="h-4 w-4 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — COMPUTER SYSTEM VALIDATION (PROMINENT CAPABILITY) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="rounded-2xl border border-[#DBE4E2] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            {/* Left Technical Scope Panel */}
            <div className="lg:col-span-7 bg-[#F6F5EF] p-7 sm:p-10 lg:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-md bg-white border border-[#DBE4E2] px-3 py-1 text-xs font-semibold text-[#075985]">
                <Cpu className="h-4 w-4 text-[#0A9B65]" aria-hidden="true" />
                <span>Core Validation Practice • GAMP 5 Aligned</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#20282D] leading-tight">
                Computer System Validation (CSV)
              </h2>

              <p className="text-sm sm:text-base text-[#46545D] leading-relaxed">
                GAMP 5 risk-based validation for computerized systems operating in GMP-regulated environments—supporting compliance with FDA 21 CFR Part 11, EU Annex 11, WHO-GMP, EU-GMP, US FDA expectations, and ALCOA+ data integrity principles.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CSV_TECHNICAL_SCOPE.slice(0, 12).map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 rounded-md bg-white/90 border border-[#E5E2D7] px-3 py-2 text-xs font-medium text-[#20282D]"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#0A9B65] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/services/computer-system-validation"
                  className="inline-flex items-center gap-2 rounded-md bg-[#075985] hover:bg-[#054263] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>View Complete CSV Scope (17 Deliverables)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/request-quote?service=Computer+System+Validation+(CSV)"
                  className="inline-flex items-center gap-2 rounded-md border border-[#C2D1CE] bg-white hover:bg-[#F4F8F7] px-5 py-3 text-sm font-semibold text-[#20282D] transition-colors"
                >
                  <span>Request CSV Audit Support</span>
                </Link>
              </div>
            </div>

            {/* Right Supported Systems Matrix */}
            <div className="lg:col-span-5 bg-[#123B4A] text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6EE7B7] mb-2">
                  Systems Supported
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-6">
                  Validated Automation & Enterprise Platforms
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {CSV_SYSTEMS_SUPPORTED.map((sys) => (
                    <div
                      key={sys.code}
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5"
                    >
                      <span className="font-mono text-xs font-bold text-[#6EE7B7]">
                        {sys.code}
                      </span>
                      <span className="text-xs text-white/85 text-right">{sys.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 pt-5 border-t border-white/15 text-xs text-white/75 leading-relaxed">
                Scope covers URS/FRS/HDS/SDS authoring, IQ/OQ/PQ protocols, audit trail & user access checks, electronic signatures, backup/restore verification, and periodic review.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SECTION 5 — INDUSTRIES WE SERVE */}
      <section className="py-16 lg:py-24 bg-[#F4F8F7] border-y border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
                Industries We Serve
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#20282D]">
                Engineered for Life Sciences & Regulated Facilities
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#0A9B65]"
            >
              <span>Explore All Industry Solutions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries#${ind.slug}`}
                className="group bg-white border border-[#DBE4E2] rounded-xl overflow-hidden hover:border-[#075985] transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#E8EFED] overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={ind.alt}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#20282D] group-hover:text-[#075985]">
                      {ind.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#46545D] leading-relaxed">
                      {ind.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#DBE4E2] flex flex-wrap gap-1.5">
                    {ind.regulatoryFocus.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-medium px-2 py-0.5 rounded bg-[#F4F8F7] text-[#123B4A] border border-[#DBE4E2]"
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

      {/* SECTION 6 — INTEGRATED PROJECT SOLUTIONS (8-STAGE LIFECYCLE) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#077D51] mb-2">
              Integrated Project Execution
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#20282D]">
              Concept-to-Commissioning Project Lifecycle
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#46545D] leading-relaxed">
              Single-point coordination across facility layout, cleanroom installation, HVAC, utilities, automation, qualification, and compliance documentation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TURNKEY_LIFECYCLE.map((stage) => (
              <div
                key={stage.step}
                className="relative rounded-xl border border-[#DBE4E2] bg-[#F4F8F7] p-5 hover:border-[#0A9B65] transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-white bg-[#123B4A] px-2.5 py-1 rounded">
                    STAGE {stage.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#0A9B65]" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#20282D]">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#46545D] leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/services/turnkey-pharmaceutical-projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#0A9B65]"
            >
              <span>Explore Turnkey Pharmaceutical Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 — WHY CHOOSE TECHVAL (6 STRENGTHS) */}
      <section className="py-16 lg:py-24 bg-[#123B4A] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
                Why Choose Techval™
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                A Partner Focused on Quality, Compliance & Practical Execution
              </h2>
            </div>
            <Link
              href="/why-techval"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#6EE7B7] hover:text-white shrink-0"
            >
              <span>Our Six Core Pillars</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_STRENGTHS.map((strength, idx) => {
              const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
              return (
                <div
                  key={strength.title}
                  className="rounded-xl border border-white/15 bg-white/5 p-6 hover:bg-white/10 transition-colors"
                >
                  <div className="h-10 w-10 rounded-lg bg-[#0A9B65]/20 border border-[#34D399]/30 flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5 text-[#6EE7B7]" aria-hidden="true" />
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
      </section>

      {/* SECTION 8 — CLIENTS AND CORE PARTNERS */}
      <PartnersSection compact />

      {/* SECTION 9 — COMPANY BROCHURE */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#DBE4E2] bg-[#F4F8F7] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985]">
                Official Corporate Profile
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
                Download the Techval™ Services Corporate Brochure
              </h2>
              <p className="text-sm sm:text-base text-[#46545D] leading-relaxed max-w-2xl">
                Access the complete technical capability overview—covering turnkey pharmaceutical projects, cleanroom & process equipment supply, validation divisions, CSV scope, compliance consulting, engineering/IT solutions, DMS/QMS/TMS platforms, and contact details in a single portable PDF.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={COMPANY_INFO.brochurePath}
                  download={COMPANY_INFO.brochureFilename}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Company Brochure (PDF)</span>
                </a>
                <Link
                  href="/company-brochure"
                  className="inline-flex items-center gap-2 rounded-md border border-[#123B4A] bg-white hover:bg-[#123B4A] hover:text-white px-5 py-3 text-sm font-semibold text-[#123B4A] transition-colors"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>Preview Brochure Online</span>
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
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#C2D1CE] shadow-md bg-white">
                <Image
                  src="/assets/hero/hero-full-brochure.webp"
                  alt="Preview of the official Techval Services corporate brochure cover"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — CONSULTATION AND ENQUIRY */}
      <ConsultationBand />
    </>
  );
}
