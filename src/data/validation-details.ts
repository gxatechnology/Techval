import type { FaqItem } from "@/components/ServicePageShell";

export interface SpecializedValidationConfig {
  slug: string;
  href: string;
  badgeCode: string;
  title: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  supportingImage: string;
  supportingAlt: string;
  isIllustrativePeople: boolean;
  diagramType:
    | "pressure-cascade"
    | "logger-grid"
    | "cqv-vmodel"
    | "gas-sampling"
    | "utility-loop"
    | "thermal-cycle";
  whatAndWhy: string[];
  scopeAndParameters: string[];
  supportedSystemsAndAreas: string[];
  workflowSteps: { step: string; title: string; detail: string }[];
  inputsRequired: string[];
  deliverablesOutputs: string[];
  applicableStandards: { code: string; note: string }[];
  faqs: FaqItem[];
  relatedHrefs: string[];
}

export const SPECIALIZED_VALIDATION_PAGES: Record<string, SpecializedValidationConfig> = {
  "airflow-visualization": {
    slug: "airflow-visualization",
    href: "/services/airflow-visualization",
    badgeCode: "AFVS • SMOKE STUDY",
    title: "Airflow Visualization Studies (AFVS)",
    tagline: "Visualizing Airflow. Ensuring First-Air Product Protection.",
    metaTitle: "Airflow Visualization Studies (AFVS / Smoke Studies) — GMP Cleanrooms",
    metaDescription:
      "Static and dynamic Airflow Visualization Studies (AFVS) in India for Grade A–D cleanrooms, sterile filling lines, RABS, isolators, LAF, BSCs, dispensing booths, and pass boxes.",
    heroImage: "/assets/images/v5/service-afvs.webp",
    heroAlt:
      "Illustrative photograph: Indian cleanroom engineer conducting a controlled unidirectional airflow visualization smoke study at a sterile Grade A workstation",
    supportingImage: "/assets/images/v3/afvs-detail.svg",
    supportingAlt:
      "Conceptual engineering schematic: Unidirectional cleanroom airflow visualization pattern across sterile filling zone",
    isIllustrativePeople: true,
    diagramType: "pressure-cascade",
    whatAndWhy: [
      "Airflow Visualization Studies (AFVS)—commonly called Smoke Studies—provide direct visual proof of air movement direction, unidirectional uniformity, and first-air protection across critical and non-critical cleanroom zones.",
      "Using cleanroom-compatible neutrally buoyant tracer fog, studies evaluate airflow behavior under static (at-rest), dynamic (operational), and worst-case conditions—capturing routine and simulated operator interventions, door openings, and equipment movement across new commissioning, routine requalification, facility modifications, and equipment upgrades.",
    ],
    scopeAndParameters: [
      "Static and Dynamic Smoke Studies (routine & worst-case operational conditions)",
      "Aseptic Process Simulation Support & Operator Intervention Studies",
      "Unidirectional Airflow Verification & First Air Assessment",
      "Airflow Recovery Studies & HVAC Airflow Pattern Evaluation",
      "Identification of turbulence, eddy currents, dead zones, stagnation, and reflux risks",
      "Multi-angle HD videography and photographic documentation synchronized with protocol points",
      "Clear traceable protocols, observation sheets, deviations/CAPA, and audit mitigation support",
    ],
    supportedSystemsAndAreas: [
      "Cleanrooms (Grades A, B, C & D)",
      "Sterile Filling Lines, Vial & Ampoule Filling Machines & PFS Machines",
      "Isolators and RABS (Restricted Access Barrier Systems)",
      "Laminar Air Flow (LAF) Units & Biosafety Cabinets (BSCs)",
      "Sampling Booths, Dispensing Booths & Weighing Booths",
      "Dynamic & Static Pass Boxes and Sterilization / Material Transfer Zones",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Study Planning & Protocol",
        detail: "Identify critical airflow zones, operator interventions, smoke release points, and camera angles.",
      },
      {
        step: "02",
        title: "HVAC Readiness Check",
        detail: "Confirm pressure cascades, diffuser air velocity, and HEPA status prior to tracer release.",
      },
      {
        step: "03",
        title: "Static & Dynamic Capture",
        detail: "Generate cleanroom-safe neutrally buoyant fog during static, intervention, and equipment cycles with multi-angle HD video.",
      },
      {
        step: "04",
        title: "Assessment & Final Report",
        detail: "Compile annotated HD videos, photographic stills, observation sheets, CAPA notes, and signed validation report.",
      },
    ],
    inputsRequired: [
      "Approved room & equipment layout drawings showing filling/open-product zones",
      "Current HVAC qualification status and room differential pressure cascade table",
      "List of routine aseptic/operator interventions and equipment motion scenarios",
    ],
    deliverablesOutputs: [
      "Approved Airflow Visualization Protocol (static, dynamic & intervention matrices)",
      "High-Definition Smoke Study Video Recordings & Photographic Documentation",
      "Detailed Observation Sheets & Airflow Assessment Summary",
      "Deviations, CAPA Recommendations (if applicable) & Final Validation Report",
    ],
    applicableStandards: [
      { code: "EU GMP Annex 1", note: "Unidirectional airflow, first-air protection, and Grade A/B airlock verification." },
      { code: "US FDA Sterile Guidance", note: "In-situ dynamic airflow pattern documentation during aseptic processing." },
      { code: "WHO-GMP & ISO 14644-3", note: "Cleanroom metrology and airflow direction visualization test procedures." },
      { code: "ASTM E3379-25 & CETA CAG-014", note: "Dedicated airflow visualization methodology and smoke study best practices." },
    ],
    faqs: [
      {
        question: "What equipment and areas are covered under Airflow Visualization Studies?",
        answer:
          "Studies cover Grade A–D cleanrooms, sterile filling lines, vial/ampoule and PFS machines, RABS, isolators, LAF units, Biosafety Cabinets, sampling/dispensing/weighing booths, pass boxes, and sterilization/material transfer airlocks.",
      },
      {
        question: "When should an AFVS smoke study be scheduled?",
        answer:
          "AFVS is performed during new facility commissioning, routine periodic requalification, facility layout modifications, or following equipment installations/upgrades affecting airflow geometry.",
      },
    ],
    relatedHrefs: [
      "/services/hvac-cleanroom-validation",
      "/services/commissioning-qualification-validation",
      "/services/turnkey-pharmaceutical-projects",
    ],
  },

  "pure-steam-quality-testing": {
    slug: "pure-steam-quality-testing",
    href: "/services/pure-steam-quality-testing",
    badgeCode: "PSQT • PURE STEAM",
    title: "Pure Steam Quality Testing (PSQT)",
    tagline: "Non-Condensable Gas, Dryness Fraction & Degree of Superheat Verification",
    metaTitle: "Pure Steam Quality Testing (PSQT) — EN 285 & HTM 01-01",
    metaDescription:
      "Pure Steam Quality Testing (PSQT) in India per EN 285 and HTM 2010 / HTM 01-01: Non-Condensable Gas (NCG), Dryness Fraction, and Degree of Superheat for SIP, autoclaves, and pure steam generators.",
    heroImage: "/assets/images/v5/service-psqt.webp",
    heroAlt:
      "Illustrative photograph: Indian utility validation engineer inspecting a stainless steel pure steam quality condenser test kit connected to a clean steam header",
    supportingImage: "/assets/images/v3/eq-cip-sip.svg",
    supportingAlt:
      "Conceptual engineering schematic: Pharmaceutical clean steam and SIP distribution skid",
    isIllustrativePeople: true,
    diagramType: "utility-loop",
    whatAndWhy: [
      "Pure Steam Quality Testing (PSQT) establishes documented physical verification that clean/pure steam feeding sterilizers, autoclaves, and SIP loops contains minimal non-condensable gases, proper moisture saturation (dryness), and safe superheat limits.",
      "Excessive non-condensable gases create insulating air pockets inside porous loads, wet steam increases residual condensate wetting, and excessive superheat prevents rapid latent heat transfer during sterilization cycles. Structured PSQT testing aligns utility performance with EN 285, HTM 2010 / HTM 01-01, EU GMP, WHO-GMP, and FDA expectations.",
    ],
    scopeAndParameters: [
      "Non-Condensable Gas (NCG) Test — evaluating entrained non-condensable gas percentage",
      "Dryness Fraction Test — evaluating saturated steam moisture quality",
      "Degree of Superheat Test — verifying steam expansion temperature stability at point-of-use",
      "Sampling at Pure Steam Generator outlet, distribution header drops, and sterilizer feeds",
      "Protocol preparation, raw observation recording, formal calculations, and CAPA review",
    ],
    supportedSystemsAndAreas: [
      "SIP Systems (Steam-in-Place)",
      "Steam Autoclaves & Sterilizers",
      "Pure Steam Generators & Clean Steam Distribution Systems",
      "Bioreactors & Formulation Vessels",
      "Filling Machines & Lyophilizers (SIP Circuits)",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Header & Point Mapping",
        detail: "Identify pure steam generator output, furthest drops, autoclaves, and SIP tie-in ports.",
      },
      {
        step: "02",
        title: "Condensate & Sampling Setup",
        detail: "Connect sanitary sampling apparatus cleanly under stabilized operating steam pressure.",
      },
      {
        step: "03",
        title: "NCG, Dryness & Superheat Runs",
        detail: "Execute physical steam quality measurements recording raw volumes, masses, and temperatures.",
      },
      {
        step: "04",
        title: "Calculations & Final Dossier",
        detail: "Compile traceable calculation sheets, calibration records, deviations, and signed PSQT report.",
      },
    ],
    inputsRequired: [
      "Pure steam / clean steam distribution P&ID and point-of-use sampling valve list",
      "Operating header pressure, boiler/PSG feedwater status, and trap maintenance status",
      "Target acceptance criteria aligned with EN 285 / HTM 01-01 / site SOPs",
    ],
    deliverablesOutputs: [
      "Approved PSQT Test Protocol & Raw Observation Sheets",
      "Non-Condensable Gas (NCG), Dryness Fraction & Degree of Superheat Calculation Sheets",
      "Reference Instrument Calibration Certificates",
      "Deviations (if any), Corrective Action Recommendations & Final Validation Report",
    ],
    applicableStandards: [
      { code: "EN 285", note: "European standard criteria for steam sterilizers and physical pure steam quality." },
      { code: "HTM 2010 / HTM 01-01", note: "Health Technical Memorandum test methods for NCG, dryness, and superheat." },
      { code: "EU GMP / WHO GMP / FDA", note: "Sterile utility control, SIP sterilization readiness, and ISPE Good Practice alignment." },
    ],
    faqs: [
      {
        question: "What three core physical parameters are evaluated in Pure Steam Quality Testing?",
        answer:
          "PSQT evaluates Non-Condensable Gases (NCG), Dryness Fraction, and Degree of Superheat—verifying reliable latent heat transfer and steam quality prior to or alongside sterilization qualification.",
      },
      {
        question: "Which equipment systems require PSQT?",
        answer:
          "Pure Steam Quality Testing is applied to Pure Steam Generators, Clean Steam distribution headers, Autoclaves, Sterilizers, Steam-in-Place (SIP) systems, Formulation Vessels, Bioreactors, Filling Machines, and Lyophilizers.",
      },
    ],
    relatedHrefs: [
      "/services/thermal-validation",
      "/services/compressed-air-gas-validation",
      "/services/commissioning-qualification-validation",
    ],
  },

  "thermal-validation": {
    slug: "thermal-validation",
    href: "/services/thermal-validation",
    badgeCode: "THERMAL VALIDATION",
    title: "Thermal Validation",
    tagline: "Heat Distribution, Heat Penetration & F₀ Lethality Verification",
    metaTitle: "Thermal Validation Services — Autoclaves, Ovens, Tunnels & Chambers",
    metaDescription:
      "Pharmaceutical thermal validation for steam autoclaves, dry heat sterilizers, depyrogenation tunnels, ovens, stability chambers, incubators, refrigerators, and deep freezers.",
    heroImage: "/assets/images/v5/service-thermal.webp",
    heroAlt:
      "Illustrative photograph: Indian validation specialist inspecting calibrated thermocouple feedthrough leads on a stainless pharmaceutical steam autoclave",
    supportingImage: "/assets/images/v3/eq-sterile-vessels.svg",
    supportingAlt:
      "Conceptual engineering schematic: Sanitary stainless pharmaceutical chamber and vessels prepared for thermal qualification",
    isIllustrativePeople: true,
    diagramType: "thermal-cycle",
    whatAndWhy: [
      "Thermal Validation provides documented scientific evidence that thermal processing, sterilization, and controlled storage chambers achieve reproducible uniformity and target lethality across empty and loaded conditions.",
      "From IQ, OQ, and PQ through empty-chamber distribution, loaded penetration, cold-spot identification, F₀ lethality calculations, and sterilization cycle verification, studies utilize calibrated thermocouples/data loggers and 21 CFR Part 11-aligned analysis records.",
    ],
    scopeAndParameters: [
      "Installation Qualification (IQ), Operational Qualification (OQ) & Performance Qualification (PQ)",
      "Empty Chamber Heat Distribution & Loaded Heat Distribution Studies",
      "Loaded Heat Penetration Studies & Cold Spot Identification",
      "F₀ Lethality Calculation, Lethality Verification & Sterilization Cycle Development",
      "Requalification Studies, Annual Validation & After-Maintenance Revalidation",
      "Door-open recovery, power-loss simulation, and pre/post sensor calibration checks",
    ],
    supportedSystemsAndAreas: [
      "Steam Sterilizers (Autoclaves) & SIP Thermal Process Equipment",
      "Dry Heat Sterilizers, Depyrogenation Tunnels, Dry Heat Ovens & Hot Air Ovens",
      "Stability Chambers, Walk-in Stability Chambers, Environmental & Climatic Chambers",
      "BOD Incubators, Incubators & Water Baths",
      "Refrigerators (2–8°C), Cold Rooms & Freezers (-20°C / -40°C / -80°C Deep Freezers)",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Pre-Study Probe Calibration",
        detail: "Verify thermocouples/data loggers against traceable reference standards across operating range.",
      },
      {
        step: "02",
        title: "Multi-Point Distribution & Penetration",
        detail: "Position probes across chamber geometry corners, exhaust/drain, and worst-case load cores.",
      },
      {
        step: "03",
        title: "Cycle & Lethality Execution",
        detail: "Capture empty, min/max load, recovery, and sterilization cycle runs with high-frequency logging.",
      },
      {
        step: "04",
        title: "Post-Cal, F₀ & Final Report",
        detail: "Perform post-study verification and release profile graphs, F₀ tables, deviations, and VSR.",
      },
    ],
    inputsRequired: [
      "Equipment URS, OEM schematic, cycle recipes, and setpoint tolerances",
      "Approved load patterns (minimum/maximum garment, glassware, liquid, or tray loads)",
      "Biological Indicator (BI) coordination details where sterilization cycle checks apply",
    ],
    deliverablesOutputs: [
      "Validation Protocol, Risk Assessment (if applicable) & Sensor Layout Map",
      "Pre/Post Instrument Calibration Certificates & Raw Secure Data",
      "Graphical Temperature Profiles, Heat Distribution Maps & F₀ Calculation Sheets",
      "Statistical Analysis, Deviations & Investigations & Final Validation Report",
    ],
    applicableStandards: [
      { code: "EU GMP Annex 1 & 15", note: "Sterilization and controlled thermal equipment qualification lifecycle." },
      { code: "US FDA & WHO TRS", note: "Moist heat, dry heat, stability equipment, and thermal validation expectations." },
      { code: "PIC/S, ISPE & 21 CFR Part 11", note: "Electronic logging integrity, audit trails, and cycle verification." },
    ],
    faqs: [
      {
        question: "What range of thermal chambers and cycles are covered?",
        answer:
          "Studies cover steam autoclaves, SIP loops, dry heat ovens/tunnels, stability and climatic chambers, BOD incubators, water baths, 2–8°C refrigerators, and ultra-low freezers down to -80°C—including F₀ lethality and cycle development support.",
      },
      {
        question: "When is After-Maintenance Revalidation required?",
        answer:
          "Following heating element, steam trap, gasket, PLC/sensor, or chamber baffle repairs, targeted distribution/penetration requalification confirms thermal uniformity remains within validated limits.",
      },
    ],
    relatedHrefs: [
      "/services/temperature-mapping",
      "/services/pure-steam-quality-testing",
      "/services/commissioning-qualification-validation",
    ],
  },

  "temperature-mapping": {
    slug: "temperature-mapping",
    href: "/services/temperature-mapping",
    badgeCode: "TEMPERATURE MAPPING",
    title: "Temperature Mapping (Thermal Mapping)",
    tagline: "Ensure Product Quality with Reliable 3D Thermal Mapping Solutions",
    metaTitle: "Warehouse & Cold Room Temperature Mapping Services — WHO TRS 961",
    metaDescription:
      "Multi-point pharmaceutical Temperature Mapping (Thermal Mapping) for warehouses, cold storage, controlled chambers, vaccine storage, blood banks, clinical trial stores, and transport.",
    heroImage: "/assets/images/v5/service-temperature-mapping.webp",
    heroAlt:
      "Illustrative photograph: Indian validation technician placing a wireless calibrated temperature data logger on a cold-storage pharmaceutical warehouse rack",
    supportingImage: "/assets/images/v3/thermal-mapping-detail.svg",
    supportingAlt:
      "Conceptual engineering schematic: Calibrated temperature data loggers positioned across storage racking",
    isIllustrativePeople: true,
    diagramType: "logger-grid",
    whatAndWhy: [
      "Temperature Mapping (Thermal Mapping) evaluates 3D spatial temperature—and relative humidity where scoped—across pharmaceutical storage environments, cold rooms, vaccine/blood bank vaults, laboratory stores, and distribution stages.",
      "Because single-point room sensors miss ceiling thermal stratification, dock-door drafts, diffuser dead zones, and solar-exposed exterior walls, mapping identifies true worst-case hot spots and cold spots to validate compliance and scientifically justify permanent Environmental Monitoring System (EMS) probe locations.",
    ],
    scopeAndParameters: [
      "3D multi-tier data logger grid mapping (top, middle, bottom elevations and structural boundaries)",
      "Empty and loaded storage condition studies over defined evaluation periods",
      "Door-open recovery and power-interruption / excursion challenge studies",
      "Hot Spot, Cold Spot, Mean Kinetic Temperature (MKT) & statistical uniformity evaluation",
      "Seasonal summer/winter re-mapping & continuous monitoring sensor location rationale",
    ],
    supportedSystemsAndAreas: [
      "Ambient & Controlled Warehouses (15–25°C / <25°C / <30°C)",
      "Cold Storage, Cold Rooms (2–8°C) & Freezer Storage Rooms",
      "Controlled Chambers & Manufacturing Areas",
      "Vaccine Storage, Blood Bank Storage & Clinical Trial Material Storage",
      "Laboratory Storage & Pharmaceutical Transportation Qualification",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Spatial Risk Survey",
        detail: "Evaluate racking height, HVAC supply/return vents, dock doors, and ambient heat exposure.",
      },
      {
        step: "02",
        title: "3D Logger Grid Installation",
        detail: "Deploy calibrated data loggers at approved coordinates across top, middle, and lower zones.",
      },
      {
        step: "03",
        title: "Logging & Challenge Tests",
        detail: "Capture steady storage profiles plus door-open and simulated power-loss thermal challenges.",
      },
      {
        step: "04",
        title: "Hot/Cold Spot & MKT Report",
        detail: "Compile statistical analysis, graphical profiles, EMS probe recommendations, and final dossier.",
      },
    ],
    inputsRequired: [
      "Warehouse or storage layout drawings with racking tiers, HVAC vents, and doorways",
      "Defined temperature & humidity acceptance ranges for stored materials",
      "Storage occupancy condition (empty, partial, operational) and seasonal timing",
    ],
    deliverablesOutputs: [
      "Approved Mapping Protocol & 3D Sensor Location Layout Diagram",
      "Calibration Certificates & Tamper-Evident Raw Logger Data Exports",
      "Graphical Temperature Profiles, Hot Spot / Cold Spot & Statistical Evaluation",
      "Deviations (if any), Final Qualification Report & Monitoring Recommendations",
    ],
    applicableStandards: [
      { code: "WHO TRS 961 Annex 9", note: "Model technical guidance for temperature mapping of pharmaceutical storage areas." },
      { code: "WHO / EU / PIC/S GDP", note: "Good Distribution Practice temperature-controlled warehousing and transport." },
      { code: "EU GMP Annex 15 & USP", note: "Controlled storage qualification and Mean Kinetic Temperature evaluation." },
      { code: "ICH Q1A(R2) & ISPE", note: "Climatic/stability storage alignment and good engineering mapping practice." },
    ],
    faqs: [
      {
        question: "What facilities are covered under Temperature Mapping?",
        answer:
          "Studies cover raw/finished warehouses, cold storage rooms, controlled chambers, manufacturing areas, vaccine storage, blood bank rooms, laboratory storage, clinical trial material stores, and transportation routes.",
      },
      {
        question: "How does mapping guide continuous EMS sensor placement?",
        answer:
          "Statistical evaluation pinpoints the warmest and coldest locations within the mapped volume, supplying objective documented justification for permanent monitoring probe placement.",
      },
    ],
    relatedHrefs: [
      "/services/thermal-validation",
      "/services/hvac-cleanroom-validation",
      "/services/commissioning-qualification-validation",
    ],
  },

  "compressed-air-gas-validation": {
    slug: "compressed-air-gas-validation",
    href: "/services/compressed-air-gas-validation",
    badgeCode: "COMPRESSED AIR & GASES",
    title: "Compressed Air & Gases Testing",
    tagline: "Ensuring Clean, Compliant & Contamination-Free Utility Gases",
    metaTitle: "Compressed Air, Nitrogen & Process Gas Testing Services — ISO 8573",
    metaDescription:
      "GMP Compressed Air, Nitrogen (N₂), Oxygen (O₂), Carbon Dioxide (CO₂), CDA, Process Air, Instrument Air & Medical Gases testing: particles, oil aerosol/vapor, dew point & microbial checks.",
    heroImage: "/assets/images/v5/service-compressed-air-gas.webp",
    heroAlt:
      "Illustrative photograph: Indian validation engineer sampling Nitrogen (N2) and Clean Dry Air (CDA) drop valves using a stainless steel clean-gas manifold and meter",
    supportingImage: "/assets/images/v3/compressed-air-detail.svg",
    supportingAlt:
      "Conceptual engineering schematic: Clean point-of-use utility gas quality sampling manifold arrangement",
    isIllustrativePeople: true,
    diagramType: "gas-sampling",
    whatAndWhy: [
      "Compressed air and process gases directly contact sterile formulations, primary packaging, lyophilizers, autoclaves, and granulation streams. Moisture condensation, compressor oil aerosol/vapor, particulate shedding, or microbial contamination introduces critical product risk.",
      "Techval™ Services executes point-of-use gas qualification across Compressed Air, Nitrogen (N₂), Oxygen (O₂), Carbon Dioxide (CO₂), Clean Dry Air (CDA), Process Air, Instrument Air, and Medical Gases aligned with ISO 8573, EU GMP Annex 1, USP, PIC/S, and ISPE guidance.",
    ],
    scopeAndParameters: [
      "Compressed Air Validation (Clean Dry Air CDA, Process Air, Instrument Air)",
      "Nitrogen (N₂) Gas Validation (point-of-use purity, moisture, particulate & microbial)",
      "Oxygen (O₂), Carbon Dioxide (CO₂) & Medical Gases Testing",
      "Particle Contamination (Viable & Non-Viable particulate sizing)",
      "Oil Aerosol & Oil Vapour evaluation against ISO 8573 purity classes",
      "Moisture / Pressure Dew Point verification & Microbiological (viable) air/gas sampling",
    ],
    supportedSystemsAndAreas: [
      "Sterile Production Areas & Clean Utilities Distribution Systems",
      "Filling Machines, Blow-Fill-Seal (BFS) Systems & Packaging Machines",
      "Autoclaves & CIP / SIP Systems",
      "Tablet Compression Machines, Fluid Bed Dryers (FBD) & Granulation Equipment",
      "Nitrogen Blanketing, Sparging & Vial/Ampoule Purging Lines",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "P&ID & Gas Drop Mapping",
        detail: "Identify generation skids, dryers, sterile/HEPA filters, and critical point-of-use drops.",
      },
      {
        step: "02",
        title: "Clean Manifold & Purge Prep",
        detail: "Connect sanitized sampling manifolds at regulated pressure without introducing line moisture.",
      },
      {
        step: "03",
        title: "Multi-Parameter Gas Testing",
        detail: "Evaluate particle counts, oil aerosol/vapor, pressure dew point, and viable/microbial loads.",
      },
      {
        step: "04",
        title: "ISO 8573 Compliance Report",
        detail: "Compile raw printouts, microbial results, calibration certificates, and CAPA summary.",
      },
    ],
    inputsRequired: [
      "Utility gas P&IDs and list of product-contact vs non-contact point-of-use locations",
      "Target ISO 8573 class, USP monograph, or site specification limits",
      "Preventive maintenance and sterile membrane filter change records",
    ],
    deliverablesOutputs: [
      "Approved Test Protocol (if applicable) & Sampling Location Layout",
      "Raw Data Records, ISO 8573 Classification Results & Microbiological Test Summary",
      "Instrument Calibration Certificates & Final Comprehensive Compliance Report",
      "Corrective Action Recommendations (if out-of-specification observed)",
    ],
    applicableStandards: [
      { code: "ISO 8573 Series", note: "Compressed air purity classification for particles, dew point/water, and oil." },
      { code: "EU GMP Annex 1", note: "Sterile product-contact gas filtration and contamination control expectations." },
      { code: "USP, PIC/S & ISPE", note: "Pharmacopeial process/medical gas criteria and sampling methodology." },
    ],
    faqs: [
      {
        question: "Which gases are covered under Compressed Air & Gases Testing?",
        answer:
          "Coverage spans Compressed Air, Nitrogen (N₂), Oxygen (O₂), Carbon Dioxide (CO₂), Clean Dry Air (CDA), Process Air, Instrument Air, and Medical Gases.",
      },
      {
        question: "What test parameters are evaluated at each gas point of use?",
        answer:
          "Each point of use is tested per protocol for Non-Viable Particle Contamination, Oil Aerosol & Oil Vapour, Moisture / Pressure Dew Point, and Viable Microbiological quality against ISO 8573 or site pharmacopeial limits.",
      },
    ],
    relatedHrefs: [
      "/services/pure-steam-quality-testing",
      "/services/hvac-cleanroom-validation",
      "/services/commissioning-qualification-validation",
    ],
  },

  "hvac-cleanroom-validation": {
    slug: "hvac-cleanroom-validation",
    href: "/services/hvac-cleanroom-validation",
    badgeCode: "HVAC VALIDATION",
    title: "HVAC Validation & Qualification",
    tagline: "ISO Class 5–9 Cleanroom Qualification, Filter Integrity & Balancing",
    metaTitle: "HVAC Validation & Qualification Services — ISO 14644 & EU GMP",
    metaDescription:
      "Pharmaceutical HVAC Validation & Qualification (IQ/OQ/PQ): air velocity, ACPH, PAO/DOP HEPA integrity, pressure balancing, particle count, recovery, temp/RH, light & sound.",
    heroImage: "/assets/images/v5/service-hvac.webp",
    heroAlt:
      "Illustrative photograph: Gowned Indian HVAC validation technician measuring airflow velocity beneath a ceiling HEPA swirl diffuser with laser particle counter nearby",
    supportingImage: "/assets/images/v3/hvac-detail.svg",
    supportingAlt:
      "Conceptual engineering schematic: Controlled cleanroom HVAC metrology testing inside a GMP suite",
    isIllustrativePeople: true,
    diagramType: "pressure-cascade",
    whatAndWhy: [
      "HVAC systems establish the cleanroom environmental barriers—air cleanliness class, pressure cascades, air change rates, temperature, and relative humidity—essential for sterile and non-sterile manufacturing.",
      "Techval™ Services executes full HVAC Installation Qualification (IQ), Operational Qualification (OQ), Performance Qualification (PQ), and periodic Requalification across ISO Class 5–9 suites, laboratories, containment cabinets, and AHUs.",
    ],
    scopeAndParameters: [
      "Installation Qualification (IQ), Operational Qualification (OQ) & Performance Qualification (PQ)",
      "Air Velocity Measurement, Air Change Rate (ACPH) & Area Pressure Balancing",
      "HEPA Filter Integrity Test (PAO / DOP aerosol challenge) & Airflow Direction Verification",
      "Non-Viable Airborne Particle Count monitoring (Static and Dynamic states)",
      "Cleanroom Recovery / Clean-up Test, Room Pressurization & Airflow Visualization (Smoke Studies)",
      "Temperature Mapping, Relative Humidity Verification, Light Intensity & Sound/Noise Measurement",
      "Periodic Requalification Studies following modifications or scheduled intervals",
    ],
    supportedSystemsAndAreas: [
      "Cleanrooms (ISO Class 5–9 / Grades A–D), Sterile & Non-Sterile Manufacturing Areas",
      "QC Laboratories, Microbiology Laboratories & Controlled Storage Areas",
      "Sampling Rooms, Dispensing Areas & Weighing Booths",
      "Laminar Airflow (LAF) Units, Reverse Laminar Airflow (RLAF) Units & Biosafety Cabinets (BSC)",
      "Dynamic Pass Boxes, Static Pass Boxes, Air Handling Units (AHUs) & Terminal HEPA Filters",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "AHU & Schematic IQ",
        detail: "Verify duct installation, filter grades, gauge calibration, and AHU mechanical completion.",
      },
      {
        step: "02",
        title: "Airflow, Pressure & PAO Test",
        detail: "Measure supply velocity/ACPH, balance room pressure differentials, and run HEPA integrity scans.",
      },
      {
        step: "03",
        title: "Particle Count, Recovery & Temp/RH",
        detail: "Execute static/dynamic particle counts, clean-up recovery, AFVS smoke, noise, and lux checks.",
      },
      {
        step: "04",
        title: "HVAC Qualification Dossier",
        detail: "Compile raw data printouts, test layout drawings, calibration certificates, and final report.",
      },
    ],
    inputsRequired: [
      "Approved HVAC zoning layout, AHU schematic, filter schedule, and room volumes",
      "Target ISO Class / GMP Grade limits and differential pressure matrix",
      "Static vs dynamic test schedule and BMS/EMS alarm setpoints",
    ],
    deliverablesOutputs: [
      "Validation Protocol, Risk Assessment & Test Layout Drawings",
      "Instrument Calibration Certificates & Raw Data Records",
      "HEPA Integrity, Air Velocity, ACPH, Differential Pressure & Particle Count Reports",
      "Smoke Study Cross-Reference, Deviations/Investigations & Final HVAC Validation Report",
    ],
    applicableStandards: [
      { code: "ISO 14644 Series", note: "Airborne particle classification, testing procedures, and cleanroom metrology." },
      { code: "EU GMP Annex 1 & 15", note: "Sterile grading (A–D), pressure cascades, recovery, and qualification lifecycle." },
      { code: "WHO, PIC/S, FDA, ISPE & ASHRAE", note: "Global pharmaceutical HVAC design and requalification standards." },
    ],
    faqs: [
      {
        question: "Which tests are included in HVAC Validation & Qualification?",
        answer:
          "HVAC qualification includes IQ/OQ/PQ, air velocity, ACPH calculation, PAO/DOP HEPA integrity testing, static and dynamic non-viable particle counts, area pressure balancing, recovery time, temp/RH verification, airflow direction/smoke studies, noise level, and illumination checks.",
      },
      {
        question: "Does HVAC qualification cover containment units like LAF, RLAF, BSC, and Pass Boxes?",
        answer:
          "Yes. Standalone laminar airflow benches, reverse laminar airflow sampling/dispensing booths, biosafety cabinets, dynamic/static pass boxes, AHUs, and terminal HEPA modules are covered within HVAC qualification.",
      },
    ],
    relatedHrefs: [
      "/services/airflow-visualization",
      "/services/temperature-mapping",
      "/services/commissioning-qualification-validation",
    ],
  },

  "commissioning-qualification-validation": {
    slug: "commissioning-qualification-validation",
    href: "/services/commissioning-qualification-validation",
    badgeCode: "CQV • FACILITIES, UTILITIES & EQUIPMENT",
    title: "Commissioning, Qualification & Validation (CQV)",
    tagline: "DQ, FAT/SAT, IQ, OQ & PQ Across Facilities, Utilities, Process & Lab Equipment",
    metaTitle: "CQV Services — Facilities, Clean Utilities, Process & Lab Equipment",
    metaDescription:
      "Commissioning, Qualification & Validation (CQV) for cleanrooms, PW/WFI/Pure Steam/gas utilities, pharma process & containment equipment, QC lab instruments & vent filter integrity.",
    heroImage: "/assets/images/v5/service-cqv.webp",
    heroAlt:
      "Illustrative photograph: Indian validation engineers inspecting a sanitary SS316L pharmaceutical process vessel skid and qualification documentation",
    supportingImage: "/assets/images/v3/equipment-supply.svg",
    supportingAlt:
      "Conceptual engineering schematic: Cleanroom containment and sanitary stainless steel pharmaceutical process equipment",
    isIllustrativePeople: true,
    diagramType: "cqv-vmodel",
    whatAndWhy: [
      "Commissioning, Qualification & Validation (CQV) provides a unified science- and risk-based bridge from engineering installation through GMP operational handover—following ASTM E2500, ISPE Baseline Guides, ICH Q9, EU GMP Annex 15, and GAMP 5.",
      "Our CQV scope integrates four complete asset domains—Facilities, Critical Utilities, Process & Cleanroom Equipment (plus Vent Filter Integrity Testing), and Analytical Laboratory Equipment—from Commissioning Plan and DQ/FAT/SAT through IQ, OQ, PQ, Traceability Matrix, and Final Summary Report.",
    ],
    scopeAndParameters: [
      "Facilities: Cleanrooms, Laboratories, Warehouses & Controlled Storage Areas",
      "Utilities: Purified Water (PW), Water for Injection (WFI), Pure Steam, Compressed Air & Process Gases, Nitrogen, Vacuum, Chilled Water & Boiler Systems",
      "Process Equipment: Reactors, Mixing & Storage Vessels, Manufacturing/Sterile Tanks, CIP & SIP Systems, Autoclaves, Dry Heat Sterilizers, Depyrogenation Tunnels, Ovens, Fluid Bed Dryers, Granulators, Tablet Compression, Coating & Filling Machines",
      "Cleanroom & Containment Coverage: AHUs, LAF, RLAF, Biosafety Cabinets, Dynamic/Static Pass Boxes, Air Showers, Terminal HEPA Modules, Cleanroom Panels & Sanitary SS Piping",
      "Laboratory Equipment: HPLC, GC, UV-Visible Spectrophotometers, FTIR, TOC Analyzers, Stability Chambers, Refrigerators & Freezers",
      "Vent Filter Integrity Testing: Bubble point, diffusion flow, pressure decay & forward flow (EU GMP Annex 1, WHO TRS 961, PDA TR 26)",
    ],
    supportedSystemsAndAreas: [
      "Sterile Injectable, Oral Solid Dosage (OSD), Liquid & API Production Lines",
      "Clean Utility Loops (PW, WFI, Pure Steam, Gases, Vacuum, Chilled Water, Boilers)",
      "Quality Control (QC) Analytical & Microbiology Laboratories",
      "Containment & Cleanroom Equipment Assemblies (integrated with DQ/IQ/OQ/PQ)",
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Commissioning & Validation Plan",
        detail: "Define Risk Assessment, URS review, Design Qualification (DQ), and Traceability Matrix.",
      },
      {
        step: "02",
        title: "FAT / SAT & Installation (IQ)",
        detail: "Verify drawings, P&IDs, MOC/weld logs, electrical/utility hookups, and instrument calibration.",
      },
      {
        step: "03",
        title: "Operational Qualification (OQ)",
        detail: "Test functional controls, interlocks, alarms, vent filter integrity, and operating ranges.",
      },
      {
        step: "04",
        title: "Performance (PQ) & Final VSR",
        detail: "Verify repeatable process/utility performance, close CAPAs, and release Summary Report.",
      },
    ],
    inputsRequired: [
      "Approved URS, OEM GA drawings, P&IDs, electrical schematics & MOC dossiers",
      "Instrument calibration register, weld/passivation logs, and utility availability schedule",
      "Site SOP numbering, quality risk methodology, and deviation/CAPA procedures",
    ],
    deliverablesOutputs: [
      "Commissioning Plan, Validation Plan, Risk Assessment, Design Review & DQ Report",
      "FAT/SAT Review & Signed IQ, OQ, PQ Protocols & Execution Reports",
      "Traceability Matrix, Calibration Certificates & Raw Data Binders",
      "Deviations & CAPA Records & Final CQV Summary Report",
    ],
    applicableStandards: [
      { code: "EU GMP Annex 1 & 15", note: "Qualification and validation lifecycle from URS/DQ through PQ handover." },
      { code: "ASTM E2500 & ISPE Guides", note: "Science- and risk-based specification, verification, and commissioning." },
      { code: "ICH Q9, GAMP 5 & 21 CFR 11", note: "Quality risk management and computerized equipment PLC/HMI integration." },
      { code: "WHO TRS 961 & PDA TR 26", note: "Vent filter integrity testing and critical pharmaceutical utility compliance." },
    ],
    faqs: [
      {
        question: "Are Cleanroom & Process Equipment units covered under CQV rather than a separate sales page?",
        answer:
          "Yes. Cleanroom units (AHUs, LAF, RLAF, BSC, Pass Boxes, Air Showers, Terminal HEPA Modules, Panels) and Process Equipment (Sterile/Mixing/Filtration Vessels, CIP/SIP, Transfer Skids, SS Piping) are integrated directly into our CQV and Turnkey Pharmaceutical Projects scope.",
      },
      {
        question: "Does CQV include Clean Utilities and Analytical Lab Instruments?",
        answer:
          "Yes. CQV covers Purified Water (PW), WFI, Pure Steam, Gases, Nitrogen, Vacuum, Chilled Water, and Boilers alongside QC instruments including HPLC, GC, UV-Vis, FTIR, TOC analyzers, stability chambers, refrigerators, and freezers.",
      },
    ],
    relatedHrefs: [
      "/services/turnkey-pharmaceutical-projects",
      "/services/computer-system-validation",
      "/services/hvac-cleanroom-validation",
    ],
  },
};
