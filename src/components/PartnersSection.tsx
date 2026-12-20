import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, ArrowRight, ShieldAlert } from "lucide-react";
import { APPROVAL_FLAGS, BROCHURE_PARTNERS } from "@/data/company";

interface PartnersSectionProps {
  compact?: boolean;
}

export function PartnersSection({ compact = false }: PartnersSectionProps) {
  return (
    <section className="py-16 lg:py-20 bg-[#F4F8F7] border-y border-[#DBE4E2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
              Core Partners & Industry Relationships
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              Organizations Listed in the Techval™ Services Brochure
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#46545D] leading-relaxed">
              Supporting pharmaceutical, injectable, nutraceutical, and healthcare organizations across India’s regulated life-sciences ecosystem.
            </p>
          </div>
          {compact && (
            <Link
              href="/clients-partners"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#075985] hover:text-[#0A9B65] transition-colors shrink-0"
            >
              <span>View Partner Governance & Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-[#DBE4E2] border border-[#DBE4E2] rounded-xl overflow-hidden">
          {BROCHURE_PARTNERS.map((partner) => (
            <div
              key={partner.slug}
              className="bg-white p-5 flex flex-col items-center justify-center text-center min-h-[112px] transition-colors hover:bg-[#FAFDFC]"
            >
              {APPROVAL_FLAGS.partnerLogosApproved ? (
                <div className="relative h-12 w-full">
                  <Image
                    src={partner.logoPath}
                    alt={`${partner.name} logo`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 45vw, 180px"
                  />
                </div>
              ) : (
                <>
                  <Building2
                    className="h-4 w-4 text-[#075985]/60 mb-2"
                    aria-hidden="true"
                  />
                  <span className="font-heading text-sm font-bold text-[#20282D] leading-snug">
                    {partner.name}
                  </span>
                  <span className="mt-1 text-[11px] text-[#5D6C75]">
                    {partner.sector}
                  </span>
                </>
              )}
            </div>
          ))}
        </div>

        {!APPROVAL_FLAGS.partnerLogosApproved && (
          <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-white border border-[#DBE4E2] px-4 py-3 text-xs text-[#46545D]">
            <ShieldAlert
              className="h-4 w-4 text-[#075985] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p>
              <strong>Brand Authorization Note:</strong> Organizations shown above reflect the partner list published in the official Techval™ Services brochure. Third-party logo artwork is staged internally and remains pending written brand authorization prior to public display.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
