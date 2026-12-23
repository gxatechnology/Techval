export const APPROVAL_FLAGS = {
  /**
   * Governance gates for third-party authorizations and public credential seals.
   * Set to true ONLY upon written client confirmation & supporting documentation.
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
  tagline: "Where Technology Meets Trust.",
  positioning: "Complete Solutions for Pharmaceutical Excellence",
  subHeadline: "Validation. Qualification. Engineering. GMP Compliance.",
  summary:
    "Techval™ Services was established in 2023 to provide pharmaceutical validation, qualification, engineering, and GMP compliance services to organizations operating in regulated life-sciences industries. Our team brings 10–15 years of industry experience, combining practical plant knowledge with structured documentation.",
  extendedSummary:
    "We support clients across Airflow Visualization Studies (AFVS), Computer System Validation (CSV/CSA/PLC), Pure Steam Quality Testing (PSQT), Thermal Validation, Temperature Mapping, Compressed Air & Gases Testing, HVAC Qualification, CQV, GMP Support Services, and Turnkey Pharmaceutical Projects—aligned with applicable global regulatory expectations and client quality systems.",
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
    note: "Year of establishment stated in the official Techval™ Services corporate profile.",
  },
  {
    label: "Team Experience",
    value: "10–15 Years",
    brochureClaim: "10+ Years (10–15 years across engineering & validation team)",
    verificationStatus: "verified-fact",
    note: "Combined domain experience across pharmaceutical validation, qualification, engineering, and GMP compliance.",
  },
  {
    label: "Quality Management",
    value: "ISO 9001:2015",
    brochureClaim: "ISO 9001:2015 (Corporate Profile Reference)",
    verificationStatus: "pending-documentation",
    note: "Referenced in corporate background materials; formal certificate copy and registration number remain pending verification prior to displaying certification seal artwork.",
  },
  {
    label: "Business Registration",
    value: "Udyam Registered",
    brochureClaim: "Udyam Registered (Corporate Profile Reference)",
    verificationStatus: "pending-documentation",
    note: "Referenced in corporate background materials; Udyam registration certificate and number remain pending verification.",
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
      "End-to-end validation, HVAC qualification, airflow visualization, pure steam testing, thermal mapping, CSV/CSA/PLC, GMP support, and turnkey project execution across sterile formulations, OSD, and API facilities.",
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
    image: "/assets/images/v3/biotech-industry.svg",
    alt: "Illustrative visual: Modern Indian biotechnology bioprocess laboratory with stainless bioreactor skids and monitoring panels",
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
    alt: "Illustrative visual: Controlled ISO-classified medical device assembly and inspection cleanroom in India",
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
    alt: "Illustrative visual: Hospital sterile compounding pharmacy cleanroom corridor with pass-through boxes and HEPA ceiling",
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
