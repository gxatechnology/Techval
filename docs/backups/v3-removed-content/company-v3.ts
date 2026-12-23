export const APPROVAL_FLAGS = {
  /**
   * Client-confirmed brochure claims vs pending third-party / scope authorizations.
   * Set to true ONLY upon written client confirmation & supporting evidence.
   */
  partnerLogosApproved: false,
  certificatesVerified: false,
  caseStudiesApproved: false,
  activeVacanciesPublished: false,
  // V3 Reference & Scope Approval Gates
  pureSteamQualityTestingApproved: false,
  nitrogenSpecificValidationApproved: false,
  csaApproved: false,
  testingLabScopeApproved: false,
  cmMaintenanceScopeConfirmed: false,
  teamGalleryPhotosApproved: false,
} as const;

export const COMPANY_INFO = {
  brandName: "Techval™ Services",
  legalDisplayName: "Techval Services",
  shortName: "Techval",
  established: "2023",
  tagline: "Where Technology Meets Trust.",
  positioning: "Complete Solutions for Pharmaceutical Excellence",
  subHeadline: "Validation. Qualification. Engineering. Compliance.",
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
    value: "10–15 Years",
    brochureClaim: "10+ Years (10–15 years across engineering & validation team)",
    verificationStatus: "verified-fact",
    note: "Combined domain experience across pharmaceutical engineering, validation, and compliance.",
  },
  {
    label: "Quality Management",
    value: "ISO 9001:2015",
    brochureClaim: "ISO 9001:2015 (Brochure-Listed)",
    verificationStatus: "pending-documentation",
    note: "Listed in the corporate brochure; certificate copy and registration number pending client verification prior to displaying formal certification seal artwork.",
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
  subSegments: string[];
  regulatoryFocus: string[];
  keyServices: { label: string; href: string }[];
}

export const INDUSTRIES: IndustrySector[] = [
  {
    slug: "pharmaceutical",
    name: "Pharmaceuticals",
    shortTitle: "Pharmaceutical",
    image: "/assets/images/v3/pharma-industry.svg",
    alt: "Illustrative visual: Indian pharmaceutical sterile manufacturing line with stainless process vessels and cleanroom partitions",
    summary:
      "End-to-end facility engineering, cleanroom HVAC validation, utility & process qualification, thermal mapping, and GAMP 5 computer system validation across sterile, non-sterile, and API manufacturing environments.",
    subSegments: ["Sterile Formulations", "Oral Solid Dosage (OSD)", "API Manufacturing", "Quality Control Labs"],
    regulatoryFocus: ["FDA 21 CFR Part 11", "EU-GMP", "WHO-GMP", "MHRA"],
    keyServices: [
      { label: "Validation & Qualification", href: "/services/validation-qualification" },
      { label: "Computer System Validation (CSV)", href: "/services/computer-system-validation" },
      { label: "HVAC & Cleanroom Validation", href: "/services/hvac-cleanroom-validation" },
      { label: "Turnkey Pharmaceutical Projects", href: "/services/turnkey-pharmaceutical-projects" },
    ],
  },
  {
    slug: "biotechnology",
    name: "Biotechnology",
    shortTitle: "Biotechnology",
    image: "/assets/images/v3/biotech-industry.svg",
    alt: "Illustrative visual: Modern Indian biotechnology bioprocess laboratory with stainless bioreactor skids and monitoring panels",
    summary:
      "Containment biosafety equipment supply, sterile utility qualification, airflow visualization studies, and automated SCADA/EMS computer system validation supporting bioprocess operations.",
    subSegments: ["Upstream & Downstream Bioprocess", "Biosafety Labs", "Clean Utilities (PW/WFI)", "Cold Chain Storage"],
    regulatoryFocus: ["GAMP 5", "EU Annex 11", "ALCOA+ Data Integrity", "WHO-GMP"],
    keyServices: [
      { label: "Airflow Visualization (Smoke Studies)", href: "/services/airflow-visualization" },
      { label: "Utility Qualification", href: "/services/utility-qualification" },
      { label: "Pharmaceutical Equipment Supply", href: "/services/pharmaceutical-equipment" },
      { label: "Temperature Mapping", href: "/services/temperature-mapping" },
    ],
  },
  {
    slug: "medical-devices",
    name: "Medical Devices",
    shortTitle: "Medical Devices",
    image: "/assets/images/v3/medical-device-industry.svg",
    alt: "Illustrative visual: Controlled ISO-classified medical device assembly and inspection cleanroom in India",
    summary:
      "ISO-classified cleanroom HVAC qualification, compressed air & gas validation, sterilization validation, calibration support, and quality system documentation tailored for medical device manufacturing.",
    subSegments: ["ISO Classified Assembly", "Sterile Packaging & Autoclaves", "QC Inspection Rooms", "Controlled Warehousing"],
    regulatoryFocus: ["ISO 14644", "ISO Standards", "QMS Documentation", "Data Integrity"],
    keyServices: [
      { label: "HVAC & Cleanroom Validation", href: "/services/hvac-cleanroom-validation" },
      { label: "Sterilization Validation", href: "/services/sterilization-validation" },
      { label: "Calibration Services", href: "/services/calibration" },
      { label: "Regulatory & Compliance Consulting", href: "/services/regulatory-compliance" },
    ],
  },
  {
    slug: "hospitals-healthcare",
    name: "Hospitals & Healthcare",
    shortTitle: "Hospitals & Healthcare",
    image: "/assets/images/v3/healthcare-industry.svg",
    alt: "Illustrative visual: Hospital sterile compounding pharmacy cleanroom corridor with pass-through boxes and HEPA ceiling",
    summary:
      "Controlled sterile compounding areas, laminar airflow & biosafety cabinets, HVAC balancing, cold-storage temperature mapping, and compliant workspace interiors for healthcare institutions.",
    subSegments: ["Sterile Compounding", "Hospital CSSD & Autoclaves", "Cold Storage & Vaccine Refrigerators", "Cleanroom Interiors"],
    regulatoryFocus: ["HVAC Classification", "Temperature Mapping", "Sterilization Validation", "QMS Support"],
    keyServices: [
      { label: "Temperature Mapping", href: "/services/temperature-mapping" },
      { label: "Cleanroom Equipment Supply", href: "/services/pharmaceutical-equipment" },
      { label: "Sterilization Validation", href: "/services/sterilization-validation" },
      { label: "Interior & Workspace Solutions", href: "/services/interior-workspace" },
    ],
  },
];

export const CORE_STRENGTHS = [
  {
    title: "Regulatory Expertise",
    description:
      "Solutions aligned with FDA, WHO-GMP, EU-GMP, MHRA, GAMP 5, and applicable ALCOA+ data-integrity principles.",
  },
  {
    title: "Quality-Driven Approach",
    description:
      "Focused on compliance, operational reliability, clear scope definition, and documented evidence at every stage.",
  },
  {
    title: "Turnkey Execution",
    description:
      "Single-point technical partner from initial facility concept and GMP engineering through qualification handover.",
  },
  {
    title: "Inspection-Ready Documentation",
    description:
      "Comprehensive, traceable validation protocols, raw observation records, and summary reports aligned with global standards.",
  },
  {
    title: "Industry Experience",
    description:
      "Experienced engineers and validation specialists bringing 10–15 years of practical regulated manufacturing knowledge.",
  },
  {
    title: "Customer Commitment",
    description:
      "Customized technical execution delivered with dependable schedules and responsive engineering coordination.",
  },
] as const;

export const REGULATORY_FRAMEWORKS = [
  { code: "FDA 21 CFR Part 11", scope: "Electronic records, electronic signatures, audit trails, and role-based access controls" },
  { code: "EU Annex 11 & 15", scope: "Computerized system lifecycle governance, qualification, and risk-based validation" },
  { code: "GAMP 5", scope: "Risk-based lifecycle approach to compliant GxP computerized systems" },
  { code: "WHO-GMP & TRS", scope: "Good Manufacturing Practices for pharmaceutical facilities, utilities, and thermal mapping" },
  { code: "EU-GMP Annex 1", scope: "Sterile manufacturing cleanroom qualification, airflow visualization, and contamination control" },
  { code: "US FDA & MHRA", scope: "Inspection readiness, ALCOA+ data integrity, and documented qualification evidence" },
  { code: "ISO 14644 / ISO 8573", scope: "Cleanroom classification, compressed air & gas purity parameters, and calibration discipline" },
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
