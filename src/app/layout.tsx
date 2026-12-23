import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { COMPANY_INFO } from "@/data/company";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileContactBar } from "@/components/MobileContactBar";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const isPreviewDeployment =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_DISABLE_INDEXING === "true";

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_ENV === "production"
    ? COMPANY_INFO.website
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : COMPANY_INFO.website)
).replace(/\/$/, "");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10263A",
};

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl),
  title: {
    default: "Techval™ Services | Pharmaceutical Validation, CQV, GMP Support & Turnkey",
    template: "%s | Techval™ Services",
  },
  description:
    "Techval™ Services delivers Airflow Visualization (AFVS), Computer System Validation (CSV/CSA/PLC), Pure Steam Quality Testing (PSQT), Thermal Validation, Temperature Mapping, Compressed Air & Gases Testing, HVAC Qualification, CQV, GMP Support Services, and Turnkey Pharmaceutical Projects.",
  keywords: [
    "Airflow Visualization Studies AFVS India",
    "Computer System Validation CSV CSA PLC India",
    "Pure Steam Quality Testing PSQT EN 285",
    "Thermal Validation Autoclaves Chambers",
    "Temperature Mapping Warehouses Cold Rooms",
    "Compressed Air and Nitrogen Gas Validation",
    "HVAC Validation and Qualification ISO 14644",
    "Commissioning Qualification and Validation CQV",
    "GMP Support Services Audits Training",
    "Turnkey Pharmaceutical Projects India",
  ],
  robots: isPreviewDeployment
    ? { index: false, follow: false }
    : { index: true, follow: true },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: resolvedSiteUrl,
    siteName: COMPANY_INFO.brandName,
    title: "Techval™ Services — Complete Solutions for Pharmaceutical Excellence",
    description:
      "Pharmaceutical Validation, CSV/CSA/PLC, PSQT, Thermal & Mapping, Compressed Air & Gases, HVAC Qualification, CQV, GMP Support, and Turnkey Projects.",
    images: [
      {
        url: "/assets/images/v5/og-techval-v5.jpg",
        width: 1200,
        height: 630,
        alt: "Illustrative visual: Techval Services Indian pharmaceutical validation engineer in a sterile GMP cleanroom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Techval™ Services — Complete Solutions for Pharmaceutical Excellence",
    description:
      "AFVS, CSV/CSA/PLC, PSQT, Thermal Validation, Temperature Mapping, Compressed Air & Gases, HVAC, CQV, GMP Support & Turnkey Projects.",
    images: ["/assets/images/v5/og-techval-v5.jpg"],
  },
  icons: {
    icon: [
      { url: "/assets/branding/techval-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/assets/branding/techval-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/assets/branding/techval-icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.brandName,
    url: resolvedSiteUrl,
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1st Floor, 73 MIG, Avas Vikas",
      addressLocality: "Rudrapur",
      addressRegion: "Uttarakhand",
      postalCode: "263153",
      addressCountry: "IN",
    },
    sameAs: [COMPANY_INFO.linkedinUrl],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#18222C] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#10263A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileContactBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
