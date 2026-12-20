"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  FileDown,
} from "lucide-react";
import { LinkedInIcon } from "@/components/BrandIcons";
import { COMPANY_INFO, buildWhatsAppLink } from "@/data/company";
import { PRIMARY_SERVICES } from "@/data/services";

const RESOURCE_LINKS = [
  { label: "Why Choose Techval", href: "/why-techval", desc: "Six pillars of engineering & compliance execution" },
  { label: "Quality & Compliance", href: "/quality-compliance", desc: "GAMP 5, ALCOA+, 21 CFR Part 11 & GMP alignment" },
  { label: "Certifications & Registrations", href: "/certifications", desc: "ISO 9001:2015, Udyam & credential verification status" },
  { label: "Clients & Partners", href: "/clients-partners", desc: "Brochure-listed organizations & authorization posture" },
  { label: "Company Brochure (PDF)", href: "/company-brochure", desc: "Preview or download the official brochure" },
  { label: "Insights & Technical Briefs", href: "/insights", desc: "Engineering, validation & data integrity guidance" },
];

type OpenMenu = "services" | "resources" | "mobile" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState<{ menu: OpenMenu; path: string }>({
    menu: null,
    path: pathname,
  });
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  const activeMenu: OpenMenu = menuState.path === pathname ? menuState.menu : null;
  const servicesOpen = activeMenu === "services";
  const resourcesOpen = activeMenu === "resources";
  const mobileOpen = activeMenu === "mobile";

  const headerRef = useRef<HTMLElement>(null);
  const servicesOpenedByHover = useRef<boolean>(false);
  const resourcesOpenedByHover = useRef<boolean>(false);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuState({ menu: null, path: pathname });
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuState({ menu: null, path: pathname });
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full bg-white shadow-xs">
      {/* Top Information Bar */}
      <div className="bg-[#123B4A] text-white/90 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#6EE7B7] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#0A9B65]" aria-hidden="true" />
              <span className="font-medium">{COMPANY_INFO.phone}</span>
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#6EE7B7] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#0A9B65]" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/80">
              <MapPin className="h-3.5 w-3.5 text-[#0A9B65]" aria-hidden="true" />
              <span>{COMPANY_INFO.shortLocation}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/company-brochure"
              className="hidden sm:inline-flex items-center gap-1 text-white/85 hover:text-[#6EE7B7] transition-colors"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Brochure</span>
            </Link>
            <a
              href={COMPANY_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Techval Services on LinkedIn"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#6EE7B7] transition-colors"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#DBE4E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:rounded-md"
            aria-label="Techval Services Home"
          >
            <Image
              src="/assets/branding/techval-mark.png"
              alt="Techval Services logo mark"
              width={38}
              height={38}
              priority
              className="h-9 w-9 object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-heading text-xl sm:text-[22px] font-bold tracking-tight text-[#20282D]">
                TECHVAL<span className="text-[#0A9B65]">.</span>
              </span>
              <span className="text-[10px] font-medium tracking-[0.14em] text-[#46545D] uppercase">
                Services
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive("/")
                  ? "text-[#077D51] bg-[#ECF7F2]"
                  : "text-[#20282D] hover:text-[#075985] hover:bg-[#F4F8F7]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive("/about")
                  ? "text-[#077D51] bg-[#ECF7F2]"
                  : "text-[#20282D] hover:text-[#075985] hover:bg-[#F4F8F7]"
              }`}
            >
              About Us
            </Link>

            {/* Services Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (!servicesOpen) {
                  servicesOpenedByHover.current = true;
                }
                setMenuState({ menu: "services", path: pathname });
              }}
              onMouseLeave={() => {
                servicesOpenedByHover.current = false;
                setMenuState({ menu: null, path: pathname });
              }}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => {
                  if (servicesOpen && servicesOpenedByHover.current) {
                    servicesOpenedByHover.current = false;
                    return;
                  }
                  servicesOpenedByHover.current = false;
                  setMenuState({
                    menu: servicesOpen ? null : "services",
                    path: pathname,
                  });
                }}
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  isActive("/services")
                    ? "text-[#077D51] bg-[#ECF7F2]"
                    : "text-[#20282D] hover:text-[#075985] hover:bg-[#F4F8F7]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Mega Menu Panel */}
              {servicesOpen && (
                <div className="fixed left-0 right-0 top-[92px] pt-3 z-50 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="bg-white border border-[#DBE4E2] rounded-xl shadow-xl overflow-hidden grid grid-cols-12">
                    <div className="col-span-8 p-6 bg-white">
                      <div className="flex items-center justify-between border-b border-[#DBE4E2] pb-3 mb-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#075985]">
                            Complete Service Architecture
                          </p>
                          <p className="text-xs text-[#46545D]">
                            Nine core pharmaceutical engineering, validation, compliance, and digital divisions
                          </p>
                        </div>
                        <Link
                          href="/services"
                          className="text-xs font-semibold text-[#077D51] hover:underline inline-flex items-center gap-1"
                        >
                          View All Services <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        {PRIMARY_SERVICES.map((svc) => (
                          <Link
                            key={svc.id}
                            href={svc.href}
                            className={`group p-3 rounded-lg border transition-colors ${
                              pathname === svc.href
                                ? "border-[#0A9B65] bg-[#ECF7F2]/60"
                                : "border-transparent hover:border-[#DBE4E2] hover:bg-[#F4F8F7]"
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-mono text-[11px] font-semibold text-[#077D51] bg-[#ECF7F2] px-1.5 py-0.5 rounded">
                                {svc.number}
                              </span>
                              <span className="text-sm font-semibold text-[#20282D] group-hover:text-[#075985] leading-snug">
                                {svc.shortTitle}
                              </span>
                            </div>
                            <p className="text-xs text-[#46545D] line-clamp-2 leading-relaxed">
                              {svc.tagline}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Featured CSV Capability Panel */}
                    <div className="col-span-4 bg-[#123B4A] text-white p-6 flex flex-col justify-between">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7] mb-2">
                          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                          <span>Primary Technical Capability</span>
                        </div>
                        <h3 className="font-heading text-lg font-bold text-white mb-2">
                          Computer System Validation (CSV)
                        </h3>
                        <p className="text-xs text-white/80 leading-relaxed mb-4">
                          GAMP 5 risk-based validation for PLC-HMI, SCADA, EMS, BMS, LIMS, QMS, DMS, TMS, and ERP systems aligned with FDA 21 CFR Part 11 & EU Annex 11.
                        </p>
                        <ul className="space-y-1.5 text-xs text-white/85 mb-5">
                          <li>• URS, FRS, HDS & SDS Preparation</li>
                          <li>• IQ / OQ / PQ & Audit Trail Verification</li>
                          <li>• ALCOA+ Data Integrity & Periodic Review</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <Link
                          href="/services/computer-system-validation"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                        >
                          <span>Explore CSV Scope</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href="/request-quote?service=Computer+System+Validation+(CSV)"
                          className="w-full inline-flex items-center justify-center rounded-md border border-white/25 hover:bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors"
                        >
                          Request CSV Consultation
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/industries"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive("/industries")
                  ? "text-[#077D51] bg-[#ECF7F2]"
                  : "text-[#20282D] hover:text-[#075985] hover:bg-[#F4F8F7]"
              }`}
            >
              Industries
            </Link>

            <Link
              href="/projects"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive("/projects")
                  ? "text-[#077D51] bg-[#ECF7F2]"
                  : "text-[#20282D] hover:text-[#075985] hover:bg-[#F4F8F7]"
              }`}
            >
              Projects
            </Link>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (!resourcesOpen) {
                  resourcesOpenedByHover.current = true;
                }
                setMenuState({ menu: "resources", path: pathname });
              }}
              onMouseLeave={() => {
                resourcesOpenedByHover.current = false;
                setMenuState({ menu: null, path: pathname });
              }}
            >
              <button
                type="button"
                aria-expanded={resourcesOpen}
                aria-haspopup="true"
                onClick={() => {
                  if (resourcesOpen && resourcesOpenedByHover.current) {
                    resourcesOpenedByHover.current = false;
                    return;
                  }
                  resourcesOpenedByHover.current = false;
                  setMenuState({
                    menu: resourcesOpen ? null : "resources",
                    path: pathname,
                  });
                }}
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  RESOURCE_LINKS.some((r) => isActive(r.href))
                    ? "text-[#077D51] bg-[#ECF7F2]"
                    : "text-[#20282D] hover:text-[#075985] hover:bg-[#F4F8F7]"
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    resourcesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {resourcesOpen && (
                <div className="absolute left-0 top-full pt-1 w-80 z-50">
                  <div className="bg-white border border-[#DBE4E2] rounded-xl shadow-xl p-2">
                    {RESOURCE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block rounded-lg px-3 py-2.5 transition-colors ${
                          pathname === item.href
                            ? "bg-[#ECF7F2] text-[#077D51]"
                            : "hover:bg-[#F4F8F7] text-[#20282D]"
                        }`}
                      >
                        <div className="text-sm font-semibold">{item.label}</div>
                        <div className="text-xs text-[#46545D]">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/careers"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive("/careers")
                  ? "text-[#077D51] bg-[#ECF7F2]"
                  : "text-[#20282D] hover:text-[#075985] hover:bg-[#F4F8F7]"
              }`}
            >
              Careers
            </Link>

            <Link
              href="/contact"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive("/contact")
                  ? "text-[#077D51] bg-[#ECF7F2]"
                  : "text-[#20282D] hover:text-[#075985] hover:bg-[#F4F8F7]"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/request-quote"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() =>
                setMenuState({
                  menu: mobileOpen ? null : "mobile",
                  path: pathname,
                })
              }
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="xl:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-[#DBE4E2] text-[#20282D] hover:bg-[#F4F8F7] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-[#DBE4E2] max-h-[calc(100vh-102px)] overflow-y-auto shadow-lg">
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-[#20282D] hover:bg-[#F4F8F7]"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-[#20282D] hover:bg-[#F4F8F7]"
            >
              About Us
            </Link>

            {/* Expandable Services */}
            <div className="border border-[#DBE4E2] rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((p) => !p)}
                aria-expanded={mobileServicesOpen}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#20282D] bg-[#F4F8F7] cursor-pointer"
              >
                <span>Services (All 9 Divisions + CSV)</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="p-2 space-y-1 bg-white">
                  <Link
                    href="/services/computer-system-validation"
                    className="block px-3 py-2 rounded-md text-xs font-semibold text-[#075985] bg-[#EEF6FB]"
                  >
                    Featured: Computer System Validation (CSV)
                  </Link>
                  {PRIMARY_SERVICES.map((svc) => (
                    <Link
                      key={svc.id}
                      href={svc.href}
                      className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-[#20282D] hover:bg-[#F4F8F7]"
                    >
                      <span className="font-mono text-xs text-[#077D51]">{svc.number}</span>
                      <span>{svc.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/industries"
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-[#20282D] hover:bg-[#F4F8F7]"
            >
              Industries We Serve
            </Link>
            <Link
              href="/projects"
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-[#20282D] hover:bg-[#F4F8F7]"
            >
              Projects & Case Studies
            </Link>

            {/* Expandable Resources */}
            <div className="border border-[#DBE4E2] rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileResourcesOpen((p) => !p)}
                aria-expanded={mobileResourcesOpen}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#20282D] bg-[#F4F8F7] cursor-pointer"
              >
                <span>Resources & Credentials</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileResourcesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileResourcesOpen && (
                <div className="p-2 space-y-1 bg-white">
                  {RESOURCE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-3 py-2 rounded-md text-sm text-[#20282D] hover:bg-[#F4F8F7]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/careers"
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-[#20282D] hover:bg-[#F4F8F7]"
            >
              Careers
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-2.5 rounded-md text-sm font-semibold text-[#20282D] hover:bg-[#F4F8F7]"
            >
              Contact Us
            </Link>

            <div className="pt-3 border-t border-[#DBE4E2] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Link
                href="/request-quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-4 py-3 text-sm font-semibold text-white"
              >
                Request a Quote
              </Link>
              <a
                href={buildWhatsAppLink("Hello Techval Services, I would like to discuss a project requirement.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#075985] text-[#075985] px-4 py-3 text-sm font-semibold"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
