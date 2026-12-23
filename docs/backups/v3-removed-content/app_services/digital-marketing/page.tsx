import type { Metadata } from "next";
import { PRIMARY_SERVICES } from "@/data/services";
import { ServicePageShell } from "@/components/ServicePageShell";

const service = PRIMARY_SERVICES.find((s) => s.id === "digital-marketing")!;

export const metadata: Metadata = {
  title: "Digital Marketing and Branding Solutions — Pharma & Healthcare Growth",
  description:
    "Strategic digital marketing and corporate branding for pharmaceutical and healthcare companies: Website Design & Development, SEO, Social Media Management, Google Ads & Online Campaigns, and Corporate Branding.",
  alternates: { canonical: service.href },
};

export default function DigitalMarketingPage() {
  return (
    <ServicePageShell
      service={service}
      overviewParagraphs={[
        "Pharmaceutical manufacturers, B2B equipment suppliers, healthcare providers, and diagnostic enterprises require credible, technically accurate digital visibility that communicates trust to procurement teams, regulators, and partners.",
        "Techval™ Services delivers Website Design & Development, Search Engine Optimization (SEO), Social Media Management, Google Ads campaigns, and Corporate Branding aligned with the tone and compliance sensibilities of life-sciences businesses.",
      ]}
      capabilities={[
        "Custom corporate websites designed for B2B technical positioning, fast mobile performance, and clear enquiry conversion.",
        "Technical and on-page SEO structured around verified capabilities, product portfolios, and industry search intent.",
        "Cohesive corporate branding, digital brochures, LinkedIn/social presence, and targeted Google Ads campaign execution.",
        "Industry-aware messaging tailored specifically for pharmaceutical, biotech, medical device, and healthcare organizations.",
      ]}
      faqs={[
        {
          question: "Why choose an engineering-rooted partner for pharma and healthcare digital branding?",
          answer:
            "Generic marketing agencies often misstate GMP terminology, equipment classes, or regulatory frameworks. Our technical familiarity ensures your website, brochures, and campaigns speak credibly to pharmaceutical and healthcare buyers.",
        },
        {
          question: "Do you build custom corporate websites as well as manage SEO and campaigns?",
          answer:
            "Yes. Our digital division covers corporate branding, full website design & development, technical SEO, social media management, and paid search campaigns.",
        },
      ]}
    />
  );
}
