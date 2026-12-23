import type { Metadata } from "next";
import { MapPin, Phone, Mail, Globe, MessageSquare, ExternalLink } from "lucide-react";
import { LinkedInIcon } from "@/components/BrandIcons";
import { COMPANY_INFO, buildWhatsAppLink } from "@/data/company";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us — Rudrapur Office, Phone, WhatsApp & Email",
  description:
    "Contact Techval™ Services at 1st Floor, 73 MIG, Avas Vikas, Rudrapur, Uttarakhand 263153, India. Call +91 9759301333, email infotechval3@gmail.com, or send a WhatsApp enquiry.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#123B4A] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: "Contact Us" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6EE7B7] mb-2">
            Direct Engineering Desk
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
            Contact {COMPANY_INFO.brandName}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Reach our pharmaceutical validation, CQV, GMP support, and turnkey engineering team directly by phone, WhatsApp, email, or the enquiry form below.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F8F7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Official Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DBE4E2] rounded-xl p-6 sm:p-8 space-y-6 shadow-xs">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#075985]">
                  Official Contact Details
                </p>
                <h2 className="mt-1 font-heading text-2xl font-bold text-[#20282D]">
                  {COMPANY_INFO.brandName}
                </h2>
                <p className="text-xs text-[#46545D] mt-0.5">{COMPANY_INFO.tagline}</p>
              </div>

              <ul className="space-y-4 text-sm text-[#20282D]">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#0A9B65] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Registered Address</div>
                    <p className="text-[#46545D] mt-0.5">{COMPANY_INFO.address}</p>
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#075985] hover:underline"
                    >
                      <span>Open Address in Google Maps</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#0A9B65] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Phone</div>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="text-[#075985] font-medium hover:underline"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#0A9B65] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Official Email</div>
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-[#075985] font-medium hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-[#0A9B65] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Website</div>
                    <span className="text-[#46545D]">{COMPANY_INFO.websiteDisplay}</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <LinkedInIcon className="h-5 w-5 text-[#0A9B65] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">LinkedIn</div>
                    <a
                      href={COMPANY_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#075985] font-medium hover:underline inline-flex items-center gap-1"
                    >
                      <span>linkedin.com/company/techval-services</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              </ul>

              <div className="pt-4 border-t border-[#DBE4E2] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#123B4A] hover:bg-[#0D2D38] px-4 py-3 text-xs font-semibold text-white transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppLink(
                    "Hello Techval Services, I would like to connect regarding your services."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-4 py-3 text-xs font-semibold text-white transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm mode="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
