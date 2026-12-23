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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10263A",
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.website),
  title: {
    default: "Techval™ Services | Pharmaceutical Validation, Engineering & GMP Compliance",
    template: "%s | Techval™ Services",
  },
  description:
    "Techval™ Services supports Indian and global pharmaceutical facilities with Computer System Validation (CSV), HVAC & cleanroom validation, AFVS smoke studies, thermal mapping, compressed air/gas validation, CQV, equipment supply, and regulatory consulting.",
  keywords: [
    "Pharmaceutical Validation Services India",
    "Computer System Validation Services India",
    "HVAC and Cleanroom Validation",
    "Airflow Visualization Smoke Study",
    "Temperature Mapping Services",
    "Compressed Air and Gas Validation",
    "CQV Equipment Qualification IQ OQ PQ",
    "Turnkey Pharmaceutical Projects",
    "GMP Compliance Consulting",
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
      "Pharmaceutical Validation, Qualification, Engineering, Equipment Supply, and GMP Compliance solutions.",
    images: [
      {
        url: "/assets/images/v3/og-techval-v3.jpg",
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
      "Validation, Qualification, Engineering & GMP Compliance for Pharmaceutical, Biotech, Medical Device & Healthcare facilities.",
    images: ["/assets/images/v3/og-techval-v3.jpg"],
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
      <body className="min-h-full flex flex-col bg-white text-[#18222C]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#10263A] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-semibold"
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
