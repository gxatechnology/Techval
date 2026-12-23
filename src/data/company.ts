export const APPROVAL_FLAGS = {
  /**
   * Internal governance gates. Do not expose status flags or unverified seals publicly.
   * Enable ONLY upon written client confirmation & supporting evidence.
   */
  partnerLogosApproved: false,
  certificatesVerified: false,
  caseStudiesApproved: false,
  activeVacanciesPublished: false,
  teamGalleryPhotosApproved: false,
} as const;

export const COMPANY_INFO = {
  brandName: "Techval™ Services",
  legalDisplayName: "Techval Services",
  shortName: "Techval",
  established: "2023",
  teamExperience: "10–15 Years",
  tagline: "Where Technology Meets Trust.",
  positioning: "Complete Solutions for Pharmaceutical Excellence",
  subHeadline: "Validation. Qualification. Engineering. GMP Compliance.",
  summary:
    "Established in 2023, Techval™ Services provides pharmaceutical validation, qualification, engineering, and GMP compliance support to regulated manufacturing organizations. Our specialists bring 10–15 years of combined domain experience across practical plant execution and inspection-ready documentation.",
  extendedSummary:
    "We support pharmaceutical, biotechnology, medical device, and healthcare facilities across Airflow Visualization Studies (AFVS), Computer System Validation (CSV/CSA/PLC), Pure Steam Quality Testing (PSQT), Thermal Validation, Temperature Mapping, Compressed Air & Gases Testing, HVAC Qualification, CQV, GMP Support Services, and Turnkey Pharmaceutical Projects.",
  website: "https://www.techval.in",
  websiteDisplay: "www.techval.in",
  phone: "+91 9759301333",
  phoneHref: "tel:+919759301333",
  whatsappNumber: "919759301333",
  whatsappUrl: "https://wa.me/919759301333",
  email: "infotechval3@gmail.com",
  emailHref: "mailto:infotechval3@gmail.com",
  address: "1st Floor, 73 MIG, Avas Vikas, Rudrapur, Uttarakhand 263153, India",
  shortLocation: "Rudrapur, Uttarakhand 263153, India",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1st+Floor+73+MIG+Avas+Vikas+Rudrapur+Uttarakhand+263153+India",
  linkedinUrl: "https://www.linkedin.com/company/techval-services/",
  brochurePath: "/assets/brochures/techval-corporate-brochure.pdf",
  brochureCoverPath: "/assets/brochures/techval-corporate-brochure-cover.webp",
  brochureFilename: "Techval-Services-Corporate-Brochure.pdf",
  brochureTitle: "Techval Services Corporate Brochure",
  brochureDocumentType: "PDF",
  brochureTotalPages: 18,
  brochureDescription:
    "Explore our pharmaceutical validation, qualification, engineering and GMP support services.",
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export interface CredentialItem {
  label: string;
  value: string;
  note: string;
}

/**
 * Only publicly confirmed factual organizational details.
 * Unverified registrations/certificates remain excluded from public pages.
 */
export const CREDENTIALS: CredentialItem[] = [
  {
    label: "Established",
    value: "2023",
    note: "Year of establishment of Techval™ Services.",
  },
  {
    label: "Team Experience",
    value: "10–15 Years",
    note: "Combined specialist experience in pharmaceutical validation, qualification, and GMP compliance.",
  },
  {
    label: "Core Delivery Focus",
    value: "10 Practice Areas",
    note: "AFVS, CSV/CSA/PLC, PSQT, Thermal, Mapping, Utility Gases, HVAC, CQV, GMP Support & Turnkey.",
  },
  {
    label: "Headquarters",
    value: "Rudrapur, Uttarakhand",
    note: "Serving regulated pharmaceutical and life-sciences facilities across India.",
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
    alt: "Conceptual engineering schematic: pharmaceutical sterile manufacturing facility layout",
    summary:
      "End-to-end validation, HVAC qualification, airflow visualization, pure steam quality testing, thermal mapping, CSV/CSA/PLC, GMP support, and turnkey project execution across sterile formulations, OSD, and API facilities.",
    subSegments: ["Sterile Formulations", "Oral Solid Dosage (OSD)", "API Manufacturing", "Quality Control Labs"],
    regulatoryFocus: ["FDA 21 CFR Part 11", "EU-GMP Annex 1 & 15", "WHO-GMP", "MHRA"],
    keyServices: [
      { label: "Airflow Visualization Studies (AFVS)", href: "/services/airflow-visualization" },
      { label: "Computer System Validation (CSV/CSA/PLC)", href: "/services/computer-system-validation" },
      { label: "HVAC Validation & Qualification", href: "/services/hvac-cleanroom-validation" },
      { label: "Turnkey Pharmaceutical Projects", href: "/services/turnkey-pharmaceutical-projects" },
    ],
  },
  {
    slug: "biotechnology",
    name: "Biotechnology",
    shortTitle: "Biotechnology",
    image: "/assets/images/v5/industry-biotechnology.webp",
    alt: "Illustrative photograph: modern Indian biotechnology bioprocess laboratory with stainless bioreactor skids",
    summary:
      "Cleanroom qualification, pure steam quality testing (PSQT), thermal validation of bioreactors and autoclaves, CQV, cold storage temperature mapping, and GAMP 5 CSV/CSA support for biopharma operations.",
    subSegments: ["Biopharmaceuticals", "Upstream & Downstream Suites", "Biosafety Containment Labs", "Cold Chain Storage"],
    regulatoryFocus: ["GAMP 5", "EU Annex 11", "EN 285 / HTM 01-01", "ALCOA+ Data Integrity"],
    keyServices: [
      { label: "Pure Steam Quality Testing (PSQT)", href: "/services/pure-steam-quality-testing" },
      { label: "Thermal Validation", href: "/services/thermal-validation" },
      { label: "Commissioning, Qualification & Validation (CQV)", href: "/services/commissioning-qualification-validation" },
      { label: "GMP Support Services", href: "/services/gmp-support-services" },
    ],
  },
  {
    slug: "medical-devices",
    name: "Medical Devices",
    shortTitle: "Medical Devices",
    image: "/assets/images/v3/medical-device-industry.svg",
    alt: "Conceptual engineering schematic: ISO-classified medical device assembly and inspection cleanroom",
    summary:
      "ISO-classified cleanroom HVAC qualification, compressed air & medical gas testing, equipment CQV, thermal sterilization validation, and structured QMS/GMP support for medical device manufacturing.",
    subSegments: ["ISO Class 5–8 Assembly", "Sterilization & Autoclave Cycles", "QC Inspection Suites", "Controlled Warehousing"],
    regulatoryFocus: ["ISO 14644 Series", "ISO 8573 Series", "QMS Compliance", "FDA cGMP"],
    keyServices: [
      { label: "HVAC Validation & Qualification", href: "/services/hvac-cleanroom-validation" },
      { label: "Compressed Air & Gases Testing", href: "/services/compressed-air-gas-validation" },
      { label: "Commissioning, Qualification & Validation (CQV)", href: "/services/commissioning-qualification-validation" },
      { label: "GMP Support Services", href: "/services/gmp-support-services" },
    ],
  },
  {
    slug: "hospitals-healthcare",
    name: "Hospitals & Healthcare",
    shortTitle: "Hospitals & Healthcare",
    image: "/assets/images/v3/healthcare-industry.svg",
    alt: "Conceptual engineering schematic: sterile hospital compounding pharmacy and healthcare processing environment",
    summary:
      "Controlled sterile compounding areas, cleanroom HVAC validation, pure steam quality testing for hospital sterilizers, medical gas & compressed air testing, and vaccine/blood-bank temperature mapping.",
    subSegments: ["Sterile Compounding Suites", "Hospital CSSD & Autoclaves", "Vaccine & Blood Bank Cold Storage", "Research Laboratories"],
    regulatoryFocus: ["WHO TRS 961 Annex 9", "EN 285 / HTM 01-01", "ISO 14644", "EU GMP Annex 1"],
    keyServices: [
      { label: "Temperature Mapping (Thermal Mapping)", href: "/services/temperature-mapping" },
      { label: "HVAC Validation & Qualification", href: "/services/hvac-cleanroom-validation" },
      { label: "Pure Steam Quality Testing (PSQT)", href: "/services/pure-steam-quality-testing" },
      { label: "Compressed Air & Gases Testing", href: "/services/compressed-air-gas-validation" },
    ],
  },
];

export const CORE_STRENGTHS = [
  {
    title: "Regulatory Expertise",
    description:
      "Solutions aligned with FDA, WHO-GMP, EU-GMP, MHRA, PIC/S, GAMP 5, ISO 14644, and ALCOA+ data-integrity principles.",
  },
  {
    title: "Quality-Driven Approach",
    description:
      "Focused on compliance, operational reliability, clear scope definition, and documented evidence at every stage.",
  },
  {
    title: "Turnkey Execution",
    description:
      "Coordinated technical partner from initial facility concept and cleanroom/utility engineering through CQV handover.",
  },
  {
    title: "Inspection-Ready Documentation",
    description:
      "Traceable validation protocols, raw observation records, and summary reports structured for regulatory scrutiny.",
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
  { code: "FDA 21 CFR Part 11 & CSA", scope: "Electronic records, electronic signatures, audit trails, and risk-based FDA Computer Software Assurance" },
  { code: "EU GMP Annex 1, 11 & 15", scope: "Sterile cleanroom qualification, AFVS smoke studies, computerized systems, and CQV lifecycle" },
  { code: "GAMP® 5", scope: "Risk-based lifecycle approach for compliant GxP computerized, PLC, SCADA, and SaaS systems" },
  { code: "WHO-GMP & TRS 961", scope: "Good Manufacturing Practices for pharma facilities, utilities, storage mapping, and filter integrity" },
  { code: "EN 285 & HTM 01-01", scope: "Pure steam quality testing parameters (NCG, dryness fraction, superheat) and sterilization" },
  { code: "ISO 14644 & ISO 8573", scope: "Cleanroom airborne classification and compressed air / process gas purity verification" },
  { code: "ASTM E2500 / ICH Q9", scope: "Science- and risk-based specification, CQV verification, and quality risk management" },
  { code: "ALCOA+ Data Integrity", scope: "Attributable, legible, contemporaneous, original, accurate, complete, and auditable GxP data" },
] as const;

/**
 * Staged internally only; never rendered publicly unless APPROVAL_FLAGS.partnerLogosApproved is explicitly enabled.
 */
export const BROCHURE_PARTNERS: ReadonlyArray<{
  name: string;
  slug: string;
  logoPath: string;
  sector: string;
}> = [];
