import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: COMPANY_INFO.website,
      },
      ...items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: item.label,
        ...(item.href ? { item: `${COMPANY_INFO.website}${item.href}` } : {}),
      })),
    ],
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol
          className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
            light ? "text-white/80" : "text-[#46545D]"
          }`}
        >
          <li>
            <Link
              href="/"
              className={`hover:underline ${light ? "hover:text-white" : "hover:text-[#075985]"}`}
            >
              Home
            </Link>
          </li>
          {items.map((item, i) => (
            <React.Fragment key={item.label}>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              </li>
              <li>
                {item.href && i < items.length - 1 ? (
                  <Link
                    href={item.href}
                    className={`hover:underline ${light ? "hover:text-white" : "hover:text-[#075985]"}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={light ? "text-white font-semibold" : "text-[#20282D] font-semibold"}>
                    {item.label}
                  </span>
                )}
              </li>
            </React.Fragment>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
