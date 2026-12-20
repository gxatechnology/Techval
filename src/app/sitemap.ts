import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/company";
import { PRIMARY_SERVICES } from "@/data/services";
import { INSIGHTS_ARTICLES } from "@/data/corporate";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY_INFO.website;
  const lastModified = new Date("2026-12-20");

  const staticRoutes = [
    "",
    "/about",
    "/why-techval",
    "/industries",
    "/services",
    "/services/computer-system-validation",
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

  const serviceRoutes = PRIMARY_SERVICES.map((s) => s.href);
  const articleRoutes = INSIGHTS_ARTICLES.map((a) => `/insights/${a.slug}`);

  const allRoutes = Array.from(
    new Set([...staticRoutes, ...serviceRoutes, ...articleRoutes])
  );

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.9 : 0.75,
  }));
}
