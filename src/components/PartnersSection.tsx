import React from "react";
import Image from "next/image";
import { APPROVAL_FLAGS, BROCHURE_PARTNERS } from "@/data/company";

interface PartnersSectionProps {
  compact?: boolean;
}

/**
 * Only renders once written third-party partner permissions and verified
 * client relationships are explicitly approved via APPROVAL_FLAGS.
 */
export function PartnersSection({ compact = false }: PartnersSectionProps) {
  if (!APPROVAL_FLAGS.partnerLogosApproved || BROCHURE_PARTNERS.length === 0) {
    return null;
  }

  return (
    <section className="py-16 lg:py-20 bg-[#F4F7F8] border-y border-[#D7E0E4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={compact ? "mb-8" : "mb-10"}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
            Client & Industry Relationships
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18222C]">
            Authorized Client Organizations
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-[#D7E0E4] border border-[#D7E0E4] rounded-xl overflow-hidden">
          {BROCHURE_PARTNERS.map((partner) => (
            <div
              key={partner.slug}
              className="bg-white p-5 flex flex-col items-center justify-center text-center min-h-[112px]"
            >
              <div className="relative h-12 w-full">
                <Image
                  src={partner.logoPath}
                  alt={`${partner.name} logo`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 640px) 45vw, 180px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
