# Techval™ Services — Corporate Website

**Tagline:** Where Technology Meets Trust.  
**Positioning:** Complete Solutions for Pharmaceutical Excellence  
**Target Domain:** [https://www.techval.in](https://www.techval.in)

---

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack, TypeScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Icons:** Lucide React + custom SVG brand icons
- **Animations:** Framer Motion (`prefers-reduced-motion` aware)
- **Email / Enquiry Backend:** Next.js Route Handler (`/api/enquiry`) + Nodemailer SMTP + rate limiting + honeypot protection + WhatsApp fallback (`https://wa.me/919759301333`)

---

## Complete Route Inventory (26+ Active Routes)

### Company Pages
- `/` — Home (10-section corporate landing architecture)
- `/about` — About Us
- `/why-techval` — Why Choose Techval (6 core pillars)
- `/industries` — Industries We Serve (Pharmaceutical, Biotechnology, Medical Devices, Hospitals & Healthcare)

### Service Pages
- `/services` — Complete Service Portfolio Overview
- `/services/turnkey-pharmaceutical-projects` — Service 01: Turnkey Pharmaceutical Projects (11 sub-services + 8-stage lifecycle)
- `/services/pharmaceutical-equipment` — Service 02: Pharmaceutical Equipment Supply (9 Cleanroom + 6 Process items with interactive filter)
- `/services/validation-qualification` — Service 03: Validation & Qualification Services (10 divisions)
- `/services/computer-system-validation` — Dedicated CSV Technical Scope (17 deliverables, 9 platforms, 7 frameworks)
- `/services/regulatory-compliance` — Service 04: Regulatory & Compliance Consulting (9 sub-services)
- `/services/engineering-it` — Service 05: Engineering & IT Solutions (6 sub-services + Calibration & Maintenance spotlight)
- `/services/pharmaceutical-software` — Service 06: Pharmaceutical Software Solutions (DMS, QMS, TMS)
- `/services/digital-marketing` — Service 07: Digital Marketing & Branding Solutions (5 sub-services)
- `/services/interior-workspace` — Service 08: Interior Design & Workspace Solutions (7 sub-services)
- `/services/epoxy-flooring-waterproofing` — Service 09: Epoxy Flooring & Waterproofing Solutions (6 sub-services + material note)

### Business, Credibility & Resource Pages
- `/projects` — Projects & Case Studies (NDA-honest state pending client case studies)
- `/clients-partners` — Clients & Core Partners (12 brochure-listed organizations; logo artwork staged pending brand authorization)
- `/quality-compliance` — Quality & Compliance (Regulatory alignment + ALCOA+ principles)
- `/certifications` — Certifications & Registrations (Brochure-listed claims with verification status)
- `/company-brochure` — Company Profile & Brochure (PDF viewer + direct download)
- `/careers` — Careers (Domain overview + general application channels)
- `/insights` & `/insights/[slug]` — Technical Briefs & Insights
- `/contact` — Contact Us (Rudrapur address, Google Maps link, Phone, Email, WhatsApp, LinkedIn, Contact Form)
- `/request-quote` — Request a Quote (Service-prefilled enquiry system)
- `/privacy-terms` — Privacy Policy & Terms of Use

### System & SEO Endpoints
- `/api/enquiry` — POST enquiry endpoint
- `/sitemap.xml` — Dynamic XML sitemap
- `/robots.txt` — Crawler directives

---

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Client Governance Flags (`src/data/company.ts`)

Unverified third-party partner logos, certificate documents, case studies, and vacancies are controlled centrally via `APPROVAL_FLAGS` in `src/data/company.ts`:

- `partnerLogosApproved`: `false` (staged files in `public/assets/partners/`)
- `certificatesVerified`: `false`
- `caseStudiesApproved`: `false`
- `activeVacanciesPublished`: `false`

See `docs/CLIENT_APPROVAL_CHECKLIST.md` and `docs/DEPLOYMENT_GUIDE.md` prior to production domain cutover.
