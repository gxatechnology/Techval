import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, FileDown, MessageSquare } from "lucide-react";
import { LinkedInIcon } from "@/components/BrandIcons";
import { COMPANY_INFO, buildWhatsAppLink } from "@/data/company";
import { PRIMARY_SERVICES } from "@/data/services";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#123B4A] text-white border-t border-[#0D2D38]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="bg-white rounded-lg p-1.5 shadow-xs">
                <Image
                  src="/assets/branding/techval-mark.png"
                  alt="Techval Services logo mark"
                  width={34}
                  height={34}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div>
                <div className="font-heading text-xl font-bold tracking-tight text-white">
                  TECHVAL<span className="text-[#34D399]">.</span>
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-white/70">
                  {COMPANY_INFO.tagline}
                </div>
              </div>
            </Link>

            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              {COMPANY_INFO.legalDisplayName} supports pharmaceutical, biotechnology, medical device, and healthcare organizations with engineering, validation, compliance, and digital infrastructure solutions.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={COMPANY_INFO.brochurePath}
                download={COMPANY_INFO.brochureFilename}
                className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <FileDown className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                <span>Download Brochure (PDF)</span>
              </a>
              <a
                href={COMPANY_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <LinkedInIcon className="h-4 w-4 text-[#34D399]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#6EE7B7] mb-4">
              Core Services
            </h2>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link
                  href="/services/computer-system-validation"
                  className="hover:text-white transition-colors font-medium text-white"
                >
                  Computer System Validation (CSV)
                </Link>
              </li>
              {PRIMARY_SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link href={svc.href} className="hover:text-white transition-colors">
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#6EE7B7] mb-4">
              Company
            </h2>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/why-techval" className="hover:text-white transition-colors">
                  Why Choose Techval
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white transition-colors">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Projects & Case Studies
                </Link>
              </li>
              <li>
                <Link href="/clients-partners" className="hover:text-white transition-colors">
                  Clients & Partners
                </Link>
              </li>
              <li>
                <Link href="/quality-compliance" className="hover:text-white transition-colors">
                  Quality & Compliance
                </Link>
              </li>
              <li>
                <Link href="/certifications" className="hover:text-white transition-colors">
                  Certifications
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#6EE7B7] mb-4">
              Contact Details
            </h2>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#34D399] shrink-0 mt-1" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#34D399] shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#34D399] shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink("Hello Techval Services, I would like to connect regarding your engineering and validation services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#6EE7B7] hover:text-white transition-colors font-medium"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Business Enquiry</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-white/15">
              <Link
                href="/request-quote"
                className="w-full inline-flex items-center justify-center rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>
            &copy; {currentYear} {COMPANY_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-terms" className="hover:text-white transition-colors">
              Privacy Policy & Terms
            </Link>
            <Link href="/company-brochure" className="hover:text-white transition-colors">
              Corporate Brochure
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
