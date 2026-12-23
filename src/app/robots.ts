import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/preview/"],
      },
    ],
    sitemap: `${COMPANY_INFO.website}/sitemap.xml`,
  };
}
