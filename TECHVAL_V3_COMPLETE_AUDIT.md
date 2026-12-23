# Techval™ Services — Final V3 Redesign & QA Report

**Branch:** `redesign/techval-v3` (Production `main` & live `https://techval-iota.vercel.app/` preserved untouched)
**Date:** December 23, 2026

## 1. Exact Route Counts & Classification

| Metric | Exact Count | Details |
| :--- | :---: | :--- |
| **Baseline Routes Preserved** | **29** | 25 static/SSR pages + 4 dynamic insight articles (`/insights/[slug]`) |
| **New Dedicated Validation Pages Added** | **11** | CQV, Utility, Process, Cleaning, HVAC & Cleanroom, Thermal, Temperature Mapping, Airflow Visualization (AFVS), Sterilization, Compressed Air & Gas, Calibration |
| **Total Public Content Pages** | **40** | All 40 returned HTTP `200` and are listed in `/sitemap.xml` |
| **Non-Indexed Staging Drafts** | **1** | `/preview/pure-steam-quality-testing` (`noindex, nofollow`, excluded from sitemap) |
| **Technical Endpoints** | **5** | `/sitemap.xml`, `/robots.txt`, `/api/enquiry`, Custom `404`, Brochure PDF |

## 2. QA, Responsive & Throttled Mobile Performance

- **TypeScript / ESLint / Next.js Build:** `tsc --noEmit`, `eslint`, and `next build` (`47/47` static/SSG/dynamic targets) passed with `0` errors.
- **Responsive Breakpoints (`320px, 390px, 480px, 768px, 1024px, 1280px, 1440px, 1920px`):** `0` horizontal overflows across all tested routes.
- **Mobile Sticky Contact Action Bar (`MobileContactBar`):** Verified `44px` tap targets for Call (`tel:+919759301333`), WhatsApp (`https://wa.me/919759301333`), and contextual Quote at `320px` and `390px`; confirmed it automatically hides when form inputs receive focus.
- **Image Integrity & Zero Stale Assets:** `0` broken images, `0` stale references to legacy `/assets/hero|services|industries|equipment/`, `0` broken internal links.
- **Throttled Mobile Timing (Slow 4G + 4x CPU at `390px`):** TTFB `155 ms`, DOMContentLoaded `718 ms`, First Contentful Paint `2184 ms`, Load `3522 ms`.

## 3. Complete 40 Public Routes + Technical Endpoints

| # | Page Name | Category | Status | Path | QA HTTP |
| :-: | :--- | :--- | :--- | :--- | :-: |
| 1 | Home | Main Corporate | Redesigned | `/` | 200 |
| 2 | About | Corporate & Credibility | Updated / Preserved | `/about` | 200 |
| 3 | Why Techval | Corporate & Credibility | Updated / Preserved | `/why-techval` | 200 |
| 4 | Industries We Serve | Industry | Redesigned | `/industries` | 200 |
| 5 | Services Overview & Filter | Service Overview | Redesigned | `/services` | 200 |
| 6 | Validation Qualification | Existing Service Page | Redesigned / Preserved | `/services/validation-qualification` | 200 |
| 7 | Computer System Validation | Existing Service Page | Redesigned / Preserved | `/services/computer-system-validation` | 200 |
| 8 | Airflow Visualization | New Dedicated Validation Page | Added (V3) | `/services/airflow-visualization` | 200 |
| 9 | Hvac Cleanroom Validation | New Dedicated Validation Page | Added (V3) | `/services/hvac-cleanroom-validation` | 200 |
| 10 | Thermal Validation | New Dedicated Validation Page | Added (V3) | `/services/thermal-validation` | 200 |
| 11 | Temperature Mapping | New Dedicated Validation Page | Added (V3) | `/services/temperature-mapping` | 200 |
| 12 | Compressed Air Gas Validation | New Dedicated Validation Page | Added (V3) | `/services/compressed-air-gas-validation` | 200 |
| 13 | Commissioning Qualification Validation | New Dedicated Validation Page | Added (V3) | `/services/commissioning-qualification-validation` | 200 |
| 14 | Utility Qualification | New Dedicated Validation Page | Added (V3) | `/services/utility-qualification` | 200 |
| 15 | Process Validation | New Dedicated Validation Page | Added (V3) | `/services/process-validation` | 200 |
| 16 | Cleaning Validation | New Dedicated Validation Page | Added (V3) | `/services/cleaning-validation` | 200 |
| 17 | Sterilization Validation | New Dedicated Validation Page | Added (V3) | `/services/sterilization-validation` | 200 |
| 18 | Calibration | New Dedicated Validation Page | Added (V3) | `/services/calibration` | 200 |
| 19 | Regulatory Compliance | Existing Service Page | Redesigned / Preserved | `/services/regulatory-compliance` | 200 |
| 20 | Turnkey Pharmaceutical Projects | Existing Service Page | Redesigned / Preserved | `/services/turnkey-pharmaceutical-projects` | 200 |
| 21 | Pharmaceutical Equipment | Existing Service Page | Redesigned / Preserved | `/services/pharmaceutical-equipment` | 200 |
| 22 | Engineering It | Existing Service Page | Redesigned / Preserved | `/services/engineering-it` | 200 |
| 23 | Interior Workspace | Existing Service Page | Redesigned / Preserved | `/services/interior-workspace` | 200 |
| 24 | Epoxy Flooring Waterproofing | Existing Service Page | Redesigned / Preserved | `/services/epoxy-flooring-waterproofing` | 200 |
| 25 | Pharmaceutical Software | Existing Service Page | Redesigned / Preserved | `/services/pharmaceutical-software` | 200 |
| 26 | Digital Marketing | Existing Service Page | Redesigned / Preserved | `/services/digital-marketing` | 200 |
| 27 | Projects | Corporate & Credibility | Updated / Preserved | `/projects` | 200 |
| 28 | Clients Partners | Corporate & Credibility | Updated / Preserved | `/clients-partners` | 200 |
| 29 | Quality Compliance | Corporate & Credibility | Updated / Preserved | `/quality-compliance` | 200 |
| 30 | Certifications | Corporate & Credibility | Updated / Preserved | `/certifications` | 200 |
| 31 | Company Profile & Brochure | Resource | Updated | `/company-brochure` | 200 |
| 32 | Careers | Corporate & Credibility | Updated / Preserved | `/careers` | 200 |
| 33 | Blog and Insights | Insights | Preserved | `/insights` | 200 |
| 34 | Gamp 5 Risk Based Csv For Plc Scada Systems | Dynamic Article | Preserved | `/insights/gamp-5-risk-based-csv-for-plc-scada-systems` | 200 |
| 35 | Hvac Cleanroom Qualification And Smoke Studies | Dynamic Article | Preserved | `/insights/hvac-cleanroom-qualification-and-smoke-studies` | 200 |
| 36 | Alcoa Plus Data Integrity Audit Readiness | Dynamic Article | Preserved | `/insights/alcoa-plus-data-integrity-audit-readiness` | 200 |
| 37 | Thermal Mapping Warehouses And Cold Chains | Dynamic Article | Preserved | `/insights/thermal-mapping-warehouses-and-cold-chains` | 200 |
| 38 | Contact | Contact & Enquiry | Updated (Prefill + Mobile Bar) | `/contact` | 200 |
| 39 | Request Quote | Contact & Enquiry | Updated (Prefill + Mobile Bar) | `/request-quote` | 200 |
| 40 | Privacy Policy & Terms | Legal | Preserved | `/privacy-terms` | 200 |

### Non-Indexed Staging Draft & Technical Endpoints
- **Draft (noindex):** `/preview/pure-steam-quality-testing` (HTTP `200`, `noindex, nofollow`)
- **T1 XML Sitemap:** `/sitemap.xml` (HTTP `200`, `40` URLs)
- **T2 Robots.txt:** `/robots.txt` (HTTP `200`, disallows `/api/` and `/preview/`)
- **T3 Enquiry API:** `/api/enquiry` (`GET 405`, empty `POST 422`, valid `POST 202` pending SMTP env config)
- **T4 Custom 404:** `/*` (HTTP `404`)
- **T5 Brochure PDF:** `/assets/brochures/Techval-Services-Corporate-Brochure.pdf` (HTTP `200`, `6,318,384` bytes)
