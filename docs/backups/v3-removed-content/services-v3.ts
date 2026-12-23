export type ServiceFamily = "validation" | "engineering" | "digital";

export interface ServiceCategory {
  id: string;
  number: string;
  slug: string;
  href: string;
  family: ServiceFamily;
  familyLabel: string;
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

export const PRIMARY_SERVICES: ServiceCategory[] = [
  {
    id: "validation-qualification",
    number: "01",
    slug: "validation-qualification",
    href: "/services/validation-qualification",
    family: "validation",
    familyLabel: "Validation & Qualification",
    title: "Validation and Qualification Services",
    shortTitle: "Validation & Qualification",
    tagline: "Supporting Documented, Reliable & Compliant Operations",
    summary:
      "Risk-based pharmaceutical validation and qualification programs establishing documented evidence that facilities, utilities, equipment, processes, and computerized systems perform consistently.",
    heroImage: "/assets/images/v3/validation-overview.svg",
    heroAlt:
      "Illustrative visual: Indian validation engineer checking instrumentation on a sterile stainless steel pharmaceutical skid",
    isIllustrativePeople: true,
    subServices: [
      "Computer System Validation (CSV)",
      "CQV & Equipment Qualification (DQ/IQ/OQ/PQ)",
      "HVAC & Cleanroom Validation",
      "Airflow Visualization (Smoke Study)",
      "Thermal Validation",
      "Temperature Mapping",
      "Compressed Air & Gas Validation",
      "Utility Qualification (PW, WFI, Clean Steam)",
      "Process Validation",
      "Cleaning Validation",
      "Sterilization Validation",
      "Calibration Services",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/computer-system-validation",
      "/services/hvac-cleanroom-validation",
      "/services/temperature-mapping",
    ],
  },
  {
    id: "computer-system-validation",
    number: "01A",
    slug: "computer-system-validation",
    href: "/services/computer-system-validation",
    family: "validation",
    familyLabel: "Validation & Qualification",
    title: "Computer System Validation (CSV)",
    shortTitle: "Computer System Validation",
    tagline: "GAMP 5 Risk-Based Validation for GMP Computerized Systems",
    summary:
      "Lifecycle Computer System Validation for PLC-HMI, SCADA, EMS, BMS, LIMS, QMS, DMS, TMS, and ERP platforms supporting FDA 21 CFR Part 11, EU Annex 11, and ALCOA+ data integrity.",
    heroImage: "/assets/images/v3/csv.svg",
    heroAlt:
      "Illustrative visual: Indian automation engineer reviewing PLC/SCADA telemetry trends in a pharmaceutical control room",
    isIllustrativePeople: true,
    subServices: [
      "CSV Master Plan & Validation Plan",
      "URS, FRS, HDS & SDS Preparation",
      "Risk & Impact Assessment",
      "Functional Risk Assessment",
      "Design Qualification & Configuration Review",
      "IQ, OQ & PQ Protocols",
      "PLC, HMI & SCADA Validation",
      "EMS & BMS Software Validation",
      "ERP, LIMS, QMS, DMS & TMS Validation",
      "Audit Trail Verification",
      "User Access & Security Verification",
      "Backup & Restore Verification",
      "Electronic Records & Electronic Signatures",
      "Data Integrity (ALCOA+)",
      "Deviation Handling",
      "Validation Summary Report",
      "Periodic Review & Revalidation",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/validation-qualification",
      "/services/engineering-it",
      "/services/regulatory-compliance",
    ],
  },
  {
    id: "regulatory-compliance",
    number: "02",
    slug: "regulatory-compliance",
    href: "/services/regulatory-compliance",
    family: "engineering",
    familyLabel: "GMP & Facility Engineering",
    title: "Regulatory and Compliance Consulting",
    shortTitle: "Regulatory & Compliance",
    tagline: "Building Quality Systems with Compliance in Focus",
    summary:
      "Structured GMP quality consulting to establish SOPs, Validation Master Plans, risk assessments, data integrity controls, vendor qualification, and inspection-ready documentation.",
    heroImage: "/assets/images/v3/regulatory-compliance.webp",
    heroAlt:
      "Illustrative visual: Indian QA specialist reviewing bound GMP validation protocols and SOP records",
    isIllustrativePeople: true,
    subServices: [
      "SOP & Protocol Development",
      "Validation Master Plan (VMP)",
      "Risk Assessment",
      "Data Integrity Compliance",
      "Audit Readiness Support",
      "Vendor Qualification",
      "Gap Assessment",
      "QMS Documentation",
      "Training & GMP Workshops",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/validation-qualification",
      "/services/computer-system-validation",
      "/services/commissioning-qualification-validation",
    ],
  },
  {
    id: "turnkey-pharmaceutical-projects",
    number: "03",
    slug: "turnkey-pharmaceutical-projects",
    href: "/services/turnkey-pharmaceutical-projects",
    family: "engineering",
    familyLabel: "GMP & Facility Engineering",
    title: "Turnkey Pharmaceutical Projects",
    shortTitle: "Turnkey Pharma Projects",
    tagline: "From Concept to Commissioning & Qualification Handover",
    summary:
      "Single-point turnkey engineering for compliant pharmaceutical manufacturing facilities—covering GMP layouts, cleanrooms, HVAC, utilities, water systems, SCADA, installation, and qualification.",
    heroImage: "/assets/images/v3/turnkey-pharma.svg",
    heroAlt:
      "Illustrative visual: Indian pharmaceutical engineers inspecting modular cleanroom partitions and stainless piping",
    isIllustrativePeople: true,
    subServices: [
      "Facility Planning & GMP Layout Design",
      "Cleanroom Design & Installation",
      "HVAC System Design & Qualification",
      "Electrical & Instrumentation",
      "Utility & Process Piping",
      "Water System Integration",
      "Automation & SCADA Solutions",
      "Process Equipment Installation",
      "Commissioning & Qualification",
      "Validation Documentation",
      "Regulatory Compliance Support",
    ],
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices"],
    relatedHrefs: [
      "/services/pharmaceutical-equipment",
      "/services/commissioning-qualification-validation",
      "/services/hvac-cleanroom-validation",
    ],
  },
  {
    id: "pharmaceutical-equipment",
    number: "04",
    slug: "pharmaceutical-equipment",
    href: "/services/pharmaceutical-equipment",
    family: "engineering",
    familyLabel: "GMP & Facility Engineering",
    title: "Pharmaceutical Equipment Supply",
    shortTitle: "Pharma Equipment Supply",
    tagline: "Cleanroom Containment & Sanitary Process Equipment",
    summary:
      "Supply and engineering support for cleanroom HVAC/containment units and sanitary stainless steel process vessels, CIP/SIP skids, filtration housings, and piping.",
    heroImage: "/assets/images/v3/equipment-supply.svg",
    heroAlt:
      "Illustrative visual: Polished sanitary SS316L pharmaceutical process vessels and pass-through cleanroom equipment",
    isIllustrativePeople: false,
    subServices: [
      "Air Handling Units (AHU)",
      "Dynamic Pass Boxes & Static Pass Boxes",
      "Laminar Air Flow (LAF) & Reverse Laminar Air Flow (RLAF)",
      "Biosafety Cabinets (BSC)",
      "Air Showers & Terminal HEPA Modules",
      "Cleanroom Panels & Accessories",
      "Sterile Vessels, Tanks & Mixing/Storage Vessels",
      "CIP & SIP Systems",
      "Pressure, Filtration & Transfer Systems",
      "Stainless Steel Fabrication & Piping",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/turnkey-pharmaceutical-projects",
      "/services/commissioning-qualification-validation",
      "/services/hvac-cleanroom-validation",
    ],
  },
  {
    id: "engineering-it",
    number: "05",
    slug: "engineering-it",
    href: "/services/engineering-it",
    family: "engineering",
    familyLabel: "GMP & Facility Engineering",
    title: "Engineering and IT Solutions",
    shortTitle: "Engineering & IT Solutions",
    tagline: "Integrated Plant Utilities, Automation & Regulated IT",
    summary:
      "Plant compressed air & gas infrastructure, SCADA/automation, GxP networking, server backup architecture, Environmental Monitoring Systems (EMS), and calibration support.",
    heroImage: "/assets/images/v3/engineering-it.svg",
    heroAlt:
      "Illustrative visual: Indian industrial engineer working inside a clean pharmaceutical automation and IT control room",
    isIllustrativePeople: true,
    subServices: [
      "Compressed Air & Gas Systems",
      "SCADA & Automation",
      "IT Infrastructure & Networking",
      "Server & Data Backup Solutions",
      "Environmental Monitoring Systems (EMS)",
      "Calibration & Maintenance Support",
    ],
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices"],
    relatedHrefs: [
      "/services/calibration",
      "/services/computer-system-validation",
      "/services/compressed-air-gas-validation",
    ],
  },
  {
    id: "interior-workspace",
    number: "06",
    slug: "interior-workspace",
    href: "/services/interior-workspace",
    family: "engineering",
    familyLabel: "GMP & Facility Engineering",
    title: "Interior Design and Workspace Solutions",
    shortTitle: "Interior & Workspace Design",
    tagline: "Functional, Aesthetic & Compliance-Focused Facilities",
    summary:
      "Turnkey interior architecture and execution for pharmaceutical corporate offices, modular workstations, executive cabins, conference rooms, and analytical/QC laboratories.",
    heroImage: "/assets/images/v3/interior-workspace.svg",
    heroAlt:
      "Illustrative visual: Contemporary Indian pharmaceutical corporate office and glass-partitioned QC laboratory interior",
    isIllustrativePeople: false,
    subServices: [
      "Corporate Office Interior Design",
      "Modular Workstations",
      "Executive Cabins",
      "Conference Rooms",
      "Reception & Lounge Areas",
      "Laboratory & QC Room Design",
      "Turnkey Interior Execution",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/turnkey-pharmaceutical-projects",
      "/services/epoxy-flooring-waterproofing",
      "/request-quote",
    ],
  },
  {
    id: "epoxy-flooring-waterproofing",
    number: "07",
    slug: "epoxy-flooring-waterproofing",
    href: "/services/epoxy-flooring-waterproofing",
    family: "engineering",
    familyLabel: "GMP & Facility Engineering",
    title: "Epoxy Flooring and Waterproofing Solutions",
    shortTitle: "Epoxy Flooring & Waterproofing",
    tagline: "Seamless Cleanroom Floors & Protected Industrial Structures",
    summary:
      "Heavy-duty 4 mm cleanroom and industrial epoxy flooring, warehouse/parking coatings, and terrace/roof/basement waterproofing executed with thorough mechanical surface preparation.",
    heroImage: "/assets/images/v3/epoxy-waterproofing.svg",
    heroAlt:
      "Illustrative visual: Seamless glossy grey industrial epoxy floor inside a clean Indian pharmaceutical warehouse",
    isIllustrativePeople: false,
    subServices: [
      "Epoxy Flooring (4 mm / Heavy Duty)",
      "Sika, BASF & Fosroc Product Solutions",
      "Cleanroom & Industrial Floors",
      "Warehouse & Parking Area Flooring",
      "Waterproofing for Roofs, Terraces & Basements",
      "Surface Preparation & Professional Execution",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/turnkey-pharmaceutical-projects",
      "/services/interior-workspace",
      "/services/hvac-cleanroom-validation",
    ],
  },
  {
    id: "pharmaceutical-software",
    number: "08",
    slug: "pharmaceutical-software",
    href: "/services/pharmaceutical-software",
    family: "digital",
    familyLabel: "Digital & Business Solutions",
    title: "Pharmaceutical Software Solutions",
    shortTitle: "Pharma Software (DMS/QMS/TMS)",
    tagline: "Digital Workflow Architecture for GMP Efficiency",
    summary:
      "Configurable Document Management (DMS), Quality Management (QMS), and Training Management (TMS) solution concepts designed around 21 CFR Part 11 data integrity support.",
    heroImage: "/assets/images/v3/pharma-software.svg",
    heroAlt:
      "Illustrative visual: Indian QA specialist reviewing a pharmaceutical document and quality workflow dashboard concept",
    isIllustrativePeople: true,
    subServices: [
      "Document Management System (DMS)",
      "Quality Management System (QMS)",
      "Training Management System (TMS)",
      "21 CFR Part 11 Compliance Support",
      "Electronic Approval Workflows & Audit Trails",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/computer-system-validation",
      "/services/regulatory-compliance",
      "/services/engineering-it",
    ],
  },
  {
    id: "digital-marketing",
    number: "09",
    slug: "digital-marketing",
    href: "/services/digital-marketing",
    family: "digital",
    familyLabel: "Digital & Business Solutions",
    title: "Digital Marketing and Branding Solutions",
    shortTitle: "Digital Marketing & Branding",
    tagline: "Credible Digital Presence for Healthcare & Life Sciences",
    summary:
      "Corporate website design & development, technical SEO, social media management, Google Ads campaigns, and corporate branding for pharmaceutical and healthcare organizations.",
    heroImage: "/assets/images/v3/digital-marketing.svg",
    heroAlt:
      "Illustrative visual: Indian creative and digital strategy team planning a healthcare corporate brand campaign",
    isIllustrativePeople: true,
    subServices: [
      "Website Design & Development",
      "Search Engine Optimization (SEO)",
      "Social Media Management",
      "Google Ads & Online Campaigns",
      "Corporate Branding",
    ],
    industries: [
      "Pharmaceuticals",
      "Biotechnology",
      "Medical Devices",
      "Hospitals & Healthcare",
    ],
    relatedHrefs: [
      "/services/pharmaceutical-software",
      "/services/interior-workspace",
      "/request-quote",
    ],
  },
];

export const TURNKEY_LIFECYCLE = [
  { step: "01", title: "Concept", detail: "Operational goals, product flow, and capacity requirements." },
  { step: "02", title: "Planning", detail: "Site master planning, GMP zoning, and regulatory alignment." },
  { step: "03", title: "Design", detail: "Cleanroom classification layouts and HVAC/utility schematics." },
  { step: "04", title: "Engineering", detail: "Detailed MEP, instrumentation, automation, and SS piping design." },
  { step: "05", title: "Installation", detail: "Cleanroom panels, process equipment, utilities, and SCADA setup." },
  { step: "06", title: "Commissioning", detail: "FAT/SAT checks, HVAC balancing, and pre-qualification readiness." },
  { step: "07", title: "Qualification", detail: "Structured DQ, IQ, OQ, and PQ protocol execution." },
  { step: "08", title: "Documentation", detail: "Traceable, inspection-ready handover dossiers and SOP alignment." },
] as const;

export interface EquipmentItem {
  id: string;
  name: string;
  category: "Cleanroom Equipment" | "Process Equipment";
  image: string;
  alt: string;
  description: string;
  applications: string[];
}

export const EQUIPMENT_CATALOGUE: EquipmentItem[] = [
  // Cleanroom Equipment (9)
  {
    id: "ahu",
    name: "Air Handling Units (AHU)",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-ahu.svg",
    alt: "Illustrative visual: Modular pharmaceutical cleanroom Air Handling Unit (AHU) in an Indian GMP plant room",
    description:
      "Modular cleanroom Air Handling Units engineered to regulate temperature, relative humidity, air changes, and staged particulate filtration in classified pharmaceutical suites.",
    applications: ["Cleanroom HVAC Zoning", "Sterile & Non-Sterile Suites", "Positive/Negative Pressure Control"],
  },
  {
    id: "dynamic-pass-boxes",
    name: "Dynamic Pass Boxes",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-dynamic-pass-box.svg",
    alt: "Illustrative visual: Brushed stainless steel Dynamic Pass Box mounted flush in a cleanroom wall",
    description:
      "HEPA-filtered, interlocked material transfer chambers designed to minimize cross-contamination when transferring supplies between areas of differing cleanroom grades.",
    applications: ["Classified Material Transfer", "ISO Class Transitions", "Sterile Core Support"],
  },
  {
    id: "static-pass-boxes",
    name: "Static Pass Boxes",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-static-pass-box.svg",
    alt: "Illustrative visual: Stainless steel Static Pass Box with double interlocked glass doors",
    description:
      "Interlocked stainless steel pass-through hatches supporting controlled transfer of materials between equal-classification rooms without personnel movement.",
    applications: ["Equal-Grade Room Transfers", "QC Sample Pass-Through", "Packaging Line Support"],
  },
  {
    id: "laminar-air-flow",
    name: "Laminar Air Flow (LAF)",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-laf.svg",
    alt: "Illustrative visual: Vertical Laminar Air Flow workstation cabinet inside a pharmaceutical suite",
    description:
      "Unidirectional HEPA-filtered airflow workstations delivering clean localized zones for aseptic handling, microbiology preparation, and product protection.",
    applications: ["Aseptic Handling", "Microbiology Media Prep", "Sterility Testing Support"],
  },
  {
    id: "reverse-laminar-air-flow",
    name: "Reverse Laminar Air Flow (RLAF)",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-rlaf.svg",
    alt: "Illustrative visual: Pharmaceutical Reverse Laminar Air Flow powder sampling and dispensing booth",
    description:
      "Downflow containment booths designed for raw material sampling and dispensing, protecting operators and surrounding corridors from airborne powder exposure.",
    applications: ["API Dispensing & Weighing", "Raw Material Sampling", "Potent Powder Containment"],
  },
  {
    id: "biosafety-cabinets",
    name: "Biosafety Cabinets (BSC)",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-bsc.svg",
    alt: "Illustrative visual: Class II Biosafety Cabinet in a modern Indian biotechnology laboratory",
    description:
      "Containment cabinets providing personnel, product, and environmental protection during biological research, cell culture, and microbiological operations.",
    applications: ["Biotech Cell Culture", "Microbiology QC Labs", "Hospital & Research Suites"],
  },
  {
    id: "air-showers",
    name: "Air Showers",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-air-shower.svg",
    alt: "Illustrative visual: Stainless steel cleanroom Air Shower tunnel with interlocked glazed doors",
    description:
      "Self-contained interlocked entry chambers equipped with high-velocity HEPA-filtered air jets to remove surface particulates from personnel prior to cleanroom entry.",
    applications: ["Cleanroom Gowning Exits", "Sterile Corridor Entries", "Medical Device Assembly"],
  },
  {
    id: "terminal-hepa-modules",
    name: "Terminal HEPA Modules",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-hepa-modules.svg",
    alt: "Illustrative visual: Cleanroom ceiling Terminal HEPA Filter modules with stainless diffusers",
    description:
      "Ceiling-mounted terminal HEPA housing modules with aerosol injection and pressure drop test ports for final-stage cleanroom air distribution and integrity testing.",
    applications: ["Cleanroom Ceiling Grids", "DOP / PAO Integrity Testing", "Classified Production Areas"],
  },
  {
    id: "cleanroom-panels-accessories",
    name: "Cleanroom Panels and Accessories",
    category: "Cleanroom Equipment",
    image: "/assets/images/v3/eq-cleanroom-panels.svg",
    alt: "Illustrative visual: Modular GMP cleanroom wall panels with flush double-glazed windows and coving",
    description:
      "Modular insulated wall and ceiling panels, flush vision windows, cleanroom doors, and coved aluminum profiles supporting smooth, cleanable GMP room envelopes.",
    applications: ["Modular Cleanroom Envelopes", "Flush Observation Corridors", "HVAC-Sealed Partitions"],
  },
  // Process Equipment (6)
  {
    id: "sterile-vessels-tanks",
    name: "Sterile Vessels and Tanks",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-sterile-vessels.svg",
    alt: "Illustrative visual: Mirror-polished SS316L pharmaceutical sterile vessels in a cleanroom suite",
    description:
      "Sanitary stainless steel process vessels engineered for aseptic formulation, holding, and sterile pharmaceutical manufacturing environments.",
    applications: ["Sterile Formulation Suites", "Injectable Holding Tanks", "Aseptic Processing"],
  },
  {
    id: "cip-sip-systems",
    name: "CIP and SIP Systems",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-cip-sip.svg",
    alt: "Illustrative visual: Automated sanitary stainless steel CIP and SIP skid with diaphragm valves",
    description:
      "Automated Clean-in-Place and Steam-in-Place skids supporting repeatable sanitary cleaning and sterilization of closed process vessels and transfer lines.",
    applications: ["Automated Vessel Cleaning", "Clean Steam Sterilization", "Closed-Loop Sanitization"],
  },
  {
    id: "mixing-storage-vessels",
    name: "Mixing and Storage Vessels",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-mixing-vessels.svg",
    alt: "Illustrative visual: Pharmaceutical stainless steel mixing and storage tanks with agitator drives",
    description:
      "Sanitary agitated mixing and buffer storage tanks suited for liquid oral, topical, biotech media, and purified water storage applications.",
    applications: ["Batch Compounding", "Buffer & Media Storage", "Liquid Dosage Manufacturing"],
  },
  {
    id: "pressure-filtration-vessels",
    name: "Pressure and Filtration Vessels",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-filtration-vessels.svg",
    alt: "Illustrative visual: Sanitary stainless steel pressure and membrane filtration vessel housing skid",
    description:
      "Sanitary pressure vessels and multi-round filter housings supporting sterile filtration, bioburden reduction, and pressurized product transfer.",
    applications: ["Sterile Membrane Filtration", "Clarification Skids", "Pressurized Fluid Transfer"],
  },
  {
    id: "transfer-systems",
    name: "Transfer Systems",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-transfer-systems.svg",
    alt: "Illustrative visual: Sanitary pharmaceutical fluid transfer pump skid with tri-clamp manifold",
    description:
      "Hygienic fluid and powder transfer assemblies designed for closed, contamination-controlled movement between process stages and filling lines.",
    applications: ["Sanitary Pump Skids", "Aseptic Line Transfers", "Formulation-to-Filling"],
  },
  {
    id: "ss-fabrication-piping",
    name: "Stainless Steel Fabrication and Piping",
    category: "Process Equipment",
    image: "/assets/images/v3/eq-ss-piping.svg",
    alt: "Illustrative visual: Orbital-welded sanitary stainless steel PW/WFI distribution piping loop",
    description:
      "Custom sanitary stainless steel fabrication and orbital-welded process/utility piping loops supporting PW, WFI, clean steam, and product distribution.",
    applications: ["PW / WFI Distribution Loops", "Clean Steam & Gas Lines", "Custom GMP SS Fabrication"],
  },
];

export const VALIDATION_DIVISIONS = [
  {
    id: "airflow-visualization",
    title: "Airflow Visualization (Smoke Studies / AFVS)",
    featured: true,
    href: "/services/airflow-visualization",
    summary:
      "Static and dynamic airflow visualization studies demonstrating unidirectional protection, turbulence avoidance, and dead-zone checks across cleanrooms, LAF benches, RABS, and critical fill points.",
  },
  {
    id: "hvac-cleanroom-validation",
    title: "HVAC and Cleanroom Validation",
    featured: true,
    href: "/services/hvac-cleanroom-validation",
    summary:
      "HVAC and cleanroom qualification evaluating airflow velocity, ACH, differential pressure balancing, PAO/DOP HEPA integrity, non-viable particle classification, recovery, and temp/RH control.",
  },
  {
    id: "csv",
    title: "Computer System Validation (CSV)",
    featured: true,
    href: "/services/computer-system-validation",
    summary:
      "GAMP 5 risk-based validation for PLC-HMI, SCADA, EMS, BMS, LIMS, QMS, DMS, TMS, and ERP systems supporting 21 CFR Part 11, EU Annex 11, and ALCOA+ compliance.",
  },
  {
    id: "temperature-mapping",
    title: "Temperature Mapping",
    featured: true,
    href: "/services/temperature-mapping",
    summary:
      "Multi-point spatial temperature distribution studies across pharmaceutical warehouses, cold rooms, refrigerators, freezers, and controlled storage areas to identify hot and cold spots.",
  },
  {
    id: "thermal-validation",
    title: "Thermal Validation",
    featured: true,
    href: "/services/thermal-validation",
    summary:
      "Heat distribution and penetration studies for autoclaves, dry heat sterilizers, ovens, stability chambers, and thermal process equipment against approved cycle parameters.",
  },
  {
    id: "compressed-air-gas-validation",
    title: "Compressed Air and Gas Validation",
    featured: true,
    href: "/services/compressed-air-gas-validation",
    summary:
      "Point-of-use assessment of compressed air and process gases evaluating particulate matter, moisture/dew point, oil aerosol/vapor, and microbiological quality against defined limits.",
  },
  {
    id: "commissioning-qualification-validation",
    title: "CQV & Equipment Qualification (IQ/OQ/PQ)",
    featured: false,
    href: "/services/commissioning-qualification-validation",
    summary:
      "Commissioning, Design Qualification (DQ), Installation Qualification (IQ), Operational Qualification (OQ), and Performance Qualification (PQ) for GMP process and laboratory equipment.",
  },
  {
    id: "utility-qualification",
    title: "Utility Qualification",
    featured: false,
    href: "/services/utility-qualification",
    summary:
      "Qualification of critical pharmaceutical utilities including Purified Water (PW), Water for Injection (WFI), clean steam distribution, and point-of-use utility loops.",
  },
  {
    id: "process-validation",
    title: "Process Validation",
    featured: false,
    href: "/services/process-validation",
    summary:
      "Documented verification that manufacturing processes consistently meet predefined quality attributes across critical process parameters and batch evaluation.",
  },
  {
    id: "cleaning-validation",
    title: "Cleaning Validation",
    featured: false,
    href: "/services/cleaning-validation",
    summary:
      "Evaluating reproducibility and effectiveness of cleaning procedures via risk assessment, swab/rinse sampling plans, residue limit evaluation, and carryover documentation.",
  },
  {
    id: "sterilization-validation",
    title: "Sterilization Validation",
    featured: false,
    href: "/services/sterilization-validation",
    summary:
      "Protocol documentation, cycle parameter verification, and biological/physical indicator evaluation for autoclaves and SIP sterilization processes.",
  },
  {
    id: "calibration",
    title: "Calibration Services",
    featured: false,
    href: "/services/calibration",
    summary:
      "Instrument calibration support for temperature, humidity, pressure, differential pressure, and process sensors supporting ongoing GMP measurement reliability.",
  },
] as const;

export const CSV_TECHNICAL_SCOPE = [
  "CSV Master Plan & Validation Plan",
  "URS, FRS, HDS & SDS Preparation",
  "Risk & Impact Assessment",
  "Functional Risk Assessment",
  "Design Qualification & Configuration Review",
  "IQ, OQ & PQ Protocols",
  "PLC, HMI & SCADA Validation",
  "EMS & BMS Software Validation",
  "ERP, LIMS, QMS, DMS & TMS Validation",
  "Audit Trail Verification",
  "User Access & Security Verification",
  "Backup & Restore Verification",
  "Electronic Records & Electronic Signatures",
  "Data Integrity (ALCOA+)",
  "Deviation Handling",
  "Validation Summary Report",
  "Periodic Review & Revalidation",
] as const;

export const CSV_SYSTEMS_SUPPORTED = [
  { code: "PLC-HMI", name: "Programmable Logic Controllers & Operator Panels" },
  { code: "SCADA", name: "Supervisory Control & Data Acquisition" },
  { code: "EMS", name: "Environmental Monitoring Systems" },
  { code: "BMS", name: "Building Management Systems" },
  { code: "LIMS", name: "Laboratory Information Management Systems" },
  { code: "QMS", name: "Quality Management Systems" },
  { code: "DMS", name: "Document Management Systems" },
  { code: "TMS", name: "Training Management Systems" },
  { code: "ERP", name: "Enterprise Resource Planning Systems" },
] as const;

export const SOFTWARE_SOLUTIONS = [
  {
    code: "DMS",
    name: "Document Management System",
    summary:
      "Centralized controlled documentation workflow designed to streamline SOP lifecycles, traceable revisions, and role-based access.",
    features: ["SOP Management", "Version Control", "Audit Trails", "Approval Workflow", "Secure Access"],
  },
  {
    code: "QMS",
    name: "Quality Management System",
    summary:
      "Structured quality event tracking supporting timely root-cause investigation, change assessment, and inspection readiness.",
    features: ["CAPA Management", "Deviation Handling", "Change Control", "Audit Management", "Compliance Tracking"],
  },
  {
    code: "TMS",
    name: "Training Management System",
    summary:
      "Role-aligned GMP training management linking SOP revisions, personnel competency assignments, and verifiable training records.",
    features: ["SOP & Training Content Management", "Version Control", "Audit Trails", "Approval Workflow", "Secure Access"],
  },
] as const;
