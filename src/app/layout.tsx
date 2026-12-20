import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { COMPANY_INFO } from "@/data/company";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123B4A",
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.website),
  title: {
    default: "Techval™ Services | Pharmaceutical Engineering, Validation & Compliance",
    template: "%s | Techval™ Services",
  },
  description:
    "Techval™ Services provides turnkey pharmaceutical projects, GMP equipment supply, Computer System Validation (CSV), HVAC & cleanroom validation, regulatory consulting, and digital solutions.",
  keywords: [
    "Computer System Validation Services India",
    "Pharmaceutical Validation Services",
    "HVAC and Cleanroom Validation",
    "Pharmaceutical Equipment Supply",
    "GMP Compliance Consulting",
    "Turnkey Pharmaceutical Projects",
    "Pharma Engineering Services",
    "Temperature Mapping Services",
    "Techval Services Rudrapur",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY_INFO.website,
    siteName: COMPANY_INFO.brandName,
    title: "Techval™ Services — Complete Solutions for Pharmaceutical Excellence",
    description:
      "Engineering, Validation, Compliance, and Technology solutions for Pharmaceutical, Biotechnology, Medical Device, and Healthcare organizations.",
    images: [
      {
        url: "/assets/branding/og-techval.jpg",
        width: 1200,
        height: 630,
        alt: "Techval Services Engineering, Validation and Compliance Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Techval™ Services — Complete Solutions for Pharmaceutical Excellence",
    description:
      "Pharmaceutical engineering, GAMP 5 CSV, equipment qualification, cleanroom validation, and regulatory compliance.",
    images: ["/assets/branding/og-techval.jpg"],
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
    url: COMPANY_INFO.website,
    logo: `${COMPANY_INFO.website}/assets/branding/techval-icon-512.png`,
    foundingDate: COMPANY_INFO.established,
    email: COMPANY_INFO.email,
    telephone: COMPANY_INFO.phone,
    slogan: COMPANY_INFO.tagline,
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
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#20282D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#123B4A] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
