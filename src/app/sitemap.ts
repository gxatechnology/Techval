import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/company";
import { APPROVED_SERVICES } from "@/data/services";
import { INSIGHTS_ARTICLES } from "@/data/corporate";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY_INFO.website;
  const lastModified = new Date("2026-12-24");

  const staticRoutes = [
    "",
    "/about",
    "/why-techval",
    "/industries",
    "/services",
    "/projects",
    "/clients-partners",
    "/quality-compliance",
    "/certifications",
    "/company-brochure",
    "/careers",
    "/insights",
    "/contact",
    "/request-quote",
    "/privacy-terms",
  ];

  const approvedServiceRoutes = APPROVED_SERVICES.map((s) => s.href);
  const articleRoutes = INSIGHTS_ARTICLES.map((a) => `/insights/${a.slug}`);

  const allRoutes = Array.from(
    new Set([...staticRoutes, ...approvedServiceRoutes, ...articleRoutes])
  );

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.9 : 0.75,
  }));
}
