# Techval™ Services — Final V5 Production Correction & QA Audit

**Branch:** `redesign/techval-v5` (`main` preserved untouched until GXA approval)
**Audit Date:** December 24, 2026

---

## 1. Exact Route & Endpoint Classification

| Classification | Exact Count | Details |
| :--- | :---: | :--- |
| **Indexable Public Content Pages** | **27** | 10 specialist service pages + `/services` + 12 corporate/contact/resource/legal pages + 4 `/insights/[slug]` articles (all HTTP `200`, all in `/sitemap.xml`) |
| **Withdrawn-Claim Clean Redirects** | **2** | `/certifications` -> `/quality-compliance`, `/clients-partners` -> `/about` (verified) |
| **Removed Unrelated Routes** | **14** | Backed up under `docs/backups/v3-removed-content/`; all 14 verified HTTP `404` |
| **Technical Endpoints** | **6** | `/sitemap.xml` (`27` URLs), `/robots.txt`, `/api/enquiry`, `/favicon.ico`, Custom `404`, Brochure PDF (`3,577,199` B) |

---

## 2. Phase-by-Phase V5 Corrections Completed
- **Phase 01 (Mega Menu & Header):** Eliminated hover dead zone using continuous header-anchored container (`#desktop-services-megamenu`), full-width pointer bridge, cancellable `260ms` close timeout, single-panel state, viewport-aware scrolling (`max-h-[calc(100vh-116px)]`), Escape focus restoration, and verified diagonal pointer travel across all columns and links.
- **Phase 02 (Unverified Claims & Internal Labels Removed):** Stripped all `Pending Verification`, `Certificate Pending`, `ISO 9001:2015`, `Udyam`, `Brand Authorization Note`, `staged internally`, `V3/V4/V5`, `Strict 10-Service`, and competitor references from all rendered routes (`0` forbidden term hits across all 27 public pages). Kept factual Est. 2023 and 10–15 years specialist experience separated cleanly.
- **Phase 03 & 05 (10-Service Scope & Balanced Photographic Homepage):** Homepage streamlined with balanced photographic cards for all 10 services, compact GAMP 5 CSV highlight box, 4 industry cards, 8-stage execution lifecycle, 6 strengths, and clean brochure CTA.
- **Phase 04 (Original Visuals):** Generated 10 new Indian-pharma 16:9 images (`/assets/images/v5/service-*.webp` for all 10 services + `/assets/images/v5/industry-biotechnology.webp`) alongside existing `home-hero.webp`, `about-corporate.webp`, and `service-gmp-support.webp`. Documented `HTTP 429` quota limit for the 3 remaining industry cards.
- **Phase 06 (Company, Projects, Clients, Brochure & Address):** Withdrew unverified `/clients-partners` and `/certifications` showcases cleanly; restructured `/projects` as **Project Capabilities**; updated location everywhere to `Rudrapur, Uttarakhand 263153, India`; regenerated 2-page PDF brochure without unverified claims; noted 18-page PDF was not supplied in workspace.
- **Phase 07–09 (QA & SEO):** Verified across 11 viewports (`320`–`1920`, including `1366x768` and mobile landscape `667x375`) with `0` horizontal overflows, `0` broken images/links, `0` duplicate titles, `0` console/page errors, working server validation (`GET 405`, empty `POST 422`, valid `POST 202 pending_smtp_configuration`), and environment-aware preview indexing protection.

---

## 3. Verified 27 Public Content Routes

| # | Page Title (H1) | Category | Path | HTTP | Sitemap |
| :-: | :--- | :--- | :--- | :-: | :-: |
| 1 | Complete Solutions for Pharmaceutical Excellence | Main Corporate | `/` | 200 | Yes |
| 2 | A Focused Technical Partner for Regulated Environments | Corporate Profile | `/about` | 200 | Yes |
| 3 | Why Choose Techval™ Services | Corporate Strengths | `/why-techval` | 200 | Yes |
| 4 | Industries We Serve | Industries Served | `/industries` | 200 | Yes |
| 5 | Pharmaceutical Validation, CQV, GMP Support & Turnkey Services | Services Overview | `/services` | 200 | Yes |
| 6 | Airflow Visualization Studies (AFVS) | Pharmaceutical Service (AFVS) | `/services/airflow-visualization` | 200 | Yes |
| 7 | Computer System Validation (CSV/CSA/PLC) | Pharmaceutical Service (CSV/CSA/PLC) | `/services/computer-system-validation` | 200 | Yes |
| 8 | Pure Steam Quality Testing (PSQT) | Pharmaceutical Service (PSQT) | `/services/pure-steam-quality-testing` | 200 | Yes |
| 9 | Thermal Validation | Pharmaceutical Service (Thermal Validation) | `/services/thermal-validation` | 200 | Yes |
| 10 | Temperature Mapping (Thermal Mapping) | Pharmaceutical Service (Temperature Mapping) | `/services/temperature-mapping` | 200 | Yes |
| 11 | Compressed Air & Gases Testing | Pharmaceutical Service (Compressed Air & Gases) | `/services/compressed-air-gas-validation` | 200 | Yes |
| 12 | HVAC Validation & Qualification | Pharmaceutical Service (HVAC Validation) | `/services/hvac-cleanroom-validation` | 200 | Yes |
| 13 | Commissioning, Qualification & Validation (CQV) | Pharmaceutical Service (CQV) | `/services/commissioning-qualification-validation` | 200 | Yes |
| 14 | GMP Support Services | Pharmaceutical Service (GMP Support) | `/services/gmp-support-services` | 200 | Yes |
| 15 | Turnkey Pharmaceutical Projects | Pharmaceutical Service (Turnkey Pharma) | `/services/turnkey-pharmaceutical-projects` | 200 | Yes |
| 16 | Project Capabilities | Project Capabilities | `/projects` | 200 | Yes |
| 17 | Quality & Regulatory Compliance Alignment | Quality & Regulatory Frameworks | `/quality-compliance` | 200 | Yes |
| 18 | Company Profile & Brochure | Corporate Brochure | `/company-brochure` | 200 | Yes |
| 19 | Careers at Techval™ Services | Careers | `/careers` | 200 | Yes |
| 20 | Engineering & Compliance Insights | Technical Insights | `/insights` | 200 | Yes |
| 21 | Risk-Based Computer System Validation (CSV/CSA/PLC) for SCADA & GxP Environments | Technical Brief | `/insights/gamp-5-risk-based-csv-for-plc-scada-systems` | 200 | Yes |
| 22 | Integrating HVAC Qualification with Airflow Visualization (Smoke Studies) in GMP Suites | Technical Brief | `/insights/hvac-cleanroom-qualification-and-smoke-studies` | 200 | Yes |
| 23 | Operationalizing ALCOA+ Data Integrity Across Hybrid and Electronic Quality Systems | Technical Brief | `/insights/alcoa-plus-data-integrity-audit-readiness` | 200 | Yes |
| 24 | Best Practices for Warehouse Temperature Mapping and Cold Storage Qualification | Technical Brief | `/insights/thermal-mapping-warehouses-and-cold-chains` | 200 | Yes |
| 25 | Contact Techval™ Services | Contact Us | `/contact` | 200 | Yes |
| 26 | Request a Technical Quotation | Request a Quote | `/request-quote` | 200 | Yes |
| 27 | Privacy Policy & Terms of Use | Legal | `/privacy-terms` | 200 | Yes |
