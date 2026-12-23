# Techval™ Services — Independent Live Website Audit Report

**Audited Live URL:** `https://techval-iota.vercel.app/`  
**Audit Mode:** Read-Only Independent Verification (No website source or deployment modifications made)  
**Audit Date:** December 20, 2026  

---

## 1. Exact Route & Page Count Breakdown

| Metric | Exact Count | Verification Basis |
| :--- | :---: | :--- |
| **Total Actual Static/SSR Content Pages** | **25** | Verified `page.tsx` routes in `src/app/` (Home, 6 Corporate, 1 Industry, 1 Services Overview, 10 Individual Services, 1 Projects, 1 Brochure, 1 Insights Index, 2 Contact/Quote, 1 Legal) |
| **Total Dynamic Article Pages (`/insights/[slug]`)** | **4** | Verified static-generated insight articles in `src/data/corporate.ts` and live DOM |
| **Total Actual Content Pages** | **29** | `25` static content pages + `4` dynamic article pages (matches `29` URLs in live `/sitemap.xml`) |
| **Total Technical Endpoints** | **5** | `/sitemap.xml`, `/robots.txt`, `/api/enquiry`, Custom 404 handler (`not-found.tsx`), and Company Brochure PDF |
| **Total Publicly Accessible Routes** | **33** | `29` content pages + `4` direct HTTP technical endpoints (`/sitemap.xml`, `/robots.txt`, `/api/enquiry`, Brochure PDF) — plus custom 404 handler on unmatched paths & `/favicon.ico` |
| **Total Successfully Tested Routes** | **34 / 34** | All `29/29` content pages (`HTTP 200`) + `5/5` technical endpoints (`sitemap.xml 200`, `robots.txt 200`, `api/enquiry 405/422/202`, `404 handler 404`, `Brochure PDF 200`) + `63/63` unique internal links (`200`) |

## 2. Executive Audit Verdict

- **Overall Status:** **Production-Ready Structure with 2 Pending Deployment Integrations** (Domain DNS/Canonical alignment to `www.techval.in`, and SMTP credentials for automated `/api/enquiry` email delivery).
- **Fully Functional Content Pages:** **27 of 29** content pages are fully functional across layout, content uniqueness, images, navigation, and responsiveness.
- **Partially Functional Content Pages:** **2 of 29** content pages (`/contact` and `/request-quote`) plus `/api/enquiry` are **Partially Functional**: client & server validation and WhatsApp/`mailto:` fallbacks work cleanly, while automated SMTP email transmission awaits Vercel SMTP environment variables (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`).
- **Broken Links / Console Errors / Duplicate Pages:** **0** broken internal links (`63/63` returned `200`), **0** duplicate `<title>` tags, **0** duplicate `<meta name="description">` tags, **0** uncaught JS page errors, **0** horizontal overflow issues across `390px`, `768px`, and `1440px`.

## 3. Key Technical & Governance Findings

1. **Sitemap & Canonical Domain Alignment:** Live `/sitemap.xml`, `/robots.txt`, and `<link rel="canonical">` tags output `https://www.techval.in/...` rather than `https://techval-iota.vercel.app/...`. Once DNS cutover to `www.techval.in` is completed, canonicals and sitemap URLs align seamlessly; while on the Vercel staging domain, crawlers see canonicals pointing to the target production domain.
2. **SMTP Email Delivery Status:** Submitting the live Request-a-Quote form on `/request-quote` returned the honest `Email Delivery Pending Server Configuration` notice with prefilled WhatsApp (`https://wa.me/919759301333`) and `mailto:infotechval3@gmail.com` alternatives.
3. **Client Approval Governance Controls (`APPROVAL_FLAGS`):** Partner logos on `/clients-partners`, formal ISO 9001:2015 / Udyam certificates on `/certifications`, case studies on `/projects`, and active job listings on `/careers` remain safely gated pending client verification, ensuring zero fabricated claims appear publicly.
4. **Interactive Controls Verified Live:** Services Mega Menu (`true`), Equipment Catalogue tabs (`All: 15`, `Cleanroom: 9`, `Process: 6`), Mobile Navigation Drawer (`true`), and Brochure PDF download (`HTTP 200`, `application/pdf`, `6,318,384` bytes).
5. **Image Verification Note:** All 29 pages have descriptive `alt` tags (`missing_alt: 0`). On `/about`, progressive image decode reported `complete: false` with non-zero dimensions (`48px`, `691px`, `1050px`) during the fast `domcontentloaded` pass; an explicit `load`-event re-check confirmed all 4 images on `/about` loaded with `complete: true`.

## 4. Complete Live Page Inventory (29 Content Pages)

| # | Page Name | Category | Live URL | HTTP | Title | Meta Description | Sitemap | Responsive | Functionality |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | Home | Main Corporate | [/](https://techval-iota.vercel.app/) | 200 | Techval™ Services | Pharmaceutical Engineering, Validation & Compliance | Present & Unique (190 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 2 | About Us | Main Corporate | [/about](https://techval-iota.vercel.app/about) | 200 | About Us — Pharmaceutical Engineering, Validation & Compliance | Techval™ Services | Present & Unique (183 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 3 | Why Choose Techval | Main Corporate | [/why-techval](https://techval-iota.vercel.app/why-techval) | 200 | Why Choose Techval — Six Core Execution Strengths | Techval™ Services | Present & Unique (223 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 4 | Industries We Serve | Industry | [/industries](https://techval-iota.vercel.app/industries) | 200 | Industries We Serve — Pharma, Biotech, Medical Devices & Healthcare | Techval™ Services | Present & Unique (209 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 5 | Services Overview | Service Overview | [/services](https://techval-iota.vercel.app/services) | 200 | Services — Engineering, Validation, Equipment & Compliance | Techval™ Services | Present & Unique (242 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 6 | Turnkey Pharmaceutical Projects | Individual Service | [/services/turnkey-pharmaceutical-projects](https://techval-iota.vercel.app/services/turnkey-pharmaceutical-projects) | 200 | Turnkey Pharmaceutical Projects — Concept to Commissioning | Techval™ Services | Present & Unique (212 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 7 | Pharmaceutical Equipment Supply | Individual Service | [/services/pharmaceutical-equipment](https://techval-iota.vercel.app/services/pharmaceutical-equipment) | 200 | Pharmaceutical Equipment Supply — Cleanroom & Process Equipment | Techval™ Services | Present & Unique (206 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 8 | Validation and Qualification Services | Individual Service | [/services/validation-qualification](https://techval-iota.vercel.app/services/validation-qualification) | 200 | Validation and Qualification Services — IQ/OQ/PQ, HVAC, Thermal & CSV | Techval™ Services | Present & Unique (234 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 9 | Computer System Validation (CSV) | Individual Service | [/services/computer-system-validation](https://techval-iota.vercel.app/services/computer-system-validation) | 200 | Computer System Validation (CSV) — GAMP 5 & 21 CFR Part 11 Services | Techval™ Services | Present & Unique (199 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 10 | Regulatory and Compliance Consulting | Individual Service | [/services/regulatory-compliance](https://techval-iota.vercel.app/services/regulatory-compliance) | 200 | Regulatory and Compliance Consulting — GMP Quality Systems & Audit Readiness | Techval™ Services | Present & Unique (231 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 11 | Engineering and IT Solutions | Individual Service | [/services/engineering-it](https://techval-iota.vercel.app/services/engineering-it) | 200 | Engineering and IT Solutions — SCADA, Networking & Calibration Support | Techval™ Services | Present & Unique (238 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 12 | Pharmaceutical Software Solutions | Individual Service | [/services/pharmaceutical-software](https://techval-iota.vercel.app/services/pharmaceutical-software) | 200 | Pharmaceutical Software Solutions — DMS, QMS & TMS Workflows | Techval™ Services | Present & Unique (202 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 13 | Digital Marketing and Branding Solutions | Individual Service | [/services/digital-marketing](https://techval-iota.vercel.app/services/digital-marketing) | 200 | Digital Marketing and Branding Solutions — Pharma & Healthcare Growth | Techval™ Services | Present & Unique (210 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 14 | Interior Design and Workspace Solutions | Individual Service | [/services/interior-workspace](https://techval-iota.vercel.app/services/interior-workspace) | 200 | Interior Design and Workspace Solutions — Corporate Offices & QC Labs | Techval™ Services | Present & Unique (232 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 15 | Epoxy Flooring and Waterproofing Solutions | Individual Service | [/services/epoxy-flooring-waterproofing](https://techval-iota.vercel.app/services/epoxy-flooring-waterproofing) | 200 | Epoxy Flooring and Waterproofing Solutions — Cleanroom & Industrial Floors | Techval™ Services | Present & Unique (220 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 16 | Projects and Case Studies | Project & Credibility | [/projects](https://techval-iota.vercel.app/projects) | 200 | Projects & Case Studies — Capability & Execution Framework | Techval™ Services | Present & Unique (223 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 17 | Clients and Core Partners | Main Corporate | [/clients-partners](https://techval-iota.vercel.app/clients-partners) | 200 | Clients and Core Partners | Techval™ Services | Present & Unique (144 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 18 | Quality and Compliance | Main Corporate | [/quality-compliance](https://techval-iota.vercel.app/quality-compliance) | 200 | Quality and Compliance — GMP, GAMP 5 & Data Integrity Alignment | Techval™ Services | Present & Unique (173 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 19 | Certifications and Registrations | Main Corporate | [/certifications](https://techval-iota.vercel.app/certifications) | 200 | Certifications and Registrations | Techval™ Services | Present & Unique (188 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 20 | Company Profile and Brochure | Resource | [/company-brochure](https://techval-iota.vercel.app/company-brochure) | 200 | Company Profile & Brochure (PDF Download) | Techval™ Services | Present & Unique (187 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 21 | Careers | Main Corporate | [/careers](https://techval-iota.vercel.app/careers) | 200 | Careers — Join Our Engineering & Validation Team | Techval™ Services | Present & Unique (176 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 22 | Blog and Insights | Blog & Insights | [/insights](https://techval-iota.vercel.app/insights) | 200 | Blog and Insights — Pharmaceutical Validation & GMP Technical Briefs | Techval™ Services | Present & Unique (195 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 23 | Article: Risk-Based CSV for PLC, HMI & SCADA | Dynamic Article | [/insights/gamp-5-risk-based-csv-for-plc-scada-systems](https://techval-iota.vercel.app/insights/gamp-5-risk-based-csv-for-plc-scada-systems) | 200 | Risk-Based Computer System Validation (CSV) for PLC, HMI, and SCADA Environments | Techval™ Services | Present & Unique (162 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 24 | Article: HVAC Qualification & Smoke Studies | Dynamic Article | [/insights/hvac-cleanroom-qualification-and-smoke-studies](https://techval-iota.vercel.app/insights/hvac-cleanroom-qualification-and-smoke-studies) | 200 | Integrating HVAC Qualification with Airflow Visualization (Smoke Studies) in GMP Suites | Techval™ Services | Present & Unique (153 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 25 | Article: ALCOA+ Data Integrity Audit Readiness | Dynamic Article | [/insights/alcoa-plus-data-integrity-audit-readiness](https://techval-iota.vercel.app/insights/alcoa-plus-data-integrity-audit-readiness) | 200 | Operationalizing ALCOA+ Data Integrity Across Hybrid and Electronic Quality Systems | Techval™ Services | Present & Unique (156 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 26 | Article: Warehouse Temperature Mapping | Dynamic Article | [/insights/thermal-mapping-warehouses-and-cold-chains](https://techval-iota.vercel.app/insights/thermal-mapping-warehouses-and-cold-chains) | 200 | Best Practices for Warehouse Temperature Mapping and Cold Storage Qualification | Techval™ Services | Present & Unique (152 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |
| 27 | Contact Us | Contact & Enquiry | [/contact](https://techval-iota.vercel.app/contact) | 200 | Contact Us — Rudrapur Office, Phone, WhatsApp & Email | Techval™ Services | Present & Unique (169 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Partially Functional (SMTP Pending Config) |
| 28 | Request a Quote | Contact & Enquiry | [/request-quote](https://techval-iota.vercel.app/request-quote) | 200 | Request a Quote — Technical Proposal & Consultation | Techval™ Services | Present & Unique (195 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Partially Functional (SMTP Pending Config) |
| 29 | Privacy Policy and Terms | Legal | [/privacy-terms](https://techval-iota.vercel.app/privacy-terms) | 200 | Privacy Policy and Terms of Use | Techval™ Services | Present & Unique (130 chars) | Yes (www.techval.in) | Pass (390px, 768px, 1440px) | Fully Functional |

## 5. Technical Endpoints Inventory (5 Endpoints — Listed Separately)

| ID | Endpoint Name | Live URL | Method | HTTP Status | Content-Type | Observed Details & Status |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- |
| T1 | XML Sitemap | [/sitemap.xml](https://techval-iota.vercel.app/sitemap.xml) | GET | 200 | `application/xml` | Contains 29 URLs (domain in <loc>: www.techval.in) |
| T2 | Robots Exclusion File | [/robots.txt](https://techval-iota.vercel.app/robots.txt) | GET | 200 | `text/plain; charset=utf-8` | User-Agent: * | Allow: / | Disallow: /api/ |  | Sitemap: https://www.techval.in/sitemap.xml |
| T3 | Enquiry Processing API | [/api/enquiry](https://techval-iota.vercel.app/api/enquiry) | POST (GET checked too) | GET 405 / Invalid POST 422 | `application/json` | Rejects GET (405) and invalid payload (422); validates and handles SMTP state honestly. |
| T4 | Custom 404 Error Page | [/* (unmatched route)](https://techval-iota.vercel.app/non-existent-audit-route-404) | GET | 404 | `text/html` | Custom 404 heading rendered: 'The Requested Page Could Not Be Located' |
| T5 | Company Brochure PDF | [/assets/brochures/Techval-Services-Corporate-Brochure.pdf](https://techval-iota.vercel.app/assets/brochures/Techval-Services-Corporate-Brochure.pdf) | GET | 200 | `application/pdf` | PDF size: 6,318,384 bytes |

## 6. Client-Ready Clickable Live URL Directory

1. **Home** (Main Corporate) — https://techval-iota.vercel.app/
2. **About Us** (Main Corporate) — https://techval-iota.vercel.app/about
3. **Why Choose Techval** (Main Corporate) — https://techval-iota.vercel.app/why-techval
4. **Industries We Serve** (Industry) — https://techval-iota.vercel.app/industries
5. **Services Overview** (Service Overview) — https://techval-iota.vercel.app/services
6. **Turnkey Pharmaceutical Projects** (Individual Service) — https://techval-iota.vercel.app/services/turnkey-pharmaceutical-projects
7. **Pharmaceutical Equipment Supply** (Individual Service) — https://techval-iota.vercel.app/services/pharmaceutical-equipment
8. **Validation and Qualification Services** (Individual Service) — https://techval-iota.vercel.app/services/validation-qualification
9. **Computer System Validation (CSV)** (Individual Service) — https://techval-iota.vercel.app/services/computer-system-validation
10. **Regulatory and Compliance Consulting** (Individual Service) — https://techval-iota.vercel.app/services/regulatory-compliance
11. **Engineering and IT Solutions** (Individual Service) — https://techval-iota.vercel.app/services/engineering-it
12. **Pharmaceutical Software Solutions** (Individual Service) — https://techval-iota.vercel.app/services/pharmaceutical-software
13. **Digital Marketing and Branding Solutions** (Individual Service) — https://techval-iota.vercel.app/services/digital-marketing
14. **Interior Design and Workspace Solutions** (Individual Service) — https://techval-iota.vercel.app/services/interior-workspace
15. **Epoxy Flooring and Waterproofing Solutions** (Individual Service) — https://techval-iota.vercel.app/services/epoxy-flooring-waterproofing
16. **Projects and Case Studies** (Project & Credibility) — https://techval-iota.vercel.app/projects
17. **Clients and Core Partners** (Main Corporate) — https://techval-iota.vercel.app/clients-partners
18. **Quality and Compliance** (Main Corporate) — https://techval-iota.vercel.app/quality-compliance
19. **Certifications and Registrations** (Main Corporate) — https://techval-iota.vercel.app/certifications
20. **Company Profile and Brochure** (Resource) — https://techval-iota.vercel.app/company-brochure
21. **Careers** (Main Corporate) — https://techval-iota.vercel.app/careers
22. **Blog and Insights** (Blog & Insights) — https://techval-iota.vercel.app/insights
23. **Article: Risk-Based CSV for PLC, HMI & SCADA** (Dynamic Article) — https://techval-iota.vercel.app/insights/gamp-5-risk-based-csv-for-plc-scada-systems
24. **Article: HVAC Qualification & Smoke Studies** (Dynamic Article) — https://techval-iota.vercel.app/insights/hvac-cleanroom-qualification-and-smoke-studies
25. **Article: ALCOA+ Data Integrity Audit Readiness** (Dynamic Article) — https://techval-iota.vercel.app/insights/alcoa-plus-data-integrity-audit-readiness
26. **Article: Warehouse Temperature Mapping** (Dynamic Article) — https://techval-iota.vercel.app/insights/thermal-mapping-warehouses-and-cold-chains
27. **Contact Us** (Contact & Enquiry) — https://techval-iota.vercel.app/contact
28. **Request a Quote** (Contact & Enquiry) — https://techval-iota.vercel.app/request-quote
29. **Privacy Policy and Terms** (Legal) — https://techval-iota.vercel.app/privacy-terms

### Technical & Resource Endpoints
- **T1. XML Sitemap** — https://techval-iota.vercel.app/sitemap.xml
- **T2. Robots Exclusion File** — https://techval-iota.vercel.app/robots.txt
- **T3. Enquiry Processing API** — https://techval-iota.vercel.app/api/enquiry
- **T4. Custom 404 Error Page** — https://techval-iota.vercel.app/non-existent-audit-route-404
- **T5. Company Brochure PDF** — https://techval-iota.vercel.app/assets/brochures/Techval-Services-Corporate-Brochure.pdf

## 7. Final Summary & Recommended Pre-Launch Actions

- **27 / 29 content pages** are **Fully Functional** on `https://techval-iota.vercel.app/`.
- **2 / 29 content pages** (`/contact`, `/request-quote`) and `/api/enquiry` are **Partially Functional** pending SMTP environment configuration in Vercel.
- **0 pages** require structural correction or bug fixes.
- **Pre-Cutover Actions:** (1) Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_EMAIL`, and `ENQUIRY_TO_EMAIL` in Vercel; (2) Connect `www.techval.in` DNS preserving existing MX/email records; (3) Review `docs/CLIENT_APPROVAL_CHECKLIST.md` to enable verified certificates, partner logos, case studies, and vacancies.
