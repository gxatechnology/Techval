"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import { APPROVED_SERVICES, type ServiceGroup } from "@/data/services";

type GroupTab = "all" | ServiceGroup;

export function ServicesDirectoryClient() {
  const [group, setGroup] = useState<GroupTab>("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const filteredServices = useMemo(() => {
    return APPROVED_SERVICES.filter((svc) => {
      if (group !== "all" && svc.group !== group) return false;
      if (!q) return true;
      return (
        svc.title.toLowerCase().includes(q) ||
        svc.tagline.toLowerCase().includes(q) ||
        svc.summary.toLowerCase().includes(q) ||
        svc.subServices.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [group, q]);

  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Search & Group Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#D7E0E4]">
          <div
            role="tablist"
            aria-label="Filter approved service focus"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { id: "all", label: "All Approved Services (10)" },
                { id: "validation-testing", label: "Validation & Testing (7)" },
                { id: "cqv-gmp-turnkey", label: "CQV, GMP Support & Turnkey (3)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={group === tab.id}
                onClick={() => setGroup(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  group === tab.id
                    ? "bg-[#10263A] text-white"
                    : "bg-[#F4F7F8] text-[#475569] hover:text-[#18222C] border border-[#D7E0E4]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search approved pharmaceutical services"
              placeholder="Search AFVS, CSV, PSQT, N₂, HVAC..."
              className="w-full min-h-[42px] rounded-md border border-[#B9C8CF] pl-9 pr-3 py-2 text-sm text-[#18222C] focus:border-[#075985]"
            />
          </div>
        </div>

        {/* Strict 10-Service Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((svc) => (
              <Link
                key={svc.id}
                href={svc.href}
                className="group rounded-xl border border-[#D7E0E4] bg-white overflow-hidden hover:border-[#087F66] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] bg-[#10263A] overflow-hidden">
                    <Image
                      src={svc.heroImage}
                      alt={svc.heroAlt}
                      fill
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 font-mono text-[11px] font-bold bg-[#10263A]/90 text-[#2DD4BF] px-2.5 py-1 rounded">
                      {svc.number} • {svc.groupLabel}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#075985]">
                      {svc.tagline}
                    </p>
                    <h2 className="mt-1 font-heading text-lg font-bold text-[#18222C] group-hover:text-[#075985]">
                      {svc.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {svc.summary}
                    </p>
                    <ul className="mt-4 pt-4 border-t border-[#D7E0E4] space-y-1.5">
                      {svc.subServices.slice(0, 3).map((sub) => (
                        <li
                          key={sub}
                          className="flex items-start gap-2 text-xs text-[#475569]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#087F66] shrink-0 mt-0.5" />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-6 pb-5 flex items-center justify-between text-xs font-semibold text-[#087F66]">
                  <span>Explore Service Details</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-[#D7E0E4] bg-[#F4F7F8] p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-[#18222C]">
              No matching service found for &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setGroup("all");
                setQuery("");
              }}
              className="text-xs font-semibold text-[#075985] underline cursor-pointer"
            >
              Reset service filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
