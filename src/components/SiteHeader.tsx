"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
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
import { APPROVED_SERVICES } from "@/data/services";

const RESOURCE_LINKS = [
  { label: "Why Choose Techval", href: "/why-techval", desc: "Six pillars of engineering & compliance execution" },
  { label: "Quality & Compliance", href: "/quality-compliance", desc: "GAMP 5, ALCOA+, 21 CFR Part 11 & GMP frameworks" },
  { label: "Company Brochure (18-Page PDF)", href: "/company-brochure", desc: "Explore our pharmaceutical validation, qualification & GMP services" },
  { label: "Insights & Technical Briefs", href: "/insights", desc: "CSV/CSA, HVAC smoke studies, ALCOA+ & thermal mapping" },
  { label: "Careers", href: "/careers", desc: "Validation & engineering career enquiries" },
];

type OpenMenu = "services" | "resources" | "mobile" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState<{ menu: OpenMenu; path: string }>({
    menu: null,
    path: pathname,
  });
  const [mobileValidationOpen, setMobileValidationOpen] = useState(true);
  const [mobileCqvTurnkeyOpen, setMobileCqvTurnkeyOpen] = useState(true);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  const activeMenu: OpenMenu = menuState.path === pathname ? menuState.menu : null;
  const servicesOpen = activeMenu === "services";
  const resourcesOpen = activeMenu === "resources";
  const mobileOpen = activeMenu === "mobile";

  const headerRef = useRef<HTMLElement>(null);
  const servicesContainerRef = useRef<HTMLDivElement>(null);
  const resourcesContainerRef = useRef<HTMLDivElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const resourcesTriggerRef = useRef<HTMLButtonElement>(null);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHoverRef = useRef<OpenMenu>(null);

  const validationTestingServices = APPROVED_SERVICES.filter(
    (s) => s.group === "validation-testing"
  );
  const cqvTurnkeyServices = APPROVED_SERVICES.filter(
    (s) => s.group === "cqv-gmp-turnkey"
  );

  const cancelPendingClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeAllMenus = useCallback(() => {
    cancelPendingClose();
    openedByHoverRef.current = null;
    setMenuState({ menu: null, path: pathname });
  }, [cancelPendingClose, pathname]);

  const scheduleClose = useCallback(() => {
    cancelPendingClose();
    closeTimerRef.current = setTimeout(() => {
      openedByHoverRef.current = null;
      setMenuState((prev) =>
        prev.menu === "mobile" ? prev : { menu: null, path: pathname }
      );
    }, 260);
  }, [cancelPendingClose, pathname]);

  const openMenu = useCallback(
    (target: "services" | "resources", viaHover: boolean) => {
      cancelPendingClose();
      openedByHoverRef.current = viaHover ? target : null;
      setMenuState({ menu: target, path: pathname });
    },
    [cancelPendingClose, pathname]
  );

  // Clean up timer on unmount / route change
  useEffect(() => {
    return () => cancelPendingClose();
  }, [cancelPendingClose, pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeAllMenus();
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        const current = activeMenu;
        closeAllMenus();
        if (current === "services") {
          servicesTriggerRef.current?.focus();
        } else if (current === "resources") {
          resourcesTriggerRef.current?.focus();
        }
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeMenu, closeAllMenus]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full bg-white shadow-xs relative">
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

            {/* Services Trigger (Continuous interactive hover + keyboard disclosure) */}
            <div
              ref={servicesContainerRef}
              className="flex items-center"
              onMouseEnter={() => openMenu("services", true)}
              onMouseLeave={scheduleClose}
              onFocusCapture={() => cancelPendingClose()}
              onBlurCapture={(e) => {
                const nextFocus = e.relatedTarget as Node | null;
                if (
                  servicesOpen &&
                  nextFocus &&
                  headerRef.current?.contains(nextFocus) &&
                  !servicesContainerRef.current?.contains(nextFocus)
                ) {
                  // Focus moved to another header item outside Services mega-menu region
                  const megaPanel = document.getElementById("desktop-services-megamenu");
                  if (!megaPanel || !megaPanel.contains(nextFocus)) {
                    closeAllMenus();
                  }
                }
              }}
            >
              <button
                ref={servicesTriggerRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="desktop-services-megamenu"
                aria-haspopup="true"
                onClick={() => {
                  if (servicesOpen && openedByHoverRef.current === "services") {
                    openedByHoverRef.current = null;
                    return;
                  }
                  if (servicesOpen) {
                    closeAllMenus();
                  } else {
                    openMenu("services", false);
                  }
                }}
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  servicesOpen || isActive("/services")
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
              Capabilities
            </Link>

            {/* Resources Dropdown (Seamless bridge + cancellable close delay) */}
            <div
              ref={resourcesContainerRef}
              className="relative"
              onMouseEnter={() => openMenu("resources", true)}
              onMouseLeave={scheduleClose}
              onFocusCapture={() => cancelPendingClose()}
              onBlurCapture={(e) => {
                const nextFocus = e.relatedTarget as Node | null;
                if (
                  resourcesOpen &&
                  nextFocus &&
                  !resourcesContainerRef.current?.contains(nextFocus)
                ) {
                  closeAllMenus();
                }
              }}
            >
              <button
                ref={resourcesTriggerRef}
                type="button"
                aria-expanded={resourcesOpen}
                aria-controls="desktop-resources-menu"
                aria-haspopup="true"
                onClick={() => {
                  if (resourcesOpen && openedByHoverRef.current === "resources") {
                    openedByHoverRef.current = null;
                    return;
                  }
                  if (resourcesOpen) {
                    closeAllMenus();
                  } else {
                    openMenu("resources", false);
                  }
                }}
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  resourcesOpen || RESOURCE_LINKS.some((r) => isActive(r.href))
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
                <div
                  id="desktop-resources-menu"
                  onMouseEnter={() => openMenu("resources", true)}
                  onMouseLeave={scheduleClose}
                  className="absolute left-0 top-full pt-2 -mt-1 w-80 z-50"
                >
                  <div className="bg-white border border-[#D7E0E4] rounded-xl shadow-xl p-2 max-h-[calc(100vh-120px)] overflow-y-auto">
                    {RESOURCE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setTimeout(closeAllMenus, 60)}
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
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="xl:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-[#D7E0E4] text-[#18222C] hover:bg-[#F4F7F8] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Services Mega Menu — Anchored seamlessly to header bottom with diagonal hover bridge */}
      {servicesOpen && (
        <div
          id="desktop-services-megamenu"
          onMouseEnter={() => openMenu("services", true)}
          onMouseLeave={scheduleClose}
          onFocusCapture={() => cancelPendingClose()}
          onBlurCapture={(e) => {
            const nextFocus = e.relatedTarget as Node | null;
            const megaPanel = document.getElementById("desktop-services-megamenu");
            if (
              nextFocus &&
              !megaPanel?.contains(nextFocus) &&
              !servicesContainerRef.current?.contains(nextFocus)
            ) {
              scheduleClose();
            }
          }}
          className="hidden xl:block absolute left-0 right-0 top-full z-50"
        >
          {/* Invisible continuous diagonal hover bridge covering gap below navbar */}
          <div className="h-3 w-full bg-transparent" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-1">
            <div className="bg-white border border-[#D7E0E4] rounded-xl shadow-2xl overflow-hidden grid grid-cols-12 max-h-[calc(100vh-116px)] overflow-y-auto">
              {/* Col 1: Core Validation & Testing Services */}
              <div className="col-span-5 p-6 bg-white border-r border-[#D7E0E4]">
                <div className="flex items-center justify-between border-b border-[#D7E0E4] pb-2.5 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F66]">
                    Validation & Utility Testing
                  </span>
                  <Link
                    href="/services"
                    onClick={() => setTimeout(closeAllMenus, 60)}
                    className="text-xs font-semibold text-[#075985] hover:underline"
                  >
                    All Services
                  </Link>
                </div>
                <div className="space-y-1.5">
                  {validationTestingServices.map((svc) => (
                    <Link
                      key={svc.id}
                      href={svc.href}
                      onClick={() => setTimeout(closeAllMenus, 60)}
                      className={`block rounded-md px-3 py-2 transition-colors ${
                        pathname === svc.href
                          ? "bg-[#EAF6F3] text-[#066652]"
                          : "hover:bg-[#F4F7F8] text-[#18222C]"
                      }`}
                    >
                      <div className="text-xs font-semibold">{svc.title}</div>
                      <div className="text-[11px] text-[#475569] line-clamp-1">
                        {svc.tagline}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Col 2: CQV, GMP Support & Turnkey Pharma Projects */}
              <div className="col-span-4 p-6 bg-[#F4F7F8]/60 border-r border-[#D7E0E4] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#D7E0E4] pb-2.5 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#075985]">
                      CQV, GMP Support & Turnkey
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setTimeout(closeAllMenus, 60)}
                      className="text-xs font-semibold text-[#087F66] hover:underline inline-flex items-center gap-1"
                    >
                      Directory <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                  <div className="space-y-2.5">
                    {cqvTurnkeyServices.map((svc) => (
                      <Link
                        key={svc.id}
                        href={svc.href}
                        onClick={() => setTimeout(closeAllMenus, 60)}
                        className={`block rounded-lg border p-3.5 transition-colors ${
                          pathname === svc.href
                            ? "bg-[#EAF6F3] border-[#087F66] text-[#066652]"
                            : "bg-white border-[#D7E0E4] hover:border-[#075985] text-[#18222C]"
                        }`}
                      >
                        <div className="text-xs font-bold">{svc.title}</div>
                        <p className="mt-1 text-[11px] text-[#475569] line-clamp-2 leading-relaxed">
                          {svc.tagline}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D7E0E4] text-[11px] text-[#475569]">
                  Includes integrated cleanroom, utility, process & lab equipment CQV and regulatory consulting coverage.
                </div>
              </div>

              {/* Col 3: Direct Scoping */}
              <div className="col-span-3 bg-[#10263A] text-white p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2DD4BF] mb-2">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Pharmaceutical Validation Focus</span>
                    </div>
                    <p className="text-xs text-white/85 leading-relaxed">
                      Share your cleanroom classification, thermal equipment list, gas drops, or GxP CSV/CSA/PLC scope for a tailored proposal.
                    </p>
                  </div>

                  <div className="rounded-lg bg-white/5 border border-white/10 p-3.5 space-y-1.5 text-[11px] text-white/80">
                    <div className="font-semibold text-[#2DD4BF]">Compliance Frameworks</div>
                    <p>EU GMP Annex 1/11/15, FDA 21 CFR Part 11 & CSA, WHO-GMP & TRS 961, ISO 14644, ISO 8573, EN 285 / HTM 01-01, GAMP® 5.</p>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <Link
                    href="/request-quote"
                    onClick={() => setTimeout(closeAllMenus, 60)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-[#087F66] hover:bg-[#066652] px-3 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Request Technical Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden bg-white border-b border-[#D7E0E4] max-h-[calc(100vh-110px)] overflow-y-auto shadow-xl pb-20"
        >
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-2">
            <Link
              href="/"
              onClick={() => setTimeout(closeAllMenus, 60)}
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setTimeout(closeAllMenus, 60)}
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              About Us
            </Link>

            {/* Group 1: Core Validation & Testing (7) */}
            <div className="border border-[#D7E0E4] rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileValidationOpen((p) => !p)}
                aria-expanded={mobileValidationOpen}
                className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#10263A] bg-[#EAF6F3] cursor-pointer"
              >
                <span>Validation &amp; Testing Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileValidationOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileValidationOpen && (
                <div className="p-2 space-y-1 bg-white">
                  <Link
                    href="/services"
                    onClick={() => setTimeout(closeAllMenus, 60)}
                    className="flex items-center min-h-[40px] px-3 py-1.5 rounded-md text-xs font-bold text-[#075985] bg-[#EEF6FB]"
                  >
                    Services Overview
                  </Link>
                  {validationTestingServices.map((svc) => (
                    <Link
                      key={svc.id}
                      href={svc.href}
                      onClick={() => setTimeout(closeAllMenus, 60)}
                      className="flex items-center min-h-[40px] px-3 py-1.5 rounded-md text-sm text-[#18222C] hover:bg-[#F4F7F8]"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Group 2: CQV, GMP Support & Turnkey (3) */}
            <div className="border border-[#D7E0E4] rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileCqvTurnkeyOpen((p) => !p)}
                aria-expanded={mobileCqvTurnkeyOpen}
                className="w-full min-h-[44px] flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#18222C] bg-[#F4F7F8] cursor-pointer"
              >
                <span>CQV, GMP Support &amp; Turnkey</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileCqvTurnkeyOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileCqvTurnkeyOpen && (
                <div className="p-2 space-y-1 bg-white">
                  {cqvTurnkeyServices.map((svc) => (
                    <Link
                      key={svc.id}
                      href={svc.href}
                      onClick={() => setTimeout(closeAllMenus, 60)}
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
              onClick={() => setTimeout(closeAllMenus, 60)}
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              Industries We Serve
            </Link>
            <Link
              href="/projects"
              onClick={() => setTimeout(closeAllMenus, 60)}
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              Project Capabilities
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
                      onClick={() => setTimeout(closeAllMenus, 60)}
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
              onClick={() => setTimeout(closeAllMenus, 60)}
              className="flex items-center min-h-[44px] px-3 py-2 rounded-md text-sm font-semibold text-[#18222C] hover:bg-[#F4F7F8]"
            >
              Contact Us
            </Link>

            <div className="pt-3 border-t border-[#D7E0E4] grid grid-cols-2 gap-2.5">
              <Link
                href="/request-quote"
                onClick={() => setTimeout(closeAllMenus, 60)}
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
