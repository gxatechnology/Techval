export interface ServiceCategory {
  id: string;
  number: string;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  subServices: string[];
  industries: string[];
  relatedHrefs: string[];
}

export const PRIMARY_SERVICES: ServiceCategory[] = [
  {
    id: "turnkey-pharmaceutical-projects",
    number: "01",
    slug: "turnkey-pharmaceutical-projects",
    href: "/services/turnkey-pharmaceutical-projects",
    title: "Turnkey Pharmaceutical Projects",
    shortTitle: "Turnkey Pharma Projects",
    tagline: "From Concept to Commissioning",
    summary:
      "Complete turnkey solutions for compliant pharmaceutical manufacturing facilities focused on quality, operational efficiency, and regulatory alignment.",
    heroImage: "/assets/services/turnkey-projects.webp",
    heroAlt: "Pharmaceutical project engineer reviewing GMP facility blueprints with 3D cleanroom layout",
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
      "/services/validation-qualification",
      "/services/engineering-it",
    ],
  },
  {
    id: "pharmaceutical-equipment",
    number: "02",
    slug: "pharmaceutical-equipment",
    href: "/services/pharmaceutical-equipment",
    title: "Pharmaceutical Equipment Supply",
    shortTitle: "Pharma Equipment Supply",
    tagline: "High Quality Equipment for GMP Environments",
    summary:
      "Supply and technical support for cleanroom containment equipment and sanitary stainless steel process equipment built for regulated manufacturing.",
    heroImage: "/assets/equipment/sterile-vessels.webp",
    heroAlt: "Mirror-polished SS316L sterile pharmaceutical process vessels in a GMP cleanroom suite",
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
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices", "Hospitals & Healthcare"],
    relatedHrefs: [
      "/services/turnkey-pharmaceutical-projects",
      "/services/validation-qualification",
      "/services/epoxy-flooring-waterproofing",
    ],
  },
  {
    id: "validation-qualification",
    number: "03",
    slug: "validation-qualification",
    href: "/services/validation-qualification",
    title: "Validation and Qualification Services",
    shortTitle: "Validation & Qualification",
    tagline: "Supporting Documented, Reliable & Compliant Operations",
    summary:
      "Comprehensive validation and qualification solutions to establish documented evidence that systems, facilities, utilities, and processes perform as intended.",
    heroImage: "/assets/hero/hero-cleanroom-engineer.webp",
    heroAlt: "Validation engineer inspecting GMP process equipment and instrumentation in a cleanroom",
    subServices: [
      "Computer System Validation (CSV)",
      "Equipment Qualification (IQ/OQ/PQ)",
      "Utility Qualification",
      "Process Validation",
      "Cleaning Validation",
      "HVAC & Cleanroom Validation",
      "Thermal Validation & Temperature Mapping",
      "Airflow Visualization (Smoke Study)",
      "Sterilization Validation",
      "Compressed Air & Gas Validation",
    ],
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices", "Hospitals & Healthcare"],
    relatedHrefs: [
      "/services/computer-system-validation",
      "/services/regulatory-compliance",
      "/services/engineering-it",
    ],
  },
  {
    id: "regulatory-compliance",
    number: "04",
    slug: "regulatory-compliance",
    href: "/services/regulatory-compliance",
    title: "Regulatory and Compliance Consulting",
    shortTitle: "Regulatory & Compliance",
    tagline: "Building Quality Systems with Compliance in Focus",
    summary:
      "Structured consulting support to establish, strengthen, and maintain robust pharmaceutical quality systems and inspection-ready documentation.",
    heroImage: "/assets/services/regulatory-compliance.webp",
    heroAlt: "SOP, Validation, Audit, and Compliance binders organized in a pharmaceutical quality office",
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
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices", "Hospitals & Healthcare"],
    relatedHrefs: [
      "/services/validation-qualification",
      "/services/computer-system-validation",
      "/services/pharmaceutical-software",
    ],
  },
  {
    id: "engineering-it",
    number: "05",
    slug: "engineering-it",
    href: "/services/engineering-it",
    title: "Engineering and IT Solutions",
    shortTitle: "Engineering & IT Solutions",
    tagline: "Integrated Engineering and Digital Infrastructure",
    summary:
      "Critical plant utilities, SCADA automation, validated IT networking, server backup, environmental monitoring, and calibration & maintenance support.",
    heroImage: "/assets/services/engineering-it-scada.webp",
    heroAlt: "Engineers operating SCADA HMI panels and industrial telemetry monitoring infrastructure",
    subServices: [
      "Compressed Air & Gas Systems",
      "SCADA & Automation",
      "IT Infrastructure & Networking",
      "Server & Data Backup Solutions",
      "Environmental Monitoring Systems",
      "Calibration & Maintenance Support",
    ],
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices"],
    relatedHrefs: [
      "/services/computer-system-validation",
      "/services/turnkey-pharmaceutical-projects",
      "/services/pharmaceutical-software",
    ],
  },
  {
    id: "pharmaceutical-software",
    number: "06",
    slug: "pharmaceutical-software",
    href: "/services/pharmaceutical-software",
    title: "Pharmaceutical Software Solutions",
    shortTitle: "Pharma Software (DMS/QMS/TMS)",
    tagline: "Smart Digital Solutions for GMP Compliance & Efficiency",
    summary:
      "Conceptualized Document Management (DMS), Quality Management (QMS), and Training Management (TMS) workflow solutions supporting 21 CFR Part 11 data integrity.",
    heroImage: "/assets/services/pharma-software-dashboard.webp",
    heroAlt: "Pharmaceutical quality and document workflow dashboard concept displayed on a laboratory laptop",
    subServices: [
      "Document Management System (DMS)",
      "Quality Management System (QMS)",
      "Training Management System (TMS)",
      "21 CFR Part 11 Compliance Support",
      "Electronic Approval Workflows & Audit Trails",
    ],
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices", "Hospitals & Healthcare"],
    relatedHrefs: [
      "/services/computer-system-validation",
      "/services/regulatory-compliance",
      "/services/engineering-it",
    ],
  },
  {
    id: "digital-marketing",
    number: "07",
    slug: "digital-marketing",
    href: "/services/digital-marketing",
    title: "Digital Marketing and Branding Solutions",
    shortTitle: "Digital Marketing & Branding",
    tagline: "Building Stronger Digital Presence for Growing Businesses",
    summary:
      "Strategic corporate websites, search engine optimization, social media management, digital campaigns, and branding tailored for pharma and healthcare organizations.",
    heroImage: "/assets/services/digital-marketing.webp",
    heroAlt: "Corporate brand strategy, website design, and digital campaign analytics workstation",
    subServices: [
      "Website Design & Development",
      "Search Engine Optimization (SEO)",
      "Social Media Management",
      "Google Ads & Online Campaigns",
      "Corporate Branding",
    ],
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices", "Hospitals & Healthcare"],
    relatedHrefs: [
      "/services/interior-workspace",
      "/services/pharmaceutical-software",
      "/request-quote",
    ],
  },
  {
    id: "interior-workspace",
    number: "08",
    slug: "interior-workspace",
    href: "/services/interior-workspace",
    title: "Interior Design and Workspace Solutions",
    shortTitle: "Interior & Workspace Design",
    tagline: "Designing Modern, Functional & Compliant Workspaces",
    summary:
      "Efficient, aesthetic, and compliance-focused interior architecture and turnkey execution for corporate offices, QC laboratories, and support areas.",
    heroImage: "/assets/services/interior-qc-lab.webp",
    heroAlt: "Modern glass-partitioned QC laboratory and microbiology workspace corridor",
    subServices: [
      "Corporate Office Interior Design",
      "Modular Workstations",
      "Executive Cabins",
      "Conference Rooms",
      "Reception & Lounge Areas",
      "Laboratory & QC Room Design",
      "Turnkey Interior Execution",
    ],
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices", "Hospitals & Healthcare"],
    relatedHrefs: [
      "/services/turnkey-pharmaceutical-projects",
      "/services/epoxy-flooring-waterproofing",
      "/services/digital-marketing",
    ],
  },
  {
    id: "epoxy-flooring-waterproofing",
    number: "09",
    slug: "epoxy-flooring-waterproofing",
    href: "/services/epoxy-flooring-waterproofing",
    title: "Epoxy Flooring and Waterproofing Solutions",
    shortTitle: "Epoxy Flooring & Waterproofing",
    tagline: "Durable Floors. Protected Spaces.",
    summary:
      "High-performance heavy-duty cleanroom epoxy flooring and industrial waterproofing executed with rigorous surface preparation and proven material systems.",
    heroImage: "/assets/services/epoxy-flooring.webp",
    heroAlt: "Seamless heavy-duty industrial epoxy floor inside a clean pharmaceutical warehouse facility",
    subServices: [
      "Epoxy Flooring (4 mm / Heavy Duty)",
      "Sika, BASF & Fosroc Product Solutions",
      "Cleanroom & Industrial Floors",
      "Warehouse & Parking Area Flooring",
      "Waterproofing for Roofs, Terraces & Basements",
      "Surface Preparation & Professional Execution",
    ],
    industries: ["Pharmaceuticals", "Biotechnology", "Medical Devices", "Hospitals & Healthcare"],
    relatedHrefs: [
      "/services/turnkey-pharmaceutical-projects",
      "/services/interior-workspace",
      "/services/pharmaceutical-equipment",
    ],
  },
];

export const TURNKEY_LIFECYCLE = [
  { step: "01", title: "Concept", detail: "Operational goals, product flow, and capacity requirements." },
  { step: "02", title: "Planning", detail: "Site master planning, zoning, and regulatory alignment." },
  { step: "03", title: "Design", detail: "GMP layouts, cleanroom classifications, and HVAC/utility schematics." },
  { step: "04", title: "Engineering", detail: "Detailed MEP, instrumentation, automation, and SS piping design." },
  { step: "05", title: "Installation", detail: "Cleanroom panels, process equipment, utilities, and SCADA setup." },
  { step: "06", title: "Commissioning", detail: "FAT/SAT checks, balancing, and pre-qualification readiness." },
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
    image: "/assets/equipment/ahu.webp",
    alt: "Pharmaceutical stainless steel modular Air Handling Unit (AHU) in a GMP plant room",
    description:
      "Modular cleanroom Air Handling Units engineered to regulate temperature, relative humidity, air changes, and staged particulate filtration in classified pharmaceutical suites.",
    applications: ["Cleanroom HVAC Zoning", "Sterile & Non-Sterile Suites", "Positive/Negative Pressure Control"],
  },
  {
    id: "dynamic-pass-boxes",
    name: "Dynamic Pass Boxes",
    category: "Cleanroom Equipment",
    image: "/assets/equipment/dynamic-pass-box.webp",
    alt: "Stainless steel Dynamic Pass Box with interlocked glass door and HEPA diffuser",
    description:
      "HEPA-filtered, interlocked material transfer chambers designed to minimize cross-contamination when transferring supplies between areas of differing cleanroom grades.",
    applications: ["Classified Material Transfer", "ISO Class Transitions", "Sterile Core Support"],
  },
  {
    id: "static-pass-boxes",
    name: "Static Pass Boxes",
    category: "Cleanroom Equipment",
    image: "/assets/equipment/static-pass-box.webp",
    alt: "Brushed stainless steel Static Pass Box mounted in a cleanroom partition wall",
    description:
      "Interlocked stainless steel pass-through hatches supporting controlled transfer of materials between equal-classification rooms without personnel movement.",
    applications: ["Equal-Grade Room Transfers", "QC Sample Pass-Through", "Packaging Line Support"],
  },
  {
    id: "laminar-air-flow",
    name: "Laminar Air Flow (LAF)",
    category: "Cleanroom Equipment",
    image: "/assets/equipment/laminar-air-flow.webp",
    alt: "Vertical Laminar Air Flow workstation cabinet inside a pharmaceutical laboratory",
    description:
      "Unidirectional HEPA-filtered airflow workstations delivering clean localized zones for aseptic handling, microbiology preparation, and product protection.",
    applications: ["Aseptic Handling", "Microbiology Media Prep", "Sterility Testing Support"],
  },
  {
    id: "reverse-laminar-air-flow",
    name: "Reverse Laminar Air Flow (RLAF)",
    category: "Cleanroom Equipment",
    image: "/assets/equipment/rlaf.webp",
    alt: "Pharmaceutical Reverse Laminar Air Flow sampling and dispensing booth",
    description:
      "Downflow containment booths designed for raw material sampling and dispensing, protecting operators and surrounding corridors from airborne powder exposure.",
    applications: ["API Dispensing & Weighing", "Raw Material Sampling", "Potent Powder Containment"],
  },
  {
    id: "biosafety-cabinets",
    name: "Biosafety Cabinets (BSC)",
    category: "Cleanroom Equipment",
    image: "/assets/equipment/biosafety-cabinet.webp",
    alt: "Class II Biosafety Cabinet with angled glass sash in a biotechnology lab",
    description:
      "Containment cabinets providing personnel, product, and environmental protection during biological research, cell culture, and microbiological operations.",
    applications: ["Biotech Cell Culture", "Microbiology QC Labs", "Hospital & Research Suites"],
  },
  {
    id: "air-showers",
    name: "Air Showers",
    category: "Cleanroom Equipment",
    image: "/assets/equipment/air-shower.webp",
    alt: "Stainless steel pharmaceutical cleanroom Air Shower tunnel with interlocked glazed doors",
    description:
      "Self-contained interlocked entry chambers equipped with high-velocity HEPA-filtered air jets to remove surface particulates from personnel prior to cleanroom entry.",
    applications: ["Cleanroom Gowning Exits", "Sterile Corridor Entries", "Medical Device Assembly"],
  },
  {
    id: "terminal-hepa-modules",
    name: "Terminal HEPA Modules",
    category: "Cleanroom Equipment",
    image: "/assets/equipment/hepa-modules.webp",
    alt: "Cleanroom ceiling Terminal HEPA Filter modules with stainless steel swirl diffusers",
    description:
      "Ceiling-mounted terminal HEPA housing modules with aerosol injection and pressure drop test ports for final-stage cleanroom air distribution and integrity testing.",
    applications: ["Cleanroom Ceiling Grids", "DOP / PAO Integrity Testing", "Classified Production Areas"],
  },
  {
    id: "cleanroom-panels-accessories",
    name: "Cleanroom Panels and Accessories",
    category: "Cleanroom Equipment",
    image: "/assets/equipment/cleanroom-panels.webp",
    alt: "Modular GMP cleanroom wall panels with flush double-glazed vision windows",
    description:
      "Modular insulated wall and ceiling panels, flush vision windows, cleanroom doors, and coved aluminum profiles supporting smooth, cleanable GMP room envelopes.",
    applications: ["Modular Cleanroom Envelopes", "Flush Observation Corridors", "HVAC-Sealed Partitions"],
  },
  // Process Equipment (6)
  {
    id: "sterile-vessels-tanks",
    name: "Sterile Vessels and Tanks",
    category: "Process Equipment",
    image: "/assets/equipment/sterile-vessels.webp",
    alt: "Mirror-polished SS316L pharmaceutical sterile vessels and tanks in a GMP suite",
    description:
      "Sanitary stainless steel process vessels engineered for aseptic formulation, holding, and sterile pharmaceutical manufacturing environments.",
    applications: ["Sterile Formulation Suites", "Injectable Holding Tanks", "Aseptic Processing"],
  },
  {
    id: "cip-sip-systems",
    name: "CIP and SIP Systems",
    category: "Process Equipment",
    image: "/assets/equipment/cip-sip-system.webp",
    alt: "Automated stainless steel CIP and SIP skid with sanitary valves and HMI control",
    description:
      "Automated Clean-in-Place and Steam-in-Place skids supporting repeatable sanitary cleaning and sterilization of closed process vessels and transfer lines.",
    applications: ["Automated Vessel Cleaning", "Clean Steam Sterilization", "Closed-Loop Sanitization"],
  },
  {
    id: "mixing-storage-vessels",
    name: "Mixing and Storage Vessels",
    category: "Process Equipment",
    image: "/assets/equipment/mixing-storage-vessels.webp",
    alt: "Pharmaceutical stainless steel mixing and storage vessels with sanitary agitator drives",
    description:
      "Sanitary agitated mixing and buffer storage tanks suited for liquid oral, topical, biotech media, and purified water storage applications.",
    applications: ["Batch Compounding", "Buffer & Media Storage", "Liquid Dosage Manufacturing"],
  },
  {
    id: "pressure-filtration-vessels",
    name: "Pressure and Filtration Vessels",
    category: "Process Equipment",
    image: "/assets/equipment/pressure-filtration-vessels.webp",
    alt: "Sanitary stainless steel pressure and membrane filtration vessel housing skid",
    description:
      "Sanitary pressure vessels and multi-round filter housings supporting sterile filtration, bioburden reduction, and pressurized product transfer.",
    applications: ["Sterile Membrane Filtration", "Clarification Skids", "Pressurized Fluid Transfer"],
  },
  {
    id: "transfer-systems",
    name: "Transfer Systems",
    category: "Process Equipment",
    image: "/assets/equipment/transfer-systems.webp",
    alt: "Pharmaceutical sanitary fluid transfer system and stainless steel transfer assembly",
    description:
      "Hygienic fluid and powder transfer assemblies designed for closed, contamination-controlled movement between process stages and filling lines.",
    applications: ["Sanitary Pump Skids", "Aseptic Line Transfers", "Formulation-to-Filling"],
  },
  {
    id: "ss-fabrication-piping",
    name: "Stainless Steel Fabrication and Piping",
    category: "Process Equipment",
    image: "/assets/equipment/ss-fabrication-piping.webp",
    alt: "Orbital-welded sanitary stainless steel process piping distribution loop",
    description:
      "Custom sanitary stainless steel fabrication and orbital-welded process/utility piping loops supporting PW, WFI, clean steam, and product distribution.",
    applications: ["PW / WFI Distribution Loops", "Clean Steam & Gas Lines", "Custom GMP SS Fabrication"],
  },
];

export const VALIDATION_DIVISIONS = [
  {
    id: "csv",
    title: "Computer System Validation (CSV)",
    featured: true,
    href: "/services/computer-system-validation",
    summary:
      "GAMP 5 risk-based validation for computerized systems used in GMP-regulated environments, supporting 21 CFR Part 11, EU Annex 11, WHO-GMP, US FDA, and Data Integrity alignment.",
  },
  {
    id: "equipment-qualification",
    title: "Equipment Qualification (IQ/OQ/PQ)",
    featured: false,
    summary:
      "Installation Qualification (IQ), Operational Qualification (OQ), and Performance Qualification (PQ) verifying installation against approved specifications, functional operation, and performance under defined conditions.",
  },
  {
    id: "utility-qualification",
    title: "Utility Qualification",
    featured: false,
    summary:
      "Qualification of pharmaceutical utilities including Purified Water (PW), Water for Injection (WFI), clean steam, and critical process utilities—covering design review, operational testing, and sampling documentation.",
  },
  {
    id: "process-validation",
    title: "Process Validation",
    featured: false,
    summary:
      "Documented evidence that manufacturing processes consistently meet predetermined quality attributes through risk assessment, protocol execution, critical process parameter evaluation, and batch data review.",
  },
  {
    id: "cleaning-validation",
    title: "Cleaning Validation",
    featured: false,
    summary:
      "Evaluating effectiveness and reproducibility of equipment cleaning procedures through risk assessment, sampling method selection, residue acceptance limits, and analytical result documentation.",
  },
  {
    id: "hvac-cleanroom-validation",
    title: "HVAC and Cleanroom Validation",
    featured: false,
    summary:
      "Qualifying HVAC systems and classified cleanrooms against environmental criteria including airflow velocity, room pressure differentials, HEPA integrity, temperature, and humidity monitoring.",
  },
  {
    id: "thermal-temperature-mapping",
    title: "Thermal Validation and Temperature Mapping",
    featured: false,
    summary:
      "Temperature distribution studies identifying hot and cold spots across controlled storage warehouses, cold rooms, refrigerators, freezers, and stability chambers against defined acceptance limits.",
  },
  {
    id: "airflow-visualization",
    title: "Airflow Visualization (Smoke Study)",
    featured: false,
    summary:
      "Visual airflow studies demonstrating unidirectional airflow patterns in cleanrooms and critical processing zones to identify turbulence or stagnant zones under operating conditions.",
  },
  {
    id: "sterilization-validation",
    title: "Sterilization Validation",
    featured: false,
    summary:
      "Protocol documentation, cycle parameter verification, and biological/physical indicator evaluation for autoclaves, SIP circuits, and sterilization equipment to demonstrate process effectiveness.",
  },
  {
    id: "compressed-air-gas-validation",
    title: "Compressed Air and Gas Validation",
    featured: false,
    summary:
      "Qualification and quality assessment of compressed air and process gases, evaluating particulate matter, moisture/dew point, oil vapor, and microbiological quality at point-of-use locations.",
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
    features: [
      "SOP Management",
      "Version Control",
      "Audit Trails",
      "Approval Workflow",
      "Secure Access",
    ],
  },
  {
    code: "QMS",
    name: "Quality Management System",
    summary:
      "Structured quality event tracking supporting timely root-cause investigation, change assessment, and inspection readiness.",
    features: [
      "CAPA Management",
      "Deviation Handling",
      "Change Control",
      "Audit Management",
      "Compliance Tracking",
    ],
  },
  {
    code: "TMS",
    name: "Training Management System",
    summary:
      "Role-aligned GMP training management linking SOP revisions, personnel competency assignments, and verifiable training records.",
    features: [
      "SOP & Training Content Management",
      "Version Control",
      "Audit Trails",
      "Approval Workflow",
      "Secure Access",
    ],
  },
] as const;
