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
  diagramType: "pressure-cascade" | "logger-grid" | "cqv-vmodel" | "gas-sampling" | "utility-loop" | "thermal-cycle";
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
    badgeCode: "AFVS / SMOKE STUDY",
    title: "Airflow Visualization Studies (Smoke Studies)",
    tagline: "Static & Dynamic Airflow Pattern Verification for Critical Clean Zones",
    metaTitle: "Airflow Visualization Studies (AFVS / Smoke Study) — GMP Cleanrooms",
    metaDescription:
      "Static and dynamic Airflow Visualization (Smoke Study) services in India for Grade A/B laminar flow hoods, RABS, isolators, pass boxes, and sterile cleanrooms.",
    heroImage: "/assets/images/v3/airflow-smoke-study.svg",
    heroAlt:
      "Illustrative visual: Cleanroom airflow visualization tracer fog test inside an ISO laminar airflow hood observed by a gowned Indian engineer",
    supportingImage: "/assets/images/v3/afvs-detail.svg",
    supportingAlt:
      "Illustrative visual: Unidirectional cleanroom airflow visualization pattern across stainless filling zone",
    isIllustrativePeople: true,
    diagramType: "pressure-cascade",
    whatAndWhy: [
      "Airflow Visualization Studies (AFVS)—commonly referred to as Smoke Studies—provide direct visual evidence of air movement direction, uniformity, and protection around open-product operations and classified cleanroom boundaries.",
      "Under static (at-rest) and dynamic (operational) conditions, tracer fog testing reveals whether unidirectional airflow sweeps particulates cleanly away from critical surfaces or whether equipment geometry and operator interventions create turbulence, dead zones, or back-streaming.",
    ],
    scopeAndParameters: [
      "Static (at-rest) airflow pattern visualization across critical zones and room interfaces",
      "Dynamic (operational) smoke studies simulating routine aseptic interventions and material transfers",
      "Evaluation of turbulence, eddy currents, dead zones, and potential airflow reflux",
      "Door opening & pressure-cascade directionality checks across airlocks and pass boxes",
      "High-resolution multi-angle video documentation synchronized with protocol test points",
    ],
    supportedSystemsAndAreas: [
      "Grade A / ISO Class 5 Laminar Air Flow (LAF) Workstations",
      "Sterile Filling Lines, Vial & Ampoule Zones, RABS & Isolators",
      "Reverse Laminar Air Flow (RLAF) Sampling & Dispensing Booths",
      "Class II Biosafety Cabinets (BSC)",
      "Dynamic & Static Pass Boxes and Material Airlocks",
      "Grade B, C & D Cleanroom Corridors and Gowning Rooms",
    ],
    workflowSteps: [
      { step: "01", title: "Protocol & Camera Mapping", detail: "Define critical intervention points, smoke release positions, and camera angles." },
      { step: "02", title: "Pre-Study HVAC Check", detail: "Verify HVAC differential pressures, velocities, and HEPA status prior to study." },
      { step: "03", title: "Static & Dynamic Capture", detail: "Execute controlled tracer fog tests at rest and during simulated operator interventions." },
      { step: "04", title: "Review & Final Report", detail: "Evaluate video evidence against acceptance criteria and compile signed AFVS dossier." },
    ],
    inputsRequired: [
      "Approved room layout & equipment placement drawings",
      "Current HVAC qualification status & room pressure cascade table",
      "List of routine aseptic/operational interventions for dynamic scenarios",
    ],
    deliverablesOutputs: [
      "Approved Airflow Visualization Protocol (static & dynamic)",
      "Time-stamped raw & annotated study video recordings",
      "Observation sheets detailing flow direction, dead zones, or turbulence checks",
      "Final AFVS Summary Report with deviation/remediation notes if observed",
    ],
    applicableStandards: [
      { code: "EU GMP Annex 1", note: "Supports visualization of unidirectional airflow and Grade A/B airlock protection." },
      { code: "US FDA Sterile Guidance", note: "In-situ airflow pattern verification under dynamic operational conditions." },
      { code: "ISO 14644-3", note: "Cleanroom metrology and airflow visualization test methods." },
      { code: "WHO-GMP", note: "Sterile and controlled environment contamination control alignment." },
    ],
    faqs: [
      {
        question: "Why are both static and dynamic smoke studies conducted?",
        answer:
          "Static studies verify baseline airflow behavior with equipment at rest, while dynamic studies verify that equipment motion and simulated operator interventions do not disrupt unidirectional protection.",
      },
      {
        question: "Do you provide video recordings as part of the AFVS deliverable?",
        answer:
          "Yes. Traceable video evidence captured from clear angles is compiled alongside observation sheets and the final signed study report.",
      },
    ],
    relatedHrefs: ["/services/hvac-cleanroom-validation", "/services/validation-qualification", "/services/commissioning-qualification-validation"],
  },

  "hvac-cleanroom-validation": {
    slug: "hvac-cleanroom-validation",
    href: "/services/hvac-cleanroom-validation",
    badgeCode: "HVAC & CLEANROOM",
    title: "HVAC and Cleanroom Validation",
    tagline: "Environmental Performance & ISO Classification Qualification",
    metaTitle: "HVAC and Cleanroom Validation Services — ISO 14644 & GMP",
    metaDescription:
      "Pharmaceutical HVAC and cleanroom validation services: airflow velocity, ACPH, pressure differential balancing, HEPA integrity (PAO/DOP), particle count, recovery, and temp/RH testing.",
    heroImage: "/assets/images/v3/hvac-cleanroom.svg",
    heroAlt:
      "Illustrative visual: Gowned Indian cleanroom technician measuring airflow below a terminal HEPA diffuser",
    supportingImage: "/assets/images/v3/hvac-detail.svg",
    supportingAlt:
      "Illustrative visual: Controlled cleanroom HVAC metrology testing context inside a GMP suite",
    isIllustrativePeople: true,
    diagramType: "pressure-cascade",
    whatAndWhy: [
      "HVAC systems maintain the environmental barriers—cleanliness class, pressure cascades, temperature, and relative humidity—that protect pharmaceutical products from airborne particulate and microbial cross-contamination.",
      "Techval™ Services structures HVAC and cleanroom qualification protocols across installation checks, operational verification, and performance classification aligned with client SOPs and ISO 14644 / GMP guidelines.",
    ],
    scopeAndParameters: [
      "Airflow Velocity & Volume measurement at supply HEPA/terminal diffusers",
      "Air Changes Per Hour (ACPH) calculation against room volume & classification",
      "Room Differential Pressure balancing and pressure cascade verification",
      "HEPA Filter Integrity Testing (PAO / DOP aerosol challenge where in scope)",
      "Non-Viable Airborne Particulate Classification (At-Rest & Operational)",
      "Cleanroom Recovery / Clean-up Time, Temperature, Relative Humidity, Light & Sound checks as scoped",
    ],
    supportedSystemsAndAreas: [
      "ISO Class 5 to ISO Class 8 / Grade A–D Cleanrooms",
      "Air Handling Units (AHUs) & Terminal HEPA Filter Modules",
      "Sterile Formulation, OSD, Packaging & API Controlled Areas",
      "QC Microbiology Labs, Sterility Suites & Stability Areas",
      "LAF, RLAF Dispensing Booths, BSCs & Pass Boxes",
    ],
    workflowSteps: [
      { step: "01", title: "AHU & Duct Review", detail: "Verify mechanical installation, filter grades, and pressure gauge calibration (IQ)." },
      { step: "02", title: "Airflow & Filter Integrity", detail: "Execute velocity, ACPH, room differential pressure, and PAO/DOP integrity tests." },
      { step: "03", title: "Classification & Recovery", detail: "Conduct particle counts, recovery studies, and temp/RH verification." },
      { step: "04", title: "Qualification Dossier", detail: "Compile raw printouts, instrument calibration certificates, and IQ/OQ/PQ summary." },
    ],
    inputsRequired: [
      "Approved HVAC zoning, AHU schematic, and pressure cascade layout",
      "Room dimensions and target ISO / GMP cleanliness classifications",
      "Filter design data and BMS/EMS alarm setpoints",
    ],
    deliverablesOutputs: [
      "HVAC IQ / OQ / PQ qualification protocols and execution records",
      "Test data sheets with reference instrument calibration traceability",
      "Cleanroom classification summary table and non-conformance evaluation",
    ],
    applicableStandards: [
      { code: "ISO 14644-1 / -3", note: "Cleanroom airborne particle classification and metrology test procedures." },
      { code: "EU GMP Annex 1 & 15", note: "Sterile cleanroom grading, pressure cascades, and qualification lifecycle." },
      { code: "WHO-GMP", note: "HVAC design and periodic requalification expectations for pharmaceutical plants." },
    ],
    faqs: [
      {
        question: "What tests are typically included in annual cleanroom requalification?",
        answer:
          "Routine requalification typically verifies airflow velocity/ACPH, room differential pressures, HEPA filter integrity, non-viable particle counts, and airflow visualization where required by site SOPs.",
      },
      {
        question: "Are reference test instruments traceable during qualification?",
        answer:
          "Yes. Valid calibration certificates for anemometers, particle counters, aerosol photometers, and differential pressure meters are attached to the qualification dossier.",
      },
    ],
    relatedHrefs: ["/services/airflow-visualization", "/services/temperature-mapping", "/services/commissioning-qualification-validation"],
  },

  "thermal-validation": {
    slug: "thermal-validation",
    href: "/services/thermal-validation",
    badgeCode: "THERMAL VALIDATION",
    title: "Thermal Validation",
    tagline: "Heat Distribution & Penetration Studies for Thermal Equipment",
    metaTitle: "Thermal Validation Services — Autoclaves, Ovens, Tunnels & Chambers",
    metaDescription:
      "Thermal validation services for pharmaceutical autoclaves, dry heat ovens, depyrogenation tunnels, stability chambers, incubators, and cold chambers.",
    heroImage: "/assets/images/v3/thermal-validation.svg",
    heroAlt:
      "Illustrative visual: Indian validation engineer inspecting thermal probe leads on a pharmaceutical steam autoclave",
    supportingImage: "/assets/images/v3/sterilization-validation.svg",
    supportingAlt:
      "Illustrative visual: Closed stainless pharmaceutical autoclave chamber monitored for thermal qualification",
    isIllustrativePeople: true,
    diagramType: "thermal-cycle",
    whatAndWhy: [
      "Thermal Validation establishes documented evidence that temperature-controlled processing equipment—such as autoclaves, dry heat ovens, depyrogenation tunnels, and stability chambers—achieves uniform, reproducible thermal profiles across empty and loaded conditions.",
      "Unlike facility room mapping, equipment thermal validation evaluates chamber heat distribution, slowest-to-heat load penetration points, lethality (F₀ / FH) calculations where applicable, and door/power recovery challenges.",
    ],
    scopeAndParameters: [
      "Empty Chamber Heat Distribution studies identifying chamber cold and hot zones",
      "Loaded Chamber Heat Penetration studies across minimum and maximum load configurations",
      "Equilibration time, dwell uniformity, and Lethality (F₀) evaluation where applicable",
      "Door-open recovery and power-interruption challenge tests for climatic/stability chambers",
      "Pre- and post-study sensor calibration verification against traceable references",
    ],
    supportedSystemsAndAreas: [
      "Steam Sterilizers / Autoclaves & SIP Process Vessels",
      "Dry Heat Sterilizers, Ovens & Depyrogenation Tunnels",
      "Stability Chambers & Walk-In Climatic Chambers",
      "BOD Incubators & Microbiology Incubators",
      "Laboratory Refrigerators (2–8°C), Deep Freezers (-20°C / -40°C / -80°C)",
    ],
    workflowSteps: [
      { step: "01", title: "Sensor Calibration Check", detail: "Verify thermal probes/data loggers at target setpoints before deployment." },
      { step: "02", title: "Chamber Probe Placement", detail: "Position sensors across chamber corners, center, drain/exhaust, and load cores." },
      { step: "03", title: "Cycle Execution", detail: "Run empty and loaded thermal cycles capturing high-frequency temperature logs." },
      { step: "04", title: "Post-Cal & Reporting", detail: "Perform post-study calibration check and compile profile graphs & summary report." },
    ],
    inputsRequired: [
      "Equipment URS, OEM manual, and cycle setpoint specifications",
      "Loading pattern diagrams (minimum/maximum container configurations)",
      "Site acceptance limits for uniformity and recovery times",
    ],
    deliverablesOutputs: [
      "Equipment Thermal Qualification Protocol (IQ/OQ/PQ)",
      "Sensor layout schematic and pre/post calibration records",
      "Raw temperature logs, thermal profile charts, and min/max/F₀ evaluation",
      "Signed Thermal Validation Summary Report",
    ],
    applicableStandards: [
      { code: "EU GMP Annex 1 & 15", note: "Sterilization and controlled thermal equipment qualification requirements." },
      { code: "WHO TRS & PIC/S", note: "Thermal validation and stability equipment qualification expectations." },
      { code: "21 CFR Part 11", note: "Electronic thermal data logging integrity and audit trail alignment." },
    ],
    faqs: [
      {
        question: "How does Thermal Validation differ from Warehouse Temperature Mapping?",
        answer:
          "Thermal Validation focuses on active process or laboratory chambers (autoclaves, ovens, tunnels, stability chambers, freezers) including heat penetration into loads, whereas Temperature Mapping focuses on spatial storage rooms and warehouses.",
      },
      {
        question: "Are pre- and post-study logger calibrations documented?",
        answer:
          "Yes. Pre- and post-study verification records are included to confirm sensor accuracy remained within tolerance throughout the study.",
      },
    ],
    relatedHrefs: ["/services/temperature-mapping", "/services/sterilization-validation", "/services/commissioning-qualification-validation"],
  },

  "temperature-mapping": {
    slug: "temperature-mapping",
    href: "/services/temperature-mapping",
    badgeCode: "TEMPERATURE MAPPING",
    title: "Temperature Mapping Services",
    tagline: "Spatial Distribution Studies for Warehouses, Cold Rooms & Controlled Storage",
    metaTitle: "Warehouse & Cold Room Temperature Mapping Services — WHO TRS 961",
    metaDescription:
      "Multi-point pharmaceutical warehouse, cold room, refrigerator, and controlled storage temperature mapping identifying hot/cold spots and permanent EMS sensor placement.",
    heroImage: "/assets/images/v3/temperature-mapping.svg",
    heroAlt:
      "Illustrative visual: Pharmaceutical cold storage warehouse shelving equipped with distributed temperature data loggers",
    supportingImage: "/assets/images/v3/thermal-mapping-detail.svg",
    supportingAlt:
      "Illustrative visual: Representative calibrated temperature data loggers positioned across storage racking",
    isIllustrativePeople: false,
    diagramType: "logger-grid",
    whatAndWhy: [
      "Temperature Mapping evaluates 3D spatial temperature (and relative humidity where required) across pharmaceutical raw material stores, finished-goods warehouses, cold rooms, and controlled storage chambers.",
      "Single-point thermostats miss vertical stratification, HVAC diffuser dead zones, loading dock drafts, and exterior wall heat gain. Mapping identifies true worst-case hot and cold spots to validate storage compliance and justify permanent EMS monitoring sensor placement.",
    ],
    scopeAndParameters: [
      "3D multi-tier data logger grid mapping (top, middle, bottom rack elevations)",
      "Empty and loaded storage condition studies over defined monitoring intervals",
      "Door-open recovery and simulated power-off thermal excursion challenges",
      "Hot spot, cold spot, Mean Kinetic Temperature (MKT), and RH uniformity analysis",
      "Technical rationale for routine Environmental Monitoring System (EMS) probe locations",
    ],
    supportedSystemsAndAreas: [
      "Ambient & Controlled Room Temperature Warehouses (15–25°C / <25°C / <30°C)",
      "Cold Rooms (2–8°C) & Walk-In Coolers / Freezers",
      "Vaccine, Clinical Trial & Biological Storage Rooms",
      "Stability Storage & Quarantine Areas",
      "Distribution Staging & Packing Zones",
    ],
    workflowSteps: [
      { step: "01", title: "Facility Risk Survey", detail: "Assess ceiling height, racking layout, doors, diffusers, and exterior walls." },
      { step: "02", title: "Grid Deployment", detail: "Install calibrated data loggers per approved 3D sensor layout map." },
      { step: "03", title: "Continuous Logging & Challenges", detail: "Record normal storage plus door-open and seasonal worst-case profiles." },
      { step: "04", title: "Hot/Cold Spot Analysis", detail: "Analyze excursions, MKT, and define permanent EMS sensor points in final report." },
    ],
    inputsRequired: [
      "Warehouse or cold-room floor plan with racking heights and HVAC diffuser locations",
      "Defined storage temperature & humidity acceptance limits",
      "Seasonal mapping schedule (summer/winter worst-case cycles if applicable)",
    ],
    deliverablesOutputs: [
      "Approved Temperature Mapping Protocol and 3D logger layout diagram",
      "Pre/post calibration certificates and secure raw logger exports",
      "Graphical time-series plots, hot/cold spot tables, and MKT summary",
      "Final Mapping Report with recommended continuous monitoring locations",
    ],
    applicableStandards: [
      { code: "WHO TRS 961 Annex 9", note: "Model guidance for temperature mapping of pharmaceutical storage areas." },
      { code: "WHO / EU / PIC/S GDP", note: "Good Distribution Practice temperature-controlled storage requirements." },
      { code: "EU GMP Annex 15 & USP", note: "Storage qualification and Mean Kinetic Temperature principles." },
    ],
    faqs: [
      {
        question: "How does temperature mapping help decide where to place permanent EMS sensors?",
        answer:
          "Mapping identifies the actual warmest and coldest locations inside the storage volume, providing documented justification for placing permanent EMS monitoring probes at worst-case points.",
      },
      {
        question: "Are seasonal re-mapping studies supported?",
        answer:
          "Yes. Mapping protocols can be structured for initial commissioning as well as peak summer and winter seasonal verification.",
      },
    ],
    relatedHrefs: ["/services/thermal-validation", "/services/hvac-cleanroom-validation", "/services/engineering-it"],
  },

  "compressed-air-gas-validation": {
    slug: "compressed-air-gas-validation",
    href: "/services/compressed-air-gas-validation",
    badgeCode: "COMPRESSED AIR & GAS",
    title: "Compressed Air and Gas Validation",
    tagline: "Point-of-Use Purity, Moisture, Oil & Microbial Qualification",
    metaTitle: "Compressed Air & Process Gas Validation Services — Pharma GMP",
    metaDescription:
      "Pharmaceutical compressed air and process gas qualification evaluating particulate matter, moisture/dew point, oil aerosol/vapor, and microbiological quality at point-of-use.",
    heroImage: "/assets/images/v3/compressed-air-gas.svg",
    heroAlt:
      "Illustrative visual: Point-of-use pharmaceutical compressed air utility line with monitoring instrumentation",
    supportingImage: "/assets/images/v3/compressed-air-detail.svg",
    supportingAlt:
      "Illustrative visual: Clean point-of-use compressed air quality sampling manifold arrangement",
    isIllustrativePeople: true,
    diagramType: "gas-sampling",
    whatAndWhy: [
      "Compressed air and process gases frequently contact pharmaceutical products, primary packaging, or sterile equipment directly. Contamination from compressor oil, condensed moisture, line particulates, or viable microbes poses direct product quality risk.",
      "Techval™ Services supports compressed air and process gas qualification across sampling point selection, quality parameter evaluation, and documented reporting against site acceptance criteria.",
    ],
    scopeAndParameters: [
      "Non-viable Particulate Matter assessment at defined points of use",
      "Moisture / Pressure Dew Point verification",
      "Oil Aerosol and Oil Vapor assessment where applicable",
      "Microbiological (viable) air/gas sampling support as scoped",
      "Point-of-use sampling grid review and installation/operational utility checks",
    ],
    supportedSystemsAndAreas: [
      "Oil-Free & Instrument Compressed Air Distribution Loops",
      "Sterile Filtration & Packaging Point-of-Use Drops",
      "Process Air Lines supplying Tablet Coating, Granulation & Filling Equipment",
      "Process Gas Utility Points (subject to confirmed gas scope & limits)",
    ],
    workflowSteps: [
      { step: "01", title: "P&ID & Drop Mapping", detail: "Identify compressor room, dryers, filters, and critical point-of-use drops." },
      { step: "02", title: "System Depressurization / Prep", detail: "Set up clean, sanitized point-of-use sampling manifolds safely." },
      { step: "03", title: "Parameter Assessment", detail: "Measure particulate, dew point, oil vapor, and microbial indicators per protocol." },
      { step: "04", title: "Qualification Reporting", detail: "Compare test records against defined acceptance limits and compile final report." },
    ],
    inputsRequired: [
      "Compressed air / process gas P&ID and list of product-contact vs non-contact drops",
      "Required purity class / client URS limits (e.g., ISO 8573 target classes)",
      "Preventive filter change history for point-of-use sterilizing/membrane filters",
    ],
    deliverablesOutputs: [
      "Compressed Air & Gas Qualification Protocol (IQ/OQ/PQ)",
      "Point-of-use sampling schematic and observation records",
      "Instrument calibration traceability and final Qualification Report",
    ],
    applicableStandards: [
      { code: "ISO 8573 Series", note: "Compressed air purity classes for particles, water/dew point, and oil." },
      { code: "EU GMP Annex 1", note: "Point-of-use gas filtration and contamination control expectations." },
      { code: "ISPE Good Practice", note: "Process gas system qualification and sampling methodology." },
    ],
    faqs: [
      {
        question: "Do all process gases share the same acceptance limits?",
        answer:
          "No. Acceptance criteria depend on the specific gas, whether it is product-contact or instrument-only, and client pharmacopeial or ISO 8573 specifications.",
      },
      {
        question: "Are Nitrogen (N₂) purity and specialized gas tests supported?",
        answer:
          "Brochure scope covers compressed air and process gases generally; dedicated Nitrogen (N₂) purity/oxygen-analyzer scope is confirmed per project requirements prior to engagement.",
      },
    ],
    relatedHrefs: ["/services/utility-qualification", "/services/hvac-cleanroom-validation", "/services/calibration"],
  },

  "commissioning-qualification-validation": {
    slug: "commissioning-qualification-validation",
    href: "/services/commissioning-qualification-validation",
    badgeCode: "CQV & IQ/OQ/PQ",
    title: "CQV & Equipment Qualification (DQ/IQ/OQ/PQ)",
    tagline: "Commissioning, Installation, Operational & Performance Qualification",
    metaTitle: "CQV & Pharmaceutical Equipment Qualification (IQ/OQ/PQ) Services",
    metaDescription:
      "Commissioning, Qualification & Validation (CQV) and Equipment Qualification (DQ/IQ/OQ/PQ) for sterile vessels, filling lines, OSD machinery, and QC lab instruments.",
    heroImage: "/assets/images/v3/cqv-equipment.svg",
    heroAlt:
      "Illustrative visual: Indian validation engineer reviewing IQ/OQ checklist beside a stainless pharmaceutical process skid",
    supportingImage: "/assets/images/v3/equipment-supply.svg",
    supportingAlt:
      "Illustrative visual: Sanitary stainless process vessels prepared for equipment qualification",
    isIllustrativePeople: true,
    diagramType: "cqv-vmodel",
    whatAndWhy: [
      "Commissioning, Qualification & Validation (CQV) bridges mechanical installation and GMP operational release—verifying that every manufacturing and laboratory asset is specified, installed, functionally tested, and performing consistently under real production conditions.",
      "Techval™ Services executes structured Design Qualification (DQ), Factory/Site Acceptance support (FAT/SAT), Installation Qualification (IQ), Operational Qualification (OQ), and Performance Qualification (PQ) aligned with client quality systems.",
    ],
    scopeAndParameters: [
      "User Requirements Specification (URS) and Design Qualification (DQ) review",
      "Commissioning & FAT / SAT verification checklists",
      "Installation Qualification (IQ): P&ID verification, utility hookups, MOC & calibration checks",
      "Operational Qualification (OQ): interlocks, alarms, speed/temp ranges, HMI security",
      "Performance Qualification (PQ): sustained operation with placebo or product runs",
    ],
    supportedSystemsAndAreas: [
      "Sterile Manufacturing Equipment (Vessels, CIP/SIP, Filling, Isolators, Autoclaves)",
      "Oral Solid Dosage (OSD) Lines (Granulators, Dryers, Compression, Coating, Blister)",
      "Cleanroom Containment Equipment (AHU, LAF, RLAF, BSC, Pass Boxes, Air Showers)",
      "QC Laboratory Analytical Instruments (HPLC, GC, UV-Vis, FTIR, Stability Chambers)",
    ],
    workflowSteps: [
      { step: "01", title: "URS & DQ Alignment", detail: "Review equipment specifications against process and GMP compliance needs." },
      { step: "02", title: "Commissioning & IQ", detail: "Verify physical installation, components, wiring, utilities, and OEM dossiers." },
      { step: "03", title: "Operational Verification (OQ)", detail: "Challenge functional limits, safety interlocks, alarms, and failure modes." },
      { step: "04", title: "Performance Release (PQ)", detail: "Demonstrate repeatable performance and release Equipment Qualification Report." },
    ],
    inputsRequired: [
      "Approved URS, OEM GA drawings, P&IDs, and electrical schematics",
      "Material certificates, weld logs (where sanitary), and instrument calibration list",
      "Site SOP numbering and QMS deviation procedure",
    ],
    deliverablesOutputs: [
      "Signed DQ, IQ, OQ, and PQ protocols with objective test evidence",
      "Traceability Matrix linking URS requirements to executed tests",
      "Deviation logs, closure documentation, and Qualification Summary Report",
    ],
    applicableStandards: [
      { code: "EU GMP Annex 15", note: "Qualification and validation lifecycle from URS/DQ through PQ." },
      { code: "ASTM E2500 / ISPE", note: "Science- and risk-based specification, verification, and CQV practices." },
      { code: "WHO-GMP & US FDA", note: "Equipment qualification and process readiness documentation." },
    ],
    faqs: [
      {
        question: "Can Techval handle both new greenfield equipment and legacy equipment requalification?",
        answer:
          "Yes. We execute full DQ/IQ/OQ/PQ for newly installed machinery as well as retrospective assessment and periodic requalification for existing plant equipment.",
      },
      {
        question: "Do you integrate CSV for equipment with PLC/HMI controllers?",
        answer:
          "Yes. Equipment Qualification (IQ/OQ/PQ) can be integrated smoothly with our Computer System Validation (CSV) team for PLC/HMI and SCADA compliance.",
      },
    ],
    relatedHrefs: ["/services/computer-system-validation", "/services/pharmaceutical-equipment", "/services/utility-qualification"],
  },

  "utility-qualification": {
    slug: "utility-qualification",
    href: "/services/utility-qualification",
    badgeCode: "UTILITY QUALIFICATION",
    title: "Pharmaceutical Utility Qualification",
    tagline: "Purified Water, WFI, Clean Steam & Critical Plant Utilities",
    metaTitle: "Pharmaceutical Utility Qualification — PW, WFI & Clean Steam",
    metaDescription:
      "Utility qualification services for Purified Water (PW), Water for Injection (WFI), clean steam distribution, and critical pharmaceutical utilities (IQ/OQ/PQ).",
    heroImage: "/assets/images/v3/utility-qualification.svg",
    heroAlt:
      "Illustrative visual: Pharmaceutical purified water utility generation skid and orbital-welded sanitary piping",
    supportingImage: "/assets/images/v3/eq-ss-piping.svg",
    supportingAlt:
      "Illustrative visual: Stainless steel pharmaceutical water and utility distribution loop",
    isIllustrativePeople: false,
    diagramType: "utility-loop",
    whatAndWhy: [
      "Critical pharmaceutical utilities—especially Purified Water (PW), Water for Injection (WFI), and clean steam—directly contact active ingredients, formulations, and product-contact surfaces.",
      "Utility Qualification verifies system design, sanitary installation, loop velocity and sanitization performance, and multi-phase PQ sampling performance over defined operational windows.",
    ],
    scopeAndParameters: [
      "Design & P&ID verification, dead-leg checks, slope/drainability review (IQ)",
      "Generation skid & distribution loop operational controls, TOC/conductivity alarms, sanitization cycles (OQ)",
      "Three-phase Water System Performance Qualification (PQ) sampling plan coordination",
      "Clean steam utility loop operational qualification and sampling documentation",
    ],
    supportedSystemsAndAreas: [
      "Purified Water (PW) Generation & Distribution Loops",
      "Water for Injection (WFI) Stills & Hot/Ambient Loops",
      "Clean Steam Generators & Distribution Headers",
      "Chilled Water, Cooling & Critical Plant Utility Support",
    ],
    workflowSteps: [
      { step: "01", title: "Installation & Weld Review", detail: "Inspect P&ID conformance, orbital weld/passivation records, and instrumentation (IQ)." },
      { step: "02", title: "Sanitization & Loop OQ", detail: "Verify flow velocity, return pressure, temperature control, and alarm responses." },
      { step: "03", title: "Phased PQ Sampling", detail: "Support Phase 1, Phase 2, and Phase 3 water sampling matrices and trending." },
      { step: "04", title: "Handover & Routine Control", detail: "Issue Utility Qualification Report supporting ongoing sampling SOPs." },
    ],
    inputsRequired: [
      "Approved utility P&IDs, isometric loop drawings, and passivation/weld dossiers",
      "User point-of-use list and pharmacopeial specification targets",
      "QC laboratory analytical support schedule for chemical/microbial samples",
    ],
    deliverablesOutputs: [
      "Utility IQ, OQ, and PQ protocols and execution binders",
      "Point-of-use sampling schedules and trend review summaries",
      "Final Utility Qualification Summary Report",
    ],
    applicableStandards: [
      { code: "WHO-GMP & EU-GMP", note: "Pharmaceutical water and critical utility qualification lifecycle." },
      { code: "USP / IP / Ph. Eur.", note: "Pharmacopeial conductivity, TOC, endotoxin, and microbial reference limits." },
    ],
    faqs: [
      {
        question: "Does Utility Qualification include Pure Steam Quality Testing (NCG, Dryness, Superheat)?",
        answer:
          "Routine clean steam utility qualification verifies system installation, distribution operation, and condensate/operational checks. Specialized standalone Pure Steam Quality Testing (PSQT) scope is confirmed separately based on project requirements.",
      },
      {
        question: "How are water PQ sampling phases structured?",
        answer:
          "Water system PQ protocols typically follow structured intensive initial phases transitioning into extended seasonal monitoring aligned with client QC laboratory schedules.",
      },
    ],
    relatedHrefs: ["/services/compressed-air-gas-validation", "/services/commissioning-qualification-validation", "/services/turnkey-pharmaceutical-projects"],
  },

  "process-validation": {
    slug: "process-validation",
    href: "/services/process-validation",
    badgeCode: "PROCESS VALIDATION",
    title: "Process Validation",
    tagline: "Establishing Consistent Product Quality Across Manufacturing Batches",
    metaTitle: "Pharmaceutical Process Validation Services — CPP & CQA Control",
    metaDescription:
      "Pharmaceutical process validation services covering process risk assessment, protocol authoring, critical process parameter (CPP) evaluation, and batch data documentation.",
    heroImage: "/assets/images/v3/process-validation.svg",
    heroAlt:
      "Illustrative visual: Indian process engineers reviewing manufacturing parameters in a controlled pharma suite",
    supportingImage: "/assets/images/v3/validation-overview.svg",
    supportingAlt:
      "Illustrative visual: Pharmaceutical process skid parameter inspection",
    isIllustrativePeople: true,
    diagramType: "cqv-vmodel",
    whatAndWhy: [
      "Process Validation provides documented scientific evidence that a manufacturing process—operating within established critical process parameters (CPPs)—consistently delivers products meeting predetermined quality attributes (CQAs).",
      "Techval™ Services supports cross-functional QA, Production, and QC teams in structuring process risk assessments, validation protocols, sampling matrices, and batch evaluation reports.",
    ],
    scopeAndParameters: [
      "Process Flow & Criticality Risk Assessment (CPP / CQA / CMA mapping)",
      "Process Validation Protocol authoring aligned with master batch records",
      "In-process and finished-product sampling plan verification",
      "Statistical & trend evaluation of consecutive validation batches",
      "Ongoing process verification documentation framework",
    ],
    supportedSystemsAndAreas: [
      "Oral Solid Dosage (Granulation, Blending, Compression, Coating)",
      "Liquid Orals, Semi-Solids & Topical Manufacturing",
      "Sterile Liquid & Parenteral Formulation Stages",
      "Packaging & Serialization Line Process Verification",
    ],
    workflowSteps: [
      { step: "01", title: "Risk & Parameter Mapping", detail: "Identify critical process parameters and sampling checkpoints from BMR." },
      { step: "02", title: "Protocol Approval", detail: "Define batch count, test acceptance limits, and sampling responsibilities." },
      { step: "03", title: "Batch Monitoring & Review", detail: "Document process parameters, deviations, and QC analytical results." },
      { step: "04", title: "Validation Report", detail: "Compile comparative batch evaluation and release Process Validation Report." },
    ],
    inputsRequired: [
      "Master Formula Record (MFR) / Batch Manufacturing Record (BMR)",
      "Qualified status of manufacturing equipment, HVAC, and utilities",
      "Validated analytical test methods from client QC",
    ],
    deliverablesOutputs: [
      "Process Risk Assessment & Validation Protocol",
      "Batch-wise parameter compilation & deviation evaluation",
      "Final Process Validation Summary Report",
    ],
    applicableStandards: [
      { code: "US FDA Process Validation", note: "Lifecycle alignment across process design, qualification, and verification." },
      { code: "EU GMP Annex 15", note: "Traditional, continuous, and hybrid process validation principles." },
      { code: "ICH Q8 / Q9 / Q10", note: "Quality risk management and pharmaceutical quality system alignment." },
    ],
    faqs: [
      {
        question: "What prerequisites are needed before starting Process Validation?",
        answer:
          "Equipment Qualification (IQ/OQ/PQ), supporting Utility & HVAC Qualification, and analytical method readiness should be completed before executing Process Validation batches.",
      },
    ],
    relatedHrefs: ["/services/cleaning-validation", "/services/commissioning-qualification-validation", "/services/regulatory-compliance"],
  },

  "cleaning-validation": {
    slug: "cleaning-validation",
    href: "/services/cleaning-validation",
    badgeCode: "CLEANING VALIDATION",
    title: "Cleaning Validation",
    tagline: "Reproducible Residue & Contamination Control Across Shared Equipment",
    metaTitle: "Pharmaceutical Cleaning Validation Services — Swab & Rinse Protocols",
    metaDescription:
      "Cleaning validation services for pharmaceutical manufacturing equipment: worst-case product grouping, MACO residue limits, swab/rinse sampling plans, and documentation.",
    heroImage: "/assets/images/v3/cleaning-validation.svg",
    heroAlt:
      "Illustrative visual: Gowned Indian technician performing controlled swab sampling near stainless process equipment",
    supportingImage: "/assets/images/v3/equipment-supply.svg",
    supportingAlt:
      "Illustrative visual: Clean stainless steel process vessels prepared for cleaning verification",
    isIllustrativePeople: true,
    diagramType: "cqv-vmodel",
    whatAndWhy: [
      "Cleaning Validation demonstrates that equipment cleaning procedures consistently reduce active pharmaceutical ingredient (API) residues, cleaning agents, and bioburden below scientifically justified acceptance limits—preventing product cross-contamination.",
      "Techval™ Services assists pharmaceutical QA and production teams with bracketing/worst-case matrix rationale, residue limit calculations, swab & rinse sampling plans, and protocol/report documentation.",
    ],
    scopeAndParameters: [
      "Equipment train grouping & worst-case marker product selection",
      "Maximum Allowable Carryover (MACO) & health-based exposure limit (PDE/ADE) rationale support",
      "Swab & final-rinse sampling location selection (hard-to-clean surface mapping)",
      "Dirty Hold Time (DHT) & Clean Hold Time (CHT) study structuring",
      "Cleaning Validation Protocol and final multi-run evaluation reporting",
    ],
    supportedSystemsAndAreas: [
      "Multi-product Granulation, Compression & Coating Equipment",
      "Sterile Formulation Vessels, Transfer Lines & CIP Skids",
      "Liquid Oral Mixing & Holding Tanks",
      "Product-Contact Tooling, Hoppers & Filling Nozzles",
    ],
    workflowSteps: [
      { step: "01", title: "Matrix & MACO Setup", detail: "Group equipment trains, identify worst-case markers, and calculate limits." },
      { step: "02", title: "Sampling Map & Protocol", detail: "Define swab locations, rinse points, and visual inspection criteria." },
      { step: "03", title: "Consecutive Cleaning Runs", detail: "Support sampling execution across defined consecutive campaign runs." },
      { step: "04", title: "Analytical Review & Report", detail: "Evaluate client QC lab recovery & residue results into final report." },
    ],
    inputsRequired: [
      "Product list, batch sizes, toxicological/PDE data, and cleaning SOPs",
      "Equipment surface area calculations and product-contact drawings",
      "Client/partner QC analytical method validation (swab recovery factors)",
    ],
    deliverablesOutputs: [
      "Cleaning Validation Master Plan / Matrix & MACO Calculation Sheet",
      "Approved Cleaning Validation Protocol with visual swab maps",
      "Final Cleaning Validation Summary Report",
    ],
    applicableStandards: [
      { code: "EU GMP Annex 15", note: "Cleaning validation lifecycle, PDE limits, and hold-time verification." },
      { code: "WHO-GMP & PIC/S", note: "Contamination control and shared-facility carryover expectations." },
    ],
    faqs: [
      {
        question: "Does Techval perform the analytical laboratory testing of swabs in-house?",
        answer:
          "Cleaning Validation execution covers risk assessment, MACO/matrix authoring, sampling protocols, and result documentation; chemical and microbiological swab analyses are performed by the client's QC laboratory or an approved analytical partner.",
      },
    ],
    relatedHrefs: ["/services/process-validation", "/services/regulatory-compliance", "/services/commissioning-qualification-validation"],
  },

  "sterilization-validation": {
    slug: "sterilization-validation",
    href: "/services/sterilization-validation",
    badgeCode: "STERILIZATION",
    title: "Sterilization Validation",
    tagline: "Physical, Thermal & Biological Indicator Qualification for Sterile Cycles",
    metaTitle: "Sterilization Validation Services — Autoclaves & SIP Processes",
    metaDescription:
      "Pharmaceutical sterilization validation services for steam autoclaves and SIP systems: cycle parameter verification, biological/physical indicators, and qualification documentation.",
    heroImage: "/assets/images/v3/sterilization-validation.svg",
    heroAlt:
      "Illustrative visual: Closed stainless steel pharmaceutical steam autoclave with Indian engineer reviewing cycle status",
    supportingImage: "/assets/images/v3/thermal-validation.svg",
    supportingAlt:
      "Illustrative visual: Thermal thermocouple placement for sterilization validation",
    isIllustrativePeople: true,
    diagramType: "thermal-cycle",
    whatAndWhy: [
      "Sterilization Validation establishes documented assurance that moist-heat autoclaves, dry-heat sterilizers, and Steam-in-Place (SIP) circuits reliably achieve required sterility assurance levels across worst-case load configurations.",
      "Techval™ Services structures sterilization validation protocols integrating physical thermal mapping with Biological Indicator (BI) placement and post-cycle verification.",
    ],
    scopeAndParameters: [
      "Vacuum Leak Rate & Bowie-Dick / Air Removal verification support",
      "Empty & Loaded Chamber Heat Distribution and Heat Penetration studies",
      "Biological Indicator (BI) & Chemical Indicator placement alongside thermal probes",
      "F₀ lethality calculation and slowest-to-heat point verification",
      "SIP circuit sterilization cycle qualification for vessels and filter housings",
    ],
    supportedSystemsAndAreas: [
      "Steam Sterilizers / Double-Door Cleanroom Autoclaves",
      "Steam-in-Place (SIP) Process Tanks & Transfer Piping",
      "Dry Heat Sterilizers & Depyrogenation Equipment",
      "Hospital CSSD & Microbiology Media/Waste Autoclaves",
    ],
    workflowSteps: [
      { step: "01", title: "Load Pattern Definition", detail: "Define garment, glassware, porous, liquid, or hard-goods load matrices." },
      { step: "02", title: "Probe & BI Placement", detail: "Position calibrated thermocouples and Biological Indicators at cold spots." },
      { step: "03", title: "Triplicate Cycle Execution", detail: "Execute consecutive qualification runs capturing pressure, time, temp, and F₀." },
      { step: "04", title: "BI Recovery & Reporting", detail: "Incorporate incubated BI results and release Sterilization Validation Report." },
    ],
    inputsRequired: [
      "Sterilizer OEM specs, cycle recipes, and chamber P&ID",
      "Approved load diagrams and BI certificate of analysis (D-value / population)",
      "Microbiology lab BI incubation & control testing schedule",
    ],
    deliverablesOutputs: [
      "Sterilization Qualification Protocol (IQ/OQ/PQ)",
      "Thermal penetration charts, F₀ summaries, and BI placement maps",
      "Final Sterilization Validation Report",
    ],
    applicableStandards: [
      { code: "EU GMP Annex 1", note: "Moist heat, dry heat, and SIP sterilization qualification requirements." },
      { code: "ISO 17665 / EN 285", note: "Moist heat sterilization cycle validation and performance criteria." },
    ],
    faqs: [
      {
        question: "How does Sterilization Validation relate to Thermal Validation?",
        answer:
          "Thermal Validation covers temperature uniformity across all thermal equipment (ovens, stability chambers, freezers, autoclaves), while Sterilization Validation specifically combines thermal penetration, F₀ lethality, and Biological Indicator challenge testing for sterilizing cycles.",
      },
    ],
    relatedHrefs: ["/services/thermal-validation", "/services/utility-qualification", "/services/commissioning-qualification-validation"],
  },

  "calibration": {
    slug: "calibration",
    href: "/services/calibration",
    badgeCode: "CALIBRATION",
    title: "Calibration Services",
    tagline: "Traceable Instrument Calibration Supporting GMP Measurement Integrity",
    metaTitle: "Pharmaceutical Calibration Services — Process & Cleanroom Instruments",
    metaDescription:
      "Calibration support for pharmaceutical temperature, humidity, pressure, differential pressure, and process instrumentation aligned with site quality systems.",
    heroImage: "/assets/images/v3/calibration.svg",
    heroAlt:
      "Illustrative visual: Indian instrumentation technician performing precision sensor calibration at a cleanroom bench",
    supportingImage: "/assets/images/v3/engineering-it.svg",
    supportingAlt:
      "Illustrative visual: Process instrumentation and control cabinet calibration support",
    isIllustrativePeople: true,
    diagramType: "cqv-vmodel",
    whatAndWhy: [
      "Accurate, calibrated instrumentation is a prerequisite for every GMP manufacturing batch, cleanroom pressure cascade, and validation study. Uncalibrated gauges or transmitters compromise product decisions and audit integrity.",
      "Techval™ Services provides organized instrument calibration and maintenance support integrated with plant qualification and periodic review schedules.",
    ],
    scopeAndParameters: [
      "Temperature sensors, RTDs, thermocouples, and digital temperature indicators",
      "Relative Humidity (RH) transmitters and cleanroom ambient indicators",
      "Magnehelic / Digital Differential Pressure gauges across cleanroom airlocks",
      "Process Pressure gauges, vacuum gauges, and sanitary pressure transmitters",
      "As-Found / As-Left tolerance documentation and calibration sticker/schedule tracking",
    ],
    supportedSystemsAndAreas: [
      "Cleanroom Wall-Mounted Differential Pressure & Temp/RH Indicators",
      "HVAC / AHU Duct Sensors and BMS / EMS Monitoring Probes",
      "Process Vessel Pressure, Temperature & Level Instrumentation",
      "Utility Skid Gauges (PW, WFI, Compressed Air & Clean Steam Loops)",
    ],
    workflowSteps: [
      { step: "01", title: "Master Instrument Register", detail: "Review plant instrument tag list, operating ranges, and acceptance tolerances." },
      { step: "02", title: "Traceable Reference Setup", detail: "Prepare calibrated master reference standards matched to required accuracy." },
      { step: "03", title: "Multi-Point Calibration", detail: "Execute rising/falling multi-point checks recording As-Found & As-Left data." },
      { step: "04", title: "Certificates & OOT Handling", detail: "Issue calibration records and flag any Out-of-Tolerance (OOT) impact for QA." },
    ],
    inputsRequired: [
      "Plant instrument master list with tag IDs, locations, and accuracy criteria",
      "Site calibration SOP and Out-of-Tolerance escalation rules",
      "Planned shutdown or line availability window for loop/field sensors",
    ],
    deliverablesOutputs: [
      "Instrument Calibration Report sheets with As-Found / As-Left readings",
      "Reference standard traceability documentation",
      "Updated calibration schedule & Out-of-Tolerance observation summary",
    ],
    applicableStandards: [
      { code: "WHO-GMP & EU-GMP", note: "Periodic calibration requirements for critical GxP measuring instruments." },
      { code: "ISO 9001 Discipline", note: "Documented measurement traceability and calibration interval control." },
    ],
    faqs: [
      {
        question: "Is Techval claiming NABL laboratory accreditation on this page?",
        answer:
          "No. We represent calibration and maintenance support honestly as part of our engineering and GMP support services, using traceable reference standards without claiming NABL lab accreditation unless independently certified and verified.",
      },
    ],
    relatedHrefs: ["/services/engineering-it", "/services/hvac-cleanroom-validation", "/services/temperature-mapping"],
  },
};
