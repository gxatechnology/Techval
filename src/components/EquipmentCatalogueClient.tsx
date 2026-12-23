"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EQUIPMENT_CATALOGUE, type TechnicalEquipmentItem } from "@/data/services";

type FilterType = "All" | "Cleanroom Equipment" | "Process Equipment";

export function EquipmentCatalogueClient() {
  const [filter, setFilter] = useState<FilterType>("All");

  const filtered =
    filter === "All"
      ? EQUIPMENT_CATALOGUE
      : EQUIPMENT_CATALOGUE.filter((item) => item.category === filter);

  const cleanroomCount = EQUIPMENT_CATALOGUE.filter(
    (e) => e.category === "Cleanroom Equipment"
  ).length;
  const processCount = EQUIPMENT_CATALOGUE.filter(
    (e) => e.category === "Process Equipment"
  ).length;

  return (
    <section className="py-16 lg:py-20 bg-[#F4F8F7] border-t border-[#DBE4E2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#075985] mb-2">
              Integrated CQV & Turnkey Coverage
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#20282D]">
              Cleanroom & Process Equipment Qualification & Integration
            </h2>
            <p className="mt-2 text-sm text-[#46545D] max-w-2xl">
              Technical cleanroom containment and sanitary process systems qualified, validated, and integrated within Techval™ Services CQV, HVAC Validation, and Turnkey Pharmaceutical Projects.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter equipment category"
            className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-lg border border-[#DBE4E2]"
          >
            {(
              [
                { label: `All (${EQUIPMENT_CATALOGUE.length})`, value: "All" },
                { label: `Cleanroom Equipment (${cleanroomCount})`, value: "Cleanroom Equipment" },
                { label: `Process Equipment (${processCount})`, value: "Process Equipment" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={filter === tab.value}
                onClick={() => setFilter(tab.value)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  filter === tab.value
                    ? "bg-[#123B4A] text-white"
                    : "text-[#46545D] hover:text-[#20282D] hover:bg-[#F4F8F7]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item: TechnicalEquipmentItem) => (
            <article
              key={item.id}
              className="bg-white border border-[#DBE4E2] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#0A9B65] transition-colors shadow-2xs"
            >
              <div>
                <div className="relative aspect-[16/9] bg-[#10263A] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded bg-[#087F66] text-white">
                    {item.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-heading text-lg font-bold text-[#20282D]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#46545D] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#DBE4E2]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#075985] mb-2">
                      Relevant CQV & Project Applications
                    </p>
                    <ul className="space-y-1">
                      {item.applications.map((app) => (
                        <li
                          key={app}
                          className="flex items-start gap-2 text-xs text-[#46545D]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#0A9B65] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  href={`/request-quote?service=${encodeURIComponent(
                    item.category === "Cleanroom Equipment"
                      ? "Commissioning, Qualification & Validation (CQV)"
                      : "Turnkey Pharmaceutical Projects"
                  )}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                >
                  <span>Discuss CQV / Project Scope</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
