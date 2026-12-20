import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy and Terms of Use",
  description:
    "Privacy Policy, enquiry data handling practices, intellectual property notice, and Terms of Use for the Techval™ Services website.",
  alternates: { canonical: "/privacy-terms" },
};

export default function PrivacyTermsPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Privacy Policy & Terms" }]} />
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Privacy Policy & Terms of Use
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/80">
            Information governance and usage terms for {COMPANY_INFO.websiteDisplay}.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10 text-sm sm:text-base text-[#46545D] leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#20282D]">
              1. Enquiry Data Collection & Purpose
            </h2>
            <p>
              When you submit a technical enquiry or quotation request through this website, {COMPANY_INFO.brandName} collects only the business contact details and project scope information you voluntarily provide (such as your name, company name, email address, phone number, industry sector, service interest, and project location).
            </p>
            <p>
              Submitted information is used solely to evaluate your technical requirements, respond to your consultation request, and prepare requested commercial or engineering proposals. We do not sell, rent, or distribute enquiry contact records to unrelated third parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#20282D]">
              2. Communication Channels
            </h2>
            <p>
              Enquiries may be routed directly to our official business email ({COMPANY_INFO.email}) or initiated by you via WhatsApp ({COMPANY_INFO.phone}) or telephone. By submitting an enquiry form with explicit consent checked, you authorize our technical team to contact you regarding the requested service.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#20282D]">
              3. Technical & Regulatory Disclaimer
            </h2>
            <p>
              Service descriptions, validation methodologies, and compliance framework references (including FDA 21 CFR Part 11, EU Annex 11, GAMP 5, WHO-GMP, EU-GMP, US FDA, MHRA, and ISO guidelines) represent areas of technical consulting and engineering support. Specific project deliverables, acceptance criteria, and commercial terms are governed exclusively by formally executed proposals and statements of work.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#20282D]">
              4. Third-Party Brand & Material References
            </h2>
            <p>
              Any reference to third-party industrial material systems (such as Sika, BASF, or Fosroc) or brochure-listed organizations reflects factual scope or prior brochure disclosures and does not imply unauthorized OEM dealership, endorsement, or certification beyond written agreements.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#20282D]">
              5. Contact Regarding Data & Terms
            </h2>
            <p>
              For questions regarding privacy, data removal requests, or website terms, please contact {COMPANY_INFO.brandName} at{" "}
              <a href={COMPANY_INFO.emailHref} className="text-[#075985] underline">
                {COMPANY_INFO.email}
              </a>{" "}
              or {COMPANY_INFO.address}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
