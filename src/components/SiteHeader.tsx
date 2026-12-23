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
import { PRIMARY_SERVICES, VALIDATION_DIVISIONS } from "@/data/services";

const RESOURCE_LINKS = [
  { label: "Why Choose Techval", href: "/why-techval", desc: "Six pillars of engineering & compliance execution" },
  { label: "Quality & Compliance", href: "/quality-compliance", desc: "GAMP 5, ALCOA+, 21 CFR Part 11 & GMP alignment" },
  { label: "Certifications & Registrations", href: "/certifications", desc: "ISO 9001:2015, Udyam & verification status" },
  { label: "Clients & Core Partners", href: "/clients-partners", desc: "Brochure-listed organizations & authorization posture" },
  { label: "Company Brochure (PDF)", href: "/company-brochure", desc: "Preview or download the official brochure" },
  { label: "Insights & Technical Briefs", href: "/insights", desc: "CSV, HVAC smoke studies, ALCOA+ & thermal mapping" },
  { label: "Careers", href: "/careers", desc: "Engineering & validation career enquiries" },
];

type OpenMenu = "services" | "resources" | "mobile" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState<{ menu: OpenMenu; path: string }>({
    menu: null,
    path: pathname,
  });
  const [mobileValidationOpen, setMobileValidationOpen] = useState(true);
  const [mobileEngineeringOpen, setMobileEngineeringOpen] = useState(false);
  const [mobileDigitalOpen, setMobileDigitalOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  const activeMenu: OpenMenu = menuState.path === pathname ? menuState.menu : null;
  const servicesOpen = activeMenu === "services";
  const resourcesOpen = activeMenu === "resources";
  const mobileOpen = activeMenu === "mobile";

  const headerRef = useRef<HTMLElement>(null);
  const servicesOpenedByHover = useRef<boolean>(false);
  const resourcesOpenedByHover = useRef<boolean>(false);

  const engineeringServices = PRIMARY_SERVICES.filter((s) => s.family === "engineering");
  const digitalServices = PRIMARY_SERVICES.filter((s) => s.family === "digital");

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
      {/* Top Contact Strip */}
      <div className="bg-[#0A1A29] text-white/90 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#2DD4BF] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
              <span className="font-medium">{COMPANY_INFO.phone}</span>
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#2DD4BF] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/75">
              <MapPin className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
              <span>{COMPANY_INFO.shortLocation}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/company-brochure"
              className="hidden sm:inline-flex items-center gap-1 text-white/85 hover:text-[#2DD4BF] transition-colors"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Brochure</span>
            </Link>
            <a
              href={COMPANY_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Techval Services on LinkedIn"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#2DD4BF] transition-colors"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#D7E0E4]">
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
              <span className="font-heading text-xl sm:text-[22px] font-bold tracking-tight text-[#18222C]">
                TECHVAL<span className="text-[#087F66]">.</span>
              </span>
              <span className="text-[10px] font-semibold tracking-[0.14em] text-[#475569] uppercase">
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
                  ? "text-[#066652] bg-[#EAF6F3]"
                  : "text-[#18222C] hover:text-[#075985] hover:bg-[#F4F7F8]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive("/about")
                  ? "text-[#066652] bg-[#EAF6F3]"
                  : "text-[#18222C] hover:text-[#075985] hover:bg-[#F4F7F8]"
              }`}
            >
              About Us
            </Link>

            {/* Grouped Services Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (!servicesOpen) servicesOpenedByHover.current = true;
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
                    ? "text-[#066652] bg-[#EAF6F3]"
                    : "text-[#18222C] hover:text-[#075985] hover:bg-[#F4F7F8]"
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

              {servicesOpen && (
                <div className="fixed left-0 right-0 top-[92px] pt-3 z-50 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="bg-white border border-[#D7E0E4] rounded-xl shadow-2xl overflow-hidden grid grid-cols-12">
                    {/* Col 1: Primary Specialist Pillar — Validation & Qualification */}
                    <div className="col-span-5 p-6 bg-white border-r border-[#D7E0E4]">
                      <div className="flex items-center justify-between border-b border-[#D7E0E4] pb-2.5 mb-3">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F66]">
                          Pharmaceutical Validation & Qualification
                        </span>
                        <Link
                          href="/services/validation-qualification"
                          className="text-xs font-semibold text-[#075985] hover:underline"
                        >
                          Overview
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {VALIDATION_DIVISIONS.map((div) => (
                          <Link
                            key={div.id}
                            href={div.href}
                            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                              pathname === div.href
                                ? "bg-[#EAF6F3] text-[#066652] font-semibold"
                                : "text-[#18222C] hover:bg-[#F4F7F8] hover:text-[#075985]"
                            }`}
                          >
                            {div.title}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Col 2: GMP Consulting & Facility Engineering */}
                    <div className="col-span-4 p-6 bg-[#F4F7F8]/60 border-r border-[#D7E0E4]">
                      <div className="flex items-center justify-between border-b border-[#D7E0E4] pb-2.5 mb-3">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#075985]">
                          GMP Consulting & Engineering
                        </span>
                        <Link
                          href="/services"
                          className="text-xs font-semibold text-[#087F66] hover:underline inline-flex items-center gap-1"
                        >
                          All Services <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                      <div className="space-y-1.5">
                        {engineeringServices.map((svc) => (
                          <Link
                            key={svc.id}
                            href={svc.href}
                            className={`block rounded-md px-3 py-2 transition-colors ${
                              pathname === svc.href
                                ? "bg-[#EAF6F3] text-[#066652]"
                                : "hover:bg-white text-[#18222C]"
                            }`}
                          >
                            <div className="text-xs font-semibold">{svc.title}</div>
                            <div className="text-[11px] text-[#475569] truncate">{svc.tagline}</div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Col 3: Secondary Digital & Consultation */}
                    <div className="col-span-3 bg-[#10263A] text-white p-6 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#2DD4BF] mb-2">
                          Digital & Business Solutions
                        </p>
                        <div className="space-y-2 mb-5">
                          {digitalServices.map((svc) => (
                            <Link
                              key={svc.id}
                              href={svc.href}
                              className="block rounded-md bg-white/5 hover:bg-white/15 border border-white/10 px-3 py-2 transition-colors"
                            >
                              <div className="text-xs font-semibold text-white">{svc.shortTitle}</div>
                              <div className="text-[11px] text-white/70 line-clamp-1">{svc.tagline}</div>
                            </Link>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-white/15">
                          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2DD4BF] mb-1.5">
                            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                            <span>Need Scope Guidance?</span>
                          </div>
                          <p className="text-xs text-white/80 leading-relaxed">
                            Share your cleanroom class, equipment list, or CSV systems for a structured proposal.
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 pt-4">
                        <Link
                          href="/request-quote"
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-[#087F66] hover:bg-[#066652] px-3 py-2.5 text-xs font-semibold text-white transition-colors"
                        >
                          <span>Request Technical Quote</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                  ? "text-[#066652] bg-[#EAF6F3]"
                  : "text-[#18222C] hover:text-[#075985] hover:bg-[#F4F7F8]"
              }`}
            >
              Industries
            </Link>

            <Link
              href="/projects"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive("/projects")
                  ? "text-[#066652] bg-[#EAF6F3]"
                  : "text-[#18222C] hover:text-[#075985] hover:bg-[#F4F7F8]"
              }`}
            >
              Projects
            </Link>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (!resourcesOpen) resourcesOpenedByHover.current = true;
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
                    ? "text-[#066652] bg-[#EAF6F3]"
                    : "text-[#18222C] hover:text-[#075985] hover:bg-[#F4F7F8]"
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
                <div className="absolute left-0 top-full pt-1.5 w-80 z-50">
                  <div className="bg-white border border-[#D7E0E4] rounded-xl shadow-xl p-2">
                    {RESOURCE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block rounded-lg px-3 py-2.5 transition-colors ${
                          pathname === item.href
                            ? "bg-[#EAF6F3] text-[#066652]"
                            : "hover:bg-[#F4F7F8] text-[#18222C]"
                        }`}
                      >
                        <div className="text-sm font-semibold">{item.label}</div>
                        <div className="text-xs text-[#475569]">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive("/contact")
                  ? "text-[#066652] bg-[#EAF6F3]"
                  : "text-[#18222C] hover:text-[#075985] hover:bg-[#F4F7F8]"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/request-quote"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-md bg-[#087F66] hover:bg-[#066652] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors"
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
              className="xl:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-[#D7E0E4] text-[#18222C] hover:bg-[#F4F7F8] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-[#D7E0E4] max-h-[calc(100vh-110px)] overflow-y-auto shadow-xl pb-20">
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-2">
            <Link
              href="/"
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              About Us
            </Link>

            {/* Family 1: Validation & Qualification */}
            <div className="border border-[#D7E0E4] rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileValidationOpen((p) => !p)}
                aria-expanded={mobileValidationOpen}
                className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#10263A] bg-[#EAF6F3] cursor-pointer"
              >
                <span>Validation & Qualification (12)</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileValidationOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileValidationOpen && (
                <div className="p-2 space-y-1 bg-white">
                  <Link
                    href="/services/validation-qualification"
                    className="flex items-center min-h-[40px] px-3 py-1.5 rounded-md text-xs font-bold text-[#075985] bg-[#EEF6FB]"
                  >
                    Validation & Qualification Overview
                  </Link>
                  {VALIDATION_DIVISIONS.map((div) => (
                    <Link
                      key={div.id}
                      href={div.href}
                      className="flex items-center min-h-[40px] px-3 py-1.5 rounded-md text-sm text-[#18222C] hover:bg-[#F4F7F8]"
                    >
                      {div.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Family 2: GMP Consulting & Facility Engineering */}
            <div className="border border-[#D7E0E4] rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileEngineeringOpen((p) => !p)}
                aria-expanded={mobileEngineeringOpen}
                className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#18222C] bg-[#F4F7F8] cursor-pointer"
              >
                <span>GMP Consulting & Engineering (6)</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileEngineeringOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileEngineeringOpen && (
                <div className="p-2 space-y-1 bg-white">
                  {engineeringServices.map((svc) => (
                    <Link
                      key={svc.id}
                      href={svc.href}
                      className="flex items-center min-h-[40px] px-3 py-1.5 rounded-md text-sm text-[#18222C] hover:bg-[#F4F7F8]"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Family 3: Digital & Business Solutions */}
            <div className="border border-[#D7E0E4] rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileDigitalOpen((p) => !p)}
                aria-expanded={mobileDigitalOpen}
                className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#18222C] bg-[#F4F7F8] cursor-pointer"
              >
                <span>Digital & Business Solutions (2)</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileDigitalOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileDigitalOpen && (
                <div className="p-2 space-y-1 bg-white">
                  {digitalServices.map((svc) => (
                    <Link
                      key={svc.id}
                      href={svc.href}
                      className="flex items-center min-h-[40px] px-3 py-1.5 rounded-md text-sm text-[#18222C] hover:bg-[#F4F7F8]"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/industries"
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              Industries We Serve
            </Link>
            <Link
              href="/projects"
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              Projects & Capabilities
            </Link>

            {/* Expandable Resources */}
            <div className="border border-[#D7E0E4] rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileResourcesOpen((p) => !p)}
                aria-expanded={mobileResourcesOpen}
                className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#18222C] bg-[#F4F7F8] cursor-pointer"
              >
                <span>Resources, Brochure & Careers</span>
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
                      className="flex items-center min-h-[40px] px-3 py-1.5 rounded-md text-sm text-[#18222C] hover:bg-[#F4F7F8]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              Contact Us
            </Link>

            <div className="pt-3 border-t border-[#D7E0E4] grid grid-cols-2 gap-2.5">
              <Link
                href="/request-quote"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#087F66] hover:bg-[#066652] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Request a Quote
              </Link>
              <a
                href={buildWhatsAppLink("Hello Techval Services, I would like to discuss a pharmaceutical validation or engineering requirement.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#075985] text-[#075985] px-4 py-2.5 text-sm font-semibold"
              >
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
