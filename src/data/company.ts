export const APPROVAL_FLAGS = {
  /**
   * Set to true only after client confirms brand authorization to display
   * third-party partner/client logo artwork on the public website.
   * Extracted logo files are staged in /public/assets/partners/
   */
  partnerLogosApproved: false,
  /**
   * Set to true only after supporting ISO 9001:2015 and Udyam certificates
   * and registration numbers are supplied and approved for public display.
   */
  certificatesVerified: false,
  /**
   * Set to true only when client-approved project case studies are populated.
   */
  caseStudiesApproved: false,
  /**
   * Set to true only when verified active job openings are confirmed by HR.
   */
  activeVacanciesPublished: false,
} as const;

export const COMPANY_INFO = {
  brandName: "Techval™ Services",
  legalDisplayName: "Techval Services",
  shortName: "Techval",
  established: "2023",
  tagline: "Where Technology Meets Trust.",
  positioning: "Complete Solutions for Pharmaceutical Excellence",
  subHeadline: "Engineering. Validation. Compliance. Technology.",
  summary:
    "Techval™ Services was established in 2023 to provide pharmaceutical engineering, validation and compliance support to organizations operating in regulated industries. Our team brings 10–15 years of industry experience, combining practical technical knowledge with structured documentation and customer-focused project execution.",
  extendedSummary:
    "We support clients across computerized systems, equipment qualification, cleanroom and HVAC systems, thermal validation, calibration, automation and related engineering requirements. Our approach is based on clear scope definition, documented evidence, risk-based execution and alignment with applicable regulations and each client's quality system.",
  website: "https://www.techval.in",
  websiteDisplay: "www.techval.in",
  phone: "+91 9759301333",
  phoneHref: "tel:+919759301333",
  whatsappNumber: "919759301333",
  whatsappUrl: "https://wa.me/919759301333",
  email: "infotechval3@gmail.com",
  emailHref: "mailto:infotechval3@gmail.com",
  address: "1st Floor, 73 MIG, Avas Vikas, Rudrapur (UK) - 263153, India.",
  shortLocation: "Rudrapur (UK) - 263153, India",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1st+Floor+73+MIG+Avas+Vikas+Rudrapur+Uttarakhand+263153+India",
  linkedinUrl: "https://www.linkedin.com/company/techval-services/",
  brochurePath: "/assets/brochures/Techval-Services-Corporate-Brochure.pdf",
  brochureFilename: "Techval-Services-Corporate-Brochure.pdf",
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export interface CredentialItem {
  label: string;
  value: string;
  brochureClaim: string;
  verificationStatus: "verified-fact" | "pending-documentation";
  note: string;
}

export const CREDENTIALS: CredentialItem[] = [
  {
    label: "Established",
    value: "2023",
    brochureClaim: "Established 2023",
    verificationStatus: "verified-fact",
    note: "Year of establishment stated in the official Techval™ Services corporate brochure.",
  },
  {
    label: "Team Experience",
    value: "10+ Years",
    brochureClaim: "10–15 years of industry experience across team members",
    verificationStatus: "verified-fact",
    note: "Combined domain experience of engineering, validation, and compliance specialists.",
  },
  {
    label: "Quality Management",
    value: "ISO 9001:2015",
    brochureClaim: "ISO 9001:2015 (Brochure-Listed)",
    verificationStatus: "pending-documentation",
    note: "Listed in the corporate brochure; certificate copy and registration number pending client submission prior to displaying formal seal artwork.",
  },
  {
    label: "Business Registration",
    value: "Udyam Registered",
    brochureClaim: "Udyam Registered (Brochure-Listed)",
    verificationStatus: "pending-documentation",
    note: "Listed in the corporate brochure; Udyam registration certificate and number pending client verification.",
  },
];

export interface IndustrySector {
  slug: string;
  name: string;
  shortTitle: string;
  image: string;
  alt: string;
  summary: string;
  regulatoryFocus: string[];
  keyServices: string[];
}

export const INDUSTRIES: IndustrySector[] = [
  {
    slug: "pharmaceutical",
    name: "Pharmaceuticals",
    shortTitle: "Pharmaceutical",
    image: "/assets/industries/pharmaceutical.webp",
    alt: "Modern GMP pharmaceutical sterile manufacturing cleanroom with stainless steel bioreactors and isolator line",
    summary:
      "End-to-end engineering, cleanroom infrastructure, equipment qualification, process validation, and GAMP 5 computer system validation for API, oral solid dosage, and sterile formulation facilities.",
    regulatoryFocus: ["FDA 21 CFR Part 11", "EU-GMP", "WHO-GMP", "MHRA"],
    keyServices: [
      "Turnkey Pharmaceutical Projects",
      "Validation & Qualification Services",
      "Computer System Validation (CSV)",
      "Regulatory & Compliance Consulting",
    ],
  },
  {
    slug: "biotechnology",
    name: "Biotechnology",
    shortTitle: "Biotechnology",
    image: "/assets/industries/biotechnology.webp",
    alt: "Biotechnology laboratory suite featuring stainless steel bioreactors and analytical process monitoring",
    summary:
      "Controlled environment engineering, biosafety equipment supply, sterile utility qualification, and automated SCADA/EMS validation supporting upstream and downstream bioprocessing operations.",
    regulatoryFocus: ["GAMP 5", "EU Annex 11", "ALCOA+ Data Integrity", "WHO-GMP"],
    keyServices: [
      "Pharmaceutical Equipment Supply",
      "Computer System Validation (CSV)",
      "Engineering & IT Solutions",
      "Pharmaceutical Software Solutions",
    ],
  },
  {
    slug: "medical-devices",
    name: "Medical Devices",
    shortTitle: "Medical Devices",
    image: "/assets/industries/medical-devices.webp",
    alt: "ISO-classified medical device assembly and precision optical quality inspection cleanroom",
    summary:
      "ISO-classified cleanroom layouts, HVAC validation, environmental monitoring, calibration support, and quality management documentation aligned with medical device manufacturing controls.",
    regulatoryFocus: ["ISO Standards", "QMS Documentation", "Data Integrity", "Risk Assessment"],
    keyServices: [
      "HVAC & Cleanroom Validation",
      "Equipment Qualification (IQ/OQ/PQ)",
      "Regulatory & Compliance Consulting",
      "Epoxy Flooring & Waterproofing",
    ],
  },
  {
    slug: "hospitals-healthcare",
    name: "Hospitals & Healthcare",
    shortTitle: "Hospitals & Healthcare",
    image: "/assets/industries/hospitals-healthcare.webp",
    alt: "Modern hospital sterile pharmacy cleanroom corridor with modular partitions and pass-through chambers",
    summary:
      "Controlled sterile compounding areas, laminar airflow & biosafety containment equipment, HVAC validation, temperature mapping, and compliant interior workspaces for healthcare institutions.",
    regulatoryFocus: ["HVAC Classification", "Temperature Mapping", "Sterilization Validation", "QMS Support"],
    keyServices: [
      "Cleanroom Equipment Supply",
      "Thermal Validation & Temperature Mapping",
      "Interior Design & Workspace Solutions",
      "Digital Marketing & Branding",
    ],
  },
];

export const CORE_STRENGTHS = [
  {
    title: "Regulatory Expertise",
    description: "Solutions aligned with FDA, WHO-GMP, EU-GMP & MHRA expectations and applicable data-integrity principles.",
  },
  {
    title: "Quality-Driven Approach",
    description: "Focused on compliance, operational reliability, and documented evidence at every project stage.",
  },
  {
    title: "Turnkey Execution",
    description: "Single-point technical partner from initial facility concept and engineering through qualification.",
  },
  {
    title: "Inspection-Ready Documentation",
    description: "Comprehensive, structured protocols and validation documentation aligned with global quality standards.",
  },
  {
    title: "Industry Experience",
    description: "Experienced engineers and validation specialists bringing 10–15 years of hands-on domain knowledge.",
  },
  {
    title: "Customer Commitment",
    description: "Customized technical solutions delivered with dependable schedules and responsive engineering support.",
  },
] as const;

export const REGULATORY_FRAMEWORKS = [
  { code: "FDA 21 CFR Part 11", scope: "Electronic records, electronic signatures, audit trails, and access controls" },
  { code: "EU Annex 11", scope: "Computerized system lifecycle governance and risk-based validation" },
  { code: "GAMP 5", scope: "Risk-based approach to compliant GxP computerized systems" },
  { code: "WHO-GMP", scope: "Good Manufacturing Practices for pharmaceutical facilities and utilities" },
  { code: "EU-GMP", scope: "European pharmaceutical manufacturing, sterile cleanroom, and quality standards" },
  { code: "US FDA & MHRA", scope: "Inspection readiness, ALCOA+ data integrity, and documented qualification" },
  { code: "ISO Standards", scope: "Cleanroom classification, quality management systems, and calibration discipline" },
] as const;

export const BROCHURE_PARTNERS = [
  { name: "Macleods", slug: "macleods", logoPath: "/assets/partners/macleods.png", sector: "Pharmaceuticals" },
  { name: "Parrish Pharmaceutical", slug: "parrish", logoPath: "/assets/partners/parrish.jpg", sector: "Pharmaceuticals" },
  { name: "Eurolife Healthcare", slug: "eurolife", logoPath: "/assets/partners/eurolife.jpg", sector: "Healthcare" },
  { name: "Aarge Healthcraft", slug: "aarge", logoPath: "/assets/partners/aarge.jpg", sector: "Healthcare" },
  { name: "Unoscott", slug: "unoscott", logoPath: "/assets/partners/unoscott.jpg", sector: "Pharmaceuticals" },
  { name: "Zeon", slug: "zeon", logoPath: "/assets/partners/zeon.jpg", sector: "Nutraceuticals & Pharma" },
  { name: "Puniska Injectables", slug: "puniska", logoPath: "/assets/partners/puniska.jpg", sector: "Sterile Injectables" },
  { name: "Immaculé", slug: "immacule", logoPath: "/assets/partners/immacule.jpg", sector: "Pharmaceuticals" },
  { name: "Norex", slug: "norex", logoPath: "/assets/partners/norex.jpg", sector: "Life Sciences" },
  { name: "SaludCare", slug: "saludcare", logoPath: "/assets/partners/saludcare.png", sector: "Healthcare" },
  { name: "Tirupati", slug: "tirupati", logoPath: "/assets/partners/tirupati.jpg", sector: "Pharmaceuticals" },
  { name: "Riken", slug: "riken", logoPath: "/assets/partners/riken.jpg", sector: "Life Sciences" },
] as const;
