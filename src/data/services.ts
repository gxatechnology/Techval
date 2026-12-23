export type ServiceGroup = "validation-testing" | "cqv-gmp-turnkey";

export interface ApprovedService {
  id: string;
  number: string;
  slug: string;
  href: string;
  group: ServiceGroup;
  groupLabel: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  isIllustrativePeople?: boolean;
  subServices: string[];
  industries: string[];
  relatedHrefs: string[];
}

/**
 * APPROVED CLIENT SERVICE PORTFOLIO — 10 CORE SERVICES
 * Shared single source of truth across navigation, homepage, directory,
 * forms, breadcrumbs, metadata, and sitemap.
 */
export const APPROVED_SERVICES: ApprovedService[] = [
  {
    id: "airflow-visualization",
    number: "01",
    slug: "airflow-visualization",
    href: "/services/airflow-visualization",
    group: "validation-testing",
    groupLabel: "Validation & Testing",
    title: "Airflow Visualization Studies (AFVS)",
    shortTitle: "Airflow Visualization (AFVS)",
    tagline: "Visualizing Airflow & Verifying First-Air Product Protection",
    summary:
      "Static and dynamic cleanroom smoke studies with neutrally buoyant tracer fog, operator intervention simulation, and multi-angle HD video documentation across Grade A–D zones.",
    heroImage: "/assets/images/v5/service-afvs.webp",
    heroAlt:
      "Illustrative photograph: Indian cleanroom engineer conducting a controlled unidirectional airflow visualization smoke study at a sterile Grade A workstation",
    isIllustrativePeople: true,
    subServices: [
      "Static and Dynamic Smoke Studies",
      "Aseptic Process Simulation Support",
      "Unidirectional Airflow & First Air Assessment",
      "Operator Intervention & Equipment Movement Studies",
      "Airflow Recovery & HVAC Pattern Evaluation",
      "Multi-Angle HD Video & Photographic Documentation",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/hvac-cleanroom-validation",
      "/services/commissioning-qualification-validation",
      "/services/turnkey-pharmaceutical-projects",
    ],
  },
  {
    id: "computer-system-validation",
    number: "02",
    slug: "computer-system-validation",
    href: "/services/computer-system-validation",
    group: "validation-testing",
    groupLabel: "Validation & Testing",
    title: "Computer System Validation (CSV/CSA/PLC)",
    shortTitle: "CSV / CSA / PLC Validation",
    tagline: "GAMP 5 Risk-Based CSV, FDA CSA & PLC Automation Validation",
    summary:
      "End-to-end validation for ERP, LIMS, QMS, DMS, TMS, MES, BMS, EMS, PLC, HMI, SCADA, and DCS systems across on-premise, cloud, hybrid, and SaaS deployments—supporting 21 CFR Part 11, EU Annex 11, FDA CSA, and ALCOA+.",
    heroImage: "/assets/images/v5/service-csv.webp",
    heroAlt:
      "Illustrative photograph: Indian automation validation engineer reviewing a GMP PLC/SCADA touchscreen control panel with validation tablet",
    isIllustrativePeople: true,
    subServices: [
      "Computer System Validation (CSV) — ERP, LIMS, QMS, DMS, TMS, MES, eBMR",
      "PLC, HMI, SCADA, DCS & BMS/EMS Automation Validation",
      "Computer Software Assurance (CSA) — Risk-Based Assessment",
      "URS, FRS, HDS, SDS & Traceability Matrix",
      "21 CFR Part 11, EU Annex 11 & ALCOA+ Gap Assessment",
      "Audit Trail, Security, Backup & Periodic Review",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/commissioning-qualification-validation",
      "/services/gmp-support-services",
      "/services/turnkey-pharmaceutical-projects",
    ],
  },
  {
    id: "pure-steam-quality-testing",
    number: "03",
    slug: "pure-steam-quality-testing",
    href: "/services/pure-steam-quality-testing",
    group: "validation-testing",
    groupLabel: "Validation & Testing",
    title: "Pure Steam Quality Testing (PSQT)",
    shortTitle: "Pure Steam Quality Testing",
    tagline: "Non-Condensable Gas, Dryness Fraction & Superheat Assessment",
    summary:
      "Physical pure steam quality verification per EN 285 and HTM 2010 / HTM 01-01 across SIP systems, autoclaves, pure steam generators, bioreactors, lyophilizers, and clean steam distribution headers.",
    heroImage: "/assets/images/v5/service-psqt.webp",
    heroAlt:
      "Illustrative photograph: Indian utility validation engineer inspecting a stainless steel pure steam quality condenser test kit connected to a clean steam header",
    isIllustrativePeople: true,
    subServices: [
      "Non-Condensable Gas (NCG) Test",
      "Dryness Fraction Test",
      "Degree of Superheat Test",
      "Raw Observation Sheets & Parameter Calculations",
      "SIP, Autoclave & Clean Steam Header Sampling",
      "Final PSQT Validation Report & CAPA Recommendations",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/thermal-validation",
      "/services/compressed-air-gas-validation",
      "/services/commissioning-qualification-validation",
    ],
  },
  {
    id: "thermal-validation",
    number: "04",
    slug: "thermal-validation",
    href: "/services/thermal-validation",
    group: "validation-testing",
    groupLabel: "Validation & Testing",
    title: "Thermal Validation",
    shortTitle: "Thermal Validation",
    tagline: "Heat Distribution, Heat Penetration & Lethality (F₀) Studies",
    summary:
      "IQ/OQ/PQ, empty & loaded heat distribution, heat penetration, cold-spot identification, F₀ lethality verification, and requalification for autoclaves, dry heat ovens, tunnels, stability chambers, and freezers.",
    heroImage: "/assets/images/v5/service-thermal.webp",
    heroAlt:
      "Illustrative photograph: Indian validation specialist inspecting calibrated thermocouple feedthrough leads on a stainless pharmaceutical steam autoclave",
    isIllustrativePeople: true,
    subServices: [
      "Empty & Loaded Chamber Heat Distribution Studies",
      "Heat Penetration & Cold Spot Identification",
      "F₀ Calculation & Lethality Verification",
      "Steam Autoclaves, Dry Heat Ovens & Depyrogenation Tunnels",
      "Stability Chambers, Climatic Chambers & Incubators",
      "Refrigerators (2–8°C) & Freezers (-20°C / -40°C / -80°C)",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/temperature-mapping",
      "/services/pure-steam-quality-testing",
      "/services/commissioning-qualification-validation",
    ],
  },
  {
    id: "temperature-mapping",
    number: "05",
    slug: "temperature-mapping",
    href: "/services/temperature-mapping",
    group: "validation-testing",
    groupLabel: "Validation & Testing",
    title: "Temperature Mapping (Thermal Mapping)",
    shortTitle: "Temperature Mapping",
    tagline: "Spatial Thermal Distribution for Warehouses, Cold Rooms & Storage",
    summary:
      "Multi-point 3D temperature mapping studies aligned with WHO TRS 961 Annex 9 and GDP—covering warehouses, cold storage, controlled chambers, vaccine/blood bank rooms, clinical trial stores, and transportation.",
    heroImage: "/assets/images/v5/service-temperature-mapping.webp",
    heroAlt:
      "Illustrative photograph: Indian validation technician placing a wireless calibrated temperature data logger on a cold-storage pharmaceutical warehouse rack",
    isIllustrativePeople: true,
    subServices: [
      "Warehouse & Cold Storage Mapping",
      "Controlled Chambers & Manufacturing Area Mapping",
      "Vaccine Storage, Blood Bank & Lab Storage Mapping",
      "Clinical Trial Material Storage & Transportation Mapping",
      "Hot Spot, Cold Spot & MKT Statistical Evaluation",
      "Continuous Monitoring Probe Placement Rationale",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/thermal-validation",
      "/services/hvac-cleanroom-validation",
      "/services/commissioning-qualification-validation",
    ],
  },
  {
    id: "compressed-air-gas-validation",
    number: "06",
    slug: "compressed-air-gas-validation",
    href: "/services/compressed-air-gas-validation",
    group: "validation-testing",
    groupLabel: "Validation & Testing",
    title: "Compressed Air & Gases Testing",
    shortTitle: "Compressed Air & Gases",
    tagline: "Compressed Air, Nitrogen (N₂), Oxygen (O₂), CO₂ & Process Gas Testing",
    summary:
      "ISO 8573 & EU GMP Annex 1 gas quality testing across Compressed Air, Nitrogen (N₂), Oxygen (O₂), Carbon Dioxide (CO₂), Clean Dry Air (CDA), Process/Instrument Air, and Medical Gases.",
    heroImage: "/assets/images/v5/service-compressed-air-gas.webp",
    heroAlt:
      "Illustrative photograph: Indian validation engineer sampling Nitrogen (N2) and Clean Dry Air (CDA) drop valves using a stainless steel clean-gas manifold and meter",
    isIllustrativePeople: true,
    subServices: [
      "Compressed Air Validation (CDA, Process & Instrument Air)",
      "Nitrogen (N₂) Gas Validation",
      "Oxygen (O₂), Carbon Dioxide (CO₂) & Medical Gases Testing",
      "Particle Contamination (Viable & Non-Viable)",
      "Oil Aerosol & Oil Vapour Testing",
      "Moisture / Pressure Dew Point & Microbiological Testing",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/pure-steam-quality-testing",
      "/services/hvac-cleanroom-validation",
      "/services/commissioning-qualification-validation",
    ],
  },
  {
    id: "hvac-cleanroom-validation",
    number: "07",
    slug: "hvac-cleanroom-validation",
    href: "/services/hvac-cleanroom-validation",
    group: "validation-testing",
    groupLabel: "Validation & Testing",
    title: "HVAC Validation & Qualification",
    shortTitle: "HVAC Validation",
    tagline: "ISO Class 5–9 Cleanroom Qualification, PAO Integrity & Balancing",
    summary:
      "Complete HVAC IQ/OQ/PQ across cleanrooms, sterile/non-sterile suites, labs, LAF/RLAF, BSCs, pass boxes, and AHUs—covering air velocity, ACPH, PAO/DOP HEPA integrity, particle count, recovery, pressure, light & noise.",
    heroImage: "/assets/images/v5/service-hvac.webp",
    heroAlt:
      "Illustrative photograph: Gowned Indian HVAC validation technician measuring airflow velocity beneath a ceiling HEPA swirl diffuser with laser particle counter nearby",
    isIllustrativePeople: true,
    subServices: [
      "HVAC IQ, OQ, PQ & Routine Requalification",
      "Air Velocity, ACPH & Room Pressure Balancing",
      "HEPA Filter Integrity Test (PAO / DOP)",
      "Non-Viable Particle Count (Static & Dynamic)",
      "Recovery Test, Temp/RH, Noise & Light Intensity",
      "LAF, RLAF, BSC, Pass Boxes, AHUs & HEPA Modules",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/airflow-visualization",
      "/services/temperature-mapping",
      "/services/commissioning-qualification-validation",
    ],
  },
  {
    id: "commissioning-qualification-validation",
    number: "08",
    slug: "commissioning-qualification-validation",
    href: "/services/commissioning-qualification-validation",
    group: "cqv-gmp-turnkey",
    groupLabel: "CQV, GMP Support & Turnkey",
    title: "Commissioning, Qualification & Validation (CQV)",
    shortTitle: "CQV (Facilities, Utilities & Equipment)",
    tagline: "DQ, FAT/SAT, IQ, OQ & PQ for Facilities, Utilities, Process & Lab Equipment",
    summary:
      "Structured ASTM E2500 & EU Annex 15 CQV covering Cleanrooms & Warehouses, Critical Utilities (PW, WFI, Pure Steam, Gases, Vacuum, Boilers), Process & Containment Equipment, Lab Instruments, and Vent Filter Integrity.",
    heroImage: "/assets/images/v5/service-cqv.webp",
    heroAlt:
      "Illustrative photograph: Indian validation engineers inspecting a sanitary SS316L pharmaceutical process vessel skid and qualification documentation",
    isIllustrativePeople: true,
    subServices: [
      "Facilities: Cleanrooms, Laboratories, Warehouses & Storage",
      "Utilities: PW, WFI, Pure Steam, Gases, N₂, Vacuum & Boilers",
      "Process Equipment: Reactors, Vessels, CIP/SIP, OSD & Filling Lines",
      "Laboratory Equipment: HPLC, GC, UV-Vis, FTIR, TOC, Chambers",
      "Cleanroom Containment Equipment Coverage (AHU, LAF, BSC, Pass Box)",
      "Vent Filter Integrity Testing (Bubble Point / Diffusion / Decay)",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/turnkey-pharmaceutical-projects",
      "/services/computer-system-validation",
      "/services/thermal-validation",
    ],
  },
  {
    id: "gmp-support-services",
    number: "09",
    slug: "gmp-support-services",
    href: "/services/gmp-support-services",
    group: "cqv-gmp-turnkey",
    groupLabel: "CQV, GMP Support & Turnkey",
    title: "GMP Support Services",
    shortTitle: "GMP Support Services",
    tagline: "GMP Support, Pharma Consulting, Training Programs & Third-Party Audits",
    summary:
      "Comprehensive GMP compliance support, SOP/QMS documentation, QC/LIMS/eBMR data compliance, gap & data integrity assessments, vendor qualification, role-based GMP training, and third-party audit support.",
    heroImage: "/assets/images/v5/service-gmp-support.webp",
    heroAlt:
      "Illustrative photograph: Indian QA specialist reviewing bound GMP protocols and quality management SOP records",
    isIllustrativePeople: true,
    subServices: [
      "GMP Support: SOPs, QMS, QC/LIMS/eBMR Data Upload & Audit Trail Review",
      "Pharma Consulting: Validation, CSV, CQV, Facility & Remediation Projects",
      "Training Programs: GMP, GDP, Data Integrity, ALCOA+, CSV/CSA & HVAC",
      "Third-Party Audits: GMP, Internal, Supplier, Vendor & Mock Inspections",
      "GxP IT Infrastructure, Application Support & CAPA Plans",
      "Executive Summary Reports & Regulatory Inspection Readiness",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/computer-system-validation",
      "/services/commissioning-qualification-validation",
      "/services/turnkey-pharmaceutical-projects",
    ],
  },
  {
    id: "turnkey-pharmaceutical-projects",
    number: "10",
    slug: "turnkey-pharmaceutical-projects",
    href: "/services/turnkey-pharmaceutical-projects",
    group: "cqv-gmp-turnkey",
    groupLabel: "CQV, GMP Support & Turnkey",
    title: "Turnkey Pharmaceutical Projects",
    shortTitle: "Turnkey Pharma Projects",
    tagline: "End-to-End Pharmaceutical Facility Engineering & Compliance Handover",
    summary:
      "Concept-to-commissioning turnkey solutions integrating facility planning, cleanroom construction, HVAC & clean utilities, equipment installation, electrical/PLC/SCADA automation, QC/micro lab setup, and qualification.",
    heroImage: "/assets/images/v5/service-turnkey.webp",
    heroAlt:
      "Illustrative photograph: Indian project engineers inspecting a modern modular pharmaceutical cleanroom corridor, pass boxes, and overhead utility piping",
    isIllustrativePeople: true,
    subServices: [
      "Project Planning, Feasibility & GMP Layout Engineering",
      "Cleanroom Construction (Modular Panels, Air Showers, Pass Boxes)",
      "HVAC & Clean Utility Systems (AHUs, PW, WFI, Pure Steam, Gas)",
      "Process & Containment Equipment Installation & SS Piping",
      "Electrical, PLC, SCADA & Automation Solutions",
      "QC/Microbiology Lab Setup, Documentation, Audit Readiness & Requalification",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/commissioning-qualification-validation",
      "/services/hvac-cleanroom-validation",
      "/services/gmp-support-services",
    ],
  },
];

// Export alias so any shared layout references continue cleanly without extra categories
export const PRIMARY_SERVICES = APPROVED_SERVICES;

export const TURNKEY_LIFECYCLE = [
  { step: "01", title: "Concept & Feasibility", detail: "Operational goals, regulatory strategy, and capacity planning." },
  { step: "02", title: "GMP Layout Planning", detail: "Personnel/material flow zoning and cleanroom classification mapping." },
  { step: "03", title: "Facility & HVAC Design", detail: "Cleanroom envelopes, AHU zoning, and pressure cascade schematics." },
  { step: "04", title: "Utility & Automation Engg", detail: "Clean utilities (PW/WFI/Steam/Gas), MEP, and PLC/SCADA design." },
  { step: "05", title: "Cleanroom & Equipment Install", detail: "Modular cleanrooms, sanitary vessels, CIP/SIP, containment units & labs." },
  { step: "06", title: "Commissioning & FAT/SAT", detail: "Mechanical completion, loop checks, HVAC balancing, and pre-qualification." },
  { step: "07", title: "CQV & CSV Qualification", detail: "Structured DQ, IQ, OQ, PQ, airflow, thermal, and GAMP 5 CSV execution." },
  { step: "08", title: "Handover & Support", detail: "Inspection-ready VSR dossiers, SOPs, training, and periodic requalification." },
] as const;

export const CSV_TECHNICAL_SCOPE = [
  "CSV Master Plan & Validation Plan (VMP)",
  "System Impact & GxP Criticality Assessment",
  "Risk Assessment, Functional Risk & Intended Use",
  "URS, FRS, HDS, SDS & Traceability Matrix",
  "Design Qualification & Configuration Review",
  "IQ, OQ & PQ Protocol Authoring & Execution",
  "PLC, HMI, SCADA & DCS IO / Interlock Validation",
  "BMS & EMS Software Validation & MES/ERP Integration",
  "Computer Software Assurance (CSA) — Risk-Based",
  "ERP, LIMS, QMS, DMS, TMS & eBMR Cloud/SaaS Validation",
  "Audit Trail & Time Synchronization Verification",
  "Role-Based User Access & Security Verification",
  "Backup & Restore / Disaster Recovery Verification",
  "Electronic Records & Electronic Signatures (21 CFR Part 11)",
  "Data Integrity (ALCOA+) & Gap Assessment Remediation",
  "Deviation Handling & Validation Summary Report",
  "Change Management, Periodic Review & Revalidation",
] as const;

export const CSV_SYSTEMS_SUPPORTED = [
  { code: "PLC / HMI", name: "Programmable Logic Controllers & Operator Panels" },
  { code: "SCADA / DCS", name: "Supervisory Control, Data Acquisition & Distributed Control" },
  { code: "EMS / BMS", name: "Environmental & Building Management Systems" },
  { code: "LIMS", name: "Laboratory Information Management Systems" },
  { code: "QMS / DMS / TMS", name: "Quality, Document & Training Software Validation" },
  { code: "MES / eBMR", name: "Manufacturing Execution & Electronic Batch Records" },
  { code: "ERP", name: "Enterprise Resource Planning Platforms (GxP Modules)" },
  { code: "SaaS / Cloud", name: "On-Premise, Cloud, Hybrid & Custom Software" },
] as const;

export interface TechnicalEquipmentItem {
  id: string;
  name: string;
  category: "Cleanroom Equipment" | "Process Equipment";
  image: string;
  alt: string;
  description: string;
  applications: string[];
}

/**
 * Retained strictly as technical Cleanroom & Process Equipment coverage within
 * Commissioning, Qualification & Validation (CQV) and Turnkey Pharmaceutical Projects
 * (No standalone equipment supply/sales category).
 */
export const EQUIPMENT_CATALOGUE: TechnicalEquipmentItem[] = [
  {
    id: "ahu",
    name: "Air Handling Units (AHU)",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-ahu.svg",
    alt: "Illustrative schematic: Modular pharmaceutical cleanroom Air Handling Unit (AHU)",
    description:
      "Cleanroom Air Handling Units qualified and integrated during HVAC Validation, CQV, and Turnkey projects to maintain temperature, RH, ACPH, and pressure cascades.",
    applications: ["HVAC IQ/OQ/PQ Qualification", "Sterile & Non-Sterile Suites", "Turnkey Cleanroom Zoning"],
  },
  {
    id: "dynamic-pass-boxes",
    name: "Dynamic Pass Boxes",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-dynamic-pass-box.svg",
    alt: "Illustrative schematic: Stainless steel Dynamic Pass Box in cleanroom wall",
    description:
      "HEPA-filtered interlocked material transfer chambers covered under HVAC particle/PAO testing, AFVS smoke studies, and turnkey cleanroom envelopes.",
    applications: ["AFVS Smoke Studies", "HEPA PAO/DOP Testing", "ISO Class Transitions"],
  },
  {
    id: "static-pass-boxes",
    name: "Static Pass Boxes",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-static-pass-box.svg",
    alt: "Illustrative schematic: Stainless steel Static Pass Box with interlocked glass doors",
    description:
      "Interlocked pass-through chambers evaluated for differential pressure integrity, door interlocking, and airlock qualification across equal-grade rooms.",
    applications: ["Equal-Grade Transfers", "Interlock OQ Checks", "Cleanroom Construction"],
  },
  {
    id: "laminar-air-flow",
    name: "Laminar Air Flow (LAF)",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-laf.svg",
    alt: "Illustrative schematic: Vertical Laminar Air Flow workstation cabinet",
    description:
      "Unidirectional Grade A/ISO Class 5 workstations subject to static/dynamic AFVS smoke visualization, face velocity uniformity, PAO integrity, and particle testing.",
    applications: ["Grade A Smoke Studies", "First Air Assessment", "Aseptic & Micro Prep"],
  },
  {
    id: "reverse-laminar-air-flow",
    name: "Reverse Laminar Air Flow (RLAF)",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-rlaf.svg",
    alt: "Illustrative schematic: Reverse Laminar Air Flow powder sampling and dispensing booth",
    description:
      "Downflow containment booths qualified via HVAC velocity profiling, filter integrity, containment smoke studies, and PLC/interlock CSV checks.",
    applications: ["Sampling & Dispensing Booths", "Weighing Containment", "Potent Powder Suites"],
  },
  {
    id: "biosafety-cabinets",
    name: "Biosafety Cabinets (BSC)",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-bsc.svg",
    alt: "Illustrative schematic: Class II Biosafety Cabinet in biotechnology lab",
    description:
      "Biological containment cabinets qualified for inflow/downflow balance, HEPA integrity, smoke pattern containment, and QC microbiology lab setup.",
    applications: ["QC Microbiology Setup", "Biotech Cell Culture", "AFVS Containment Checks"],
  },
  {
    id: "air-showers",
    name: "Air Showers",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-air-shower.svg",
    alt: "Illustrative schematic: Stainless steel cleanroom Air Shower tunnel",
    description:
      "Interlocked cleanroom personnel entry chambers verified during facility CQV, air velocity checks, timer/interlock OQ, and turnkey cleanroom builds.",
    applications: ["Cleanroom Gowning Entries", "Velocity & Timer OQ", "Turnkey Suites"],
  },
  {
    id: "terminal-hepa-modules",
    name: "Terminal HEPA Modules",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-hepa-modules.svg",
    alt: "Illustrative schematic: Cleanroom ceiling Terminal HEPA Filter modules",
    description:
      "Ceiling terminal HEPA housings with aerosol injection and pressure ports qualified during PAO/DOP filter integrity, velocity, and non-viable particle studies.",
    applications: ["DOP / PAO Integrity Scan", "Diffuser Velocity Mapping", "ISO 14644 Classification"],
  },
  {
    id: "cleanroom-panels-accessories",
    name: "Cleanroom Panels and Accessories",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-cleanroom-panels.svg",
    alt: "Illustrative schematic: Modular GMP cleanroom wall panels and flush windows",
    description:
      "Modular insulated panels, flush windows, coved profiles, and cleanroom doors integrated during Turnkey Pharmaceutical Projects and cleanroom CQV.",
    applications: ["Modular Cleanroom Envelopes", "Turnkey Facility Execution", "Room Pressurization Integrity"],
  },
  {
    id: "sterile-vessels-tanks",
    name: "Sterile Vessels & Formulation Tanks",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-sterile-vessels.svg",
    alt: "Illustrative schematic: Mirror-polished SS316L pharmaceutical sterile vessels",
    description:
      "Sanitary stainless formulation and holding vessels covered under CQV (DQ/IQ/OQ/PQ), SIP thermal validation, pure steam testing, and vent filter integrity checks.",
    applications: ["Formulation & Reactors CQV", "SIP Thermal Studies", "Sterile Injectable Lines"],
  },
  {
    id: "cip-sip-systems",
    name: "CIP and SIP Systems",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-cip-sip.svg",
    alt: "Illustrative schematic: Automated sanitary stainless steel CIP and SIP skid",
    description:
      "Automated Clean-in-Place and Steam-in-Place skids qualified via PSQT (NCG, dryness, superheat), F₀ thermal penetration, PLC/SCADA CSV, and spray/flow OQ.",
    applications: ["PSQT Steam Quality Tests", "Thermal F₀ Lethality", "PLC/SCADA CSV Integration"],
  },
  {
    id: "mixing-storage-vessels",
    name: "Mixing and Storage Vessels",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-mixing-vessels.svg",
    alt: "Illustrative schematic: Pharmaceutical stainless steel mixing and storage tanks",
    description:
      "Agitated compounding and PW/WFI storage vessels covered under utility and process CQV, agitator RPM/interlock OQ, and turnkey clean-utility installation.",
    applications: ["PW / WFI Storage Loops", "Batch Compounding CQV", "Turnkey Utility Integration"],
  },
  {
    id: "pressure-filtration-vessels",
    name: "Pressure, Reactors & Filtration Vessels",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-filtration-vessels.svg",
    alt: "Illustrative schematic: Sanitary stainless steel pressure and filtration vessel housing",
    description:
      "Sanitary pressure vessels, reactors, and sterile filtration housings covered under CQV, SIP qualification, and vent filter integrity (bubble point / diffusion / decay).",
    applications: ["Vent Filter Integrity Testing", "Sterile Filtration CQV", "Pressure Relief & Safety IQ"],
  },
  {
    id: "transfer-systems",
    name: "Transfer & Filling Interface Systems",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-transfer-systems.svg",
    alt: "Illustrative schematic: Sanitary pharmaceutical fluid transfer pump skid",
    description:
      "Closed hygienic fluid/powder transfer skids feeding filling lines, BFS systems, and isolators—covered under CQV, compressed air/N₂ testing, and AFVS smoke studies.",
    applications: ["Filling & BFS Lines", "Closed Utility Integration", "PLC Interlock Verification"],
  },
  {
    id: "ss-fabrication-piping",
    name: "Sanitary SS Fabrication & Utility Piping",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-ss-piping.svg",
    alt: "Illustrative schematic: Orbital-welded sanitary stainless steel PW/WFI distribution piping loop",
    description:
      "Orbital-welded PW, WFI, Pure Steam, and compressed air/process gas stainless distribution loops installed and qualified under Turnkey Projects and Utility CQV.",
    applications: ["PW / WFI & Pure Steam Loops", "Dead-Leg & Slope IQ", "Compressed Air & Gas Drops"],
  },
];
