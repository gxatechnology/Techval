# Techval™ Services — Final V4 Service Correction & QA Audit

**Branch:** `redesign/techval-v3` (Production `main` & live preview preserved untouched until GXA approval)
**Date:** December 24, 2026
**Approved Reference Sources Only:** `https://cleanstep.in/` and client-provided PharmaGenics screenshot.

---

## 1. Approved 10-Service Portfolio Summary

| # | Approved Service | Live Route | Technical, Sub-Service & Equipment Scope |
| :-: | :--- | :--- | :--- |
| 01 | **Airflow Visualization Studies (AFVS)** | `/services/airflow-visualization` | Static/dynamic smoke studies, first-air, aseptic & operator intervention, recovery, HD video across Grade A–D, LAF, BSC, RABS, isolators & pass boxes |
| 02 | **Computer System Validation (CSV/CSA/PLC)** | `/services/computer-system-validation` | GAMP 5 CSV, FDA CSA, PLC/SCADA/DCS/BMS/EMS IO & interlocks, ERP/LIMS/QMS/DMS/TMS/MES on-prem/cloud/SaaS, 21 CFR Part 11, Annex 11, ALCOA+ & gap/risk assessments |
| 03 | **Pure Steam Quality Testing (PSQT)** | `/services/pure-steam-quality-testing` | Non-Condensable Gas (NCG), Dryness Fraction & Degree of Superheat per EN 285 / HTM 2010 / HTM 01-01 across SIP, autoclaves, generators, bioreactors & lyophilizers |
| 04 | **Thermal Validation** | `/services/thermal-validation` | IQ/OQ/PQ, empty/loaded distribution, heat penetration, cold spots, F₀ lethality & cycle verification across autoclaves, ovens, tunnels, stability chambers, incubators & -80°C freezers |
| 05 | **Temperature Mapping (Thermal Mapping)** | `/services/temperature-mapping` | WHO TRS 961 & GDP 3D warehouse, cold storage, vaccine, blood bank, clinical trial store & transport mapping identifying hot/cold spots & MKT |
| 06 | **Compressed Air & Gases Testing** | `/services/compressed-air-gas-validation` | ISO 8573 & EU Annex 1 testing for Compressed Air (CDA, Process, Instrument), Nitrogen (N₂), Oxygen (O₂), Carbon Dioxide (CO₂) & Medical Gases (particles, oil vapor, dew point, microbiology) |
| 07 | **HVAC Validation & Qualification** | `/services/hvac-cleanroom-validation` | IQ/OQ/PQ & requalification for ISO 5–9 cleanrooms, labs, LAF, RLAF, BSC, pass boxes & AHUs (velocity, ACPH, PAO/DOP, static/dynamic particles, pressure balance, recovery, lux, sound) |
| 08 | **Commissioning, Qualification & Validation (CQV)** | `/services/commissioning-qualification-validation` | DQ, FAT/SAT, IQ, OQ, PQ & Traceability Matrix across Facilities, Clean Utilities (PW, WFI, Pure Steam, Gases, N₂, Vacuum, Boilers), Process & Containment Equipment, Lab Instruments (HPLC/GC/FTIR/TOC) & Vent Filter Integrity |
| 09 | **GMP Support Services** | `/services/gmp-support-services` | GMP Support (SOPs, QMS, LIMS/eBMR/ERP data upload, audit trail review, vendor qual), Pharma Consulting, Training Programs (GMP, GDP, ALCOA+, GAMP 5, CSV/CSA, HVAC) & Third-Party/Mock Audits |
| 10 | **Turnkey Pharmaceutical Projects** | `/services/turnkey-pharmaceutical-projects` | Feasibility, GMP layout design, cleanroom construction, HVAC & clean utilities, equipment installation, electrical/PLC/SCADA, QC/micro lab setup, compliance & annual requalification |

---

## 2. Exact V4 Page & Route Counts

| Classification | Exact Count | Details |
| :--- | :---: | :--- |
| **Approved Dedicated Service Pages** | **10** | Services 01–10 listed above (`200 OK`) |
| **Services Overview & Filter Page** | **1** | `/services` (`200 OK`) |
| **Corporate, Industry, Project, Resource, Contact & Legal Pages** | **14** | `/`, `/about`, `/why-techval`, `/industries`, `/projects`, `/clients-partners`, `/quality-compliance`, `/certifications`, `/company-brochure`, `/careers`, `/insights`, `/contact`, `/request-quote`, `/privacy-terms` |
| **Dynamic Insights Article Pages** | **4** | `/insights/[slug]` (`4` technical articles aligned with V4 services) |
| **Total Public Content Pages** | **29** | All **29/29** returned HTTP `200`, match `/sitemap.xml`, zero broken images/links |
| **Technical Endpoints** | **5** | `/sitemap.xml` (`29` URLs), `/robots.txt`, `/api/enquiry`, Custom `404`, Updated Corporate Brochure PDF (`3,577,297` bytes) |
| **Removed / Unrelated Service Routes** | **14** | Backed up to `docs/backups/v3-removed-content/` and confirmed returning HTTP `404` |

---

## 3. Backed-Up & Removed Unrelated Services (All Confirmed HTTP 404)

Full pre-edit backups are saved in `docs/backups/v3-removed-content/`:
- `/services/digital-marketing` -> `404`
- `/services/interior-workspace` -> `404`
- `/services/epoxy-flooring-waterproofing` -> `404`
- `/services/engineering-it` -> `404`
- `/services/pharmaceutical-software` -> `404`
- `/services/pharmaceutical-equipment` -> `404`
- `/services/validation-qualification` -> `404`
- `/services/regulatory-compliance` -> `404`
- `/services/utility-qualification` -> `404`
- `/services/process-validation` -> `404`
- `/services/cleaning-validation` -> `404`
- `/services/sterilization-validation` -> `404`
- `/services/calibration` -> `404`
- `/preview/pure-steam-quality-testing` -> `404` *(promoted cleanly to `/services/pure-steam-quality-testing`)*

---

## 4. Automated Verification Results (`V4_QA_REPORT_RAW.json`)

- **TypeScript / ESLint / Next.js Production Build:** `0` errors (`35/35` build targets).
- **Responsive Breakpoints (`320px, 390px, 768px, 1280px, 1440px`):** `0` horizontal overflows.
- **Image & Link Integrity:** `0` broken images (all eager-scroll verified across 29 routes), `0` broken internal links, `0` forbidden removed-service term hits across public body copy.
- **Technical Endpoints:** `/sitemap.xml` HTTP `200` (`29` URLs matching exact public routes), `/robots.txt` HTTP `200`, `/api/enquiry` (`GET 405`, empty `POST 422`), Brochure PDF HTTP `200` (`3,577,297` bytes), Custom `404` HTTP `404`.
- **Browser Runtime Health:** `0` uncaught `pageerror` exceptions, `0` console errors.

---

## 5. Complete 29-Page Inventory

| # | Page Title (H1) | Category | Path | HTTP | In Sitemap |
| :-: | :--- | :--- | :--- | :-: | :-: |
| 1 | Complete Solutions for Pharmaceutical Excellence | Main Corporate | `/` | 200 | Yes |
| 2 | A Focused Technical Services Partner for Regulated Environments | Corporate & Credibility | `/about` | 200 | Yes |
| 3 | Why Choose Techval™ Services | Corporate & Credibility | `/why-techval` | 200 | Yes |
| 4 | Industries We Serve | Industry | `/industries` | 200 | Yes |
| 5 | Pharmaceutical Validation, CQV, GMP Support & Turnkey Services | Service Overview | `/services` | 200 | Yes |
| 6 | Airflow Visualization Studies (AFVS) | Approved Service (01) | `/services/airflow-visualization` | 200 | Yes |
| 7 | Computer System Validation (CSV/CSA/PLC) | Approved Service (02) | `/services/computer-system-validation` | 200 | Yes |
| 8 | Pure Steam Quality Testing (PSQT) | Approved Service (03) | `/services/pure-steam-quality-testing` | 200 | Yes |
| 9 | Thermal Validation | Approved Service (04) | `/services/thermal-validation` | 200 | Yes |
| 10 | Temperature Mapping (Thermal Mapping) | Approved Service (05) | `/services/temperature-mapping` | 200 | Yes |
| 11 | Compressed Air & Gases Testing | Approved Service (06) | `/services/compressed-air-gas-validation` | 200 | Yes |
| 12 | HVAC Validation & Qualification | Approved Service (07) | `/services/hvac-cleanroom-validation` | 200 | Yes |
| 13 | Commissioning, Qualification & Validation (CQV) | Approved Service (08) | `/services/commissioning-qualification-validation` | 200 | Yes |
| 14 | GMP Support Services | Approved Service (09) | `/services/gmp-support-services` | 200 | Yes |
| 15 | Turnkey Pharmaceutical Projects | Approved Service (10) | `/services/turnkey-pharmaceutical-projects` | 200 | Yes |
| 16 | Projects & Case Studies | Corporate & Credibility | `/projects` | 200 | Yes |
| 17 | Clients & Core Partners | Corporate & Credibility | `/clients-partners` | 200 | Yes |
| 18 | Quality & Regulatory Compliance Alignment | Corporate & Credibility | `/quality-compliance` | 200 | Yes |
| 19 | Certifications & Registrations | Corporate & Credibility | `/certifications` | 200 | Yes |
| 20 | Company Profile & Capabilities Brochure | Resource | `/company-brochure` | 200 | Yes |
| 21 | Careers at Techval™ Services | Corporate & Credibility | `/careers` | 200 | Yes |
| 22 | Engineering & Compliance Insights | Insights | `/insights` | 200 | Yes |
| 23 | Risk-Based Computer System Validation (CSV/CSA/PLC) for SCADA & GxP Environments | Dynamic Article | `/insights/gamp-5-risk-based-csv-for-plc-scada-systems` | 200 | Yes |
| 24 | Integrating HVAC Qualification with Airflow Visualization (Smoke Studies) in GMP Suites | Dynamic Article | `/insights/hvac-cleanroom-qualification-and-smoke-studies` | 200 | Yes |
| 25 | Operationalizing ALCOA+ Data Integrity Across Hybrid and Electronic Quality Systems | Dynamic Article | `/insights/alcoa-plus-data-integrity-audit-readiness` | 200 | Yes |
| 26 | Best Practices for Warehouse Temperature Mapping and Cold Storage Qualification | Dynamic Article | `/insights/thermal-mapping-warehouses-and-cold-chains` | 200 | Yes |
| 27 | Contact Techval™ Services | Contact & Enquiry | `/contact` | 200 | Yes |
| 28 | Request a Technical Quotation | Contact & Enquiry | `/request-quote` | 200 | Yes |
| 29 | Privacy Policy & Terms of Use | Legal | `/privacy-terms` | 200 | Yes |
