import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  const isVercelPreview =
    process.env.VERCEL_ENV === "preview" ||
    process.env.NEXT_PUBLIC_DISABLE_INDEXING === "true";

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || COMPANY_INFO.website).replace(
    /\/$/,
    ""
  );

  if (isVercelPreview) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
