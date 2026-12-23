# Techval™ Services V3 — Original Design System & Information Architecture

## 1. Visual Identity & Color Tokens (Derived from Official Techval Mark)

Official Techval Mark sampled hex values:
- Top-left quadrant: `#02D3B1` (bright teal-emerald)
- Top-right quadrant: `#048EB1` (clinical cyan-teal)
- Bottom-left quadrant: `#0287B8` (cerulean blue)
- Bottom-right quadrant: `#0144BB` (deep engineering blue)

### Tuned Accessible Corporate Palette
| Token | Hex | Role & WCAG Contrast |
| :--- | :--- | :--- |
| `--tv-navy` | `#10263A` | Primary structural dark navy (headers, validation matrices, footer) |
| `--tv-navy-deep` | `#0A1A29` | Deep backdrop for diagrams & top contact strip |
| `--tv-teal` | `#087F66` | Primary CTA fill & active accent (`5.0:1` with `#FFFFFF`) |
| `--tv-teal-hover` | `#066652` | Primary CTA hover state (`6.8:1` with `#FFFFFF`) |
| `--tv-teal-bright` | `#2DD4BF` | Accent highlight on dark `#10263A` surfaces (`10.2:1`) |
| `--tv-blue` | `#075985` | Secondary technical accent & interactive links (`7.4:1` on white) |
| `--tv-surface` | `#FFFFFF` | Primary clinical white surface |
| `--tv-surface-muted` | `#F4F7F8` | Clean laboratory steel-tinted neutral surface |
| `--tv-surface-warm` | `#F7F6F1` | Subtle protocol/specification sheet contrast surface |
| `--tv-ink` | `#18222C` | High-contrast primary body & heading ink (`15.6:1` on white) |
| `--tv-ink-muted` | `#475569` | Secondary technical copy (`7.0:1` on white) |
| `--tv-border` | `#D7E0E4` | Hairline architectural rule |

---

## 2. Typography & Layout Principles
- **Headings:** `Plus Jakarta Sans` (weights 600, 700, 800; tight `-0.02em` tracking).
- **Body:** `Inter` (16px base, `1.6` line-height, max 72ch measure).
- **Technical Codes / Standards:** `JetBrains Mono` (only for standard IDs, unit tags, and division codes).
- **Aesthetic Direction:** Clinical editorial authority—crisp architectural rules, full-bleed Indian GMP facility photography, custom SVG technical diagrams (8-stage CQV lifecycle, 3D warehouse logger grid, cleanroom pressure cascade, GAMP 5 V-Model), zero generic AI card clutter, zero fake metrics.

---

## 3. V3 Information Architecture (40 Verified Content Pages + Private PSQT Preview)

### Family A — Primary Specialist Pillar: Pharmaceutical Validation & Qualification (12 Routes)
1. `/services/validation-qualification` (Validation & Qualification Overview)
2. `/services/computer-system-validation` (CSV — 17 deliverables + 9 systems)
3. `/services/airflow-visualization` (AFVS / Smoke Studies — **New Dedicated Page**)
4. `/services/hvac-cleanroom-validation` (HVAC & Cleanroom Validation — **New Dedicated Page**)
5. `/services/thermal-validation` (Thermal Validation — **New Dedicated Page**)
6. `/services/temperature-mapping` (Temperature Mapping — **New Dedicated Page**)
7. `/services/compressed-air-gas-validation` (Compressed Air & Gas Validation — **New Dedicated Page**, with approval-gated Nitrogen subsection)
8. `/services/commissioning-qualification-validation` (CQV & Equipment Qualification — **New Dedicated Page**)
9. `/services/utility-qualification` (Pharmaceutical Utility Qualification — **New Dedicated Page**)
10. `/services/process-validation` (Process Validation — **New Dedicated Page**)
11. `/services/cleaning-validation` (Cleaning Validation — **New Dedicated Page**)
12. `/services/sterilization-validation` (Sterilization Validation — **New Dedicated Page**)
13. `/services/calibration` (Calibration Services — **New Dedicated Page**)

### Family B — GMP Consulting, Turnkey & Facility Engineering (6 Routes)
14. `/services/regulatory-compliance` (GMP & Regulatory Compliance Consulting)
15. `/services/turnkey-pharmaceutical-projects` (Turnkey Pharmaceutical Projects)
16. `/services/pharmaceutical-equipment` (Pharmaceutical Equipment Supply — 15-item catalogue)
17. `/services/engineering-it` (Engineering & IT Solutions)
18. `/services/interior-workspace` (Interior Design & Workspace Solutions)
19. `/services/epoxy-flooring-waterproofing` (Epoxy Flooring & Waterproofing Solutions)

### Family C — Secondary Digital & Business Solutions (2 Routes)
20. `/services/pharmaceutical-software` (DMS / QMS / TMS Workflow Concepts)
21. `/services/digital-marketing` (Digital Marketing & Corporate Branding)

### Corporate, Industry, Resources & Conversion (19 Routes)
- `/` (Home), `/about`, `/why-techval`, `/industries`, `/services` (Filterable Services Directory)
- `/projects`, `/clients-partners`, `/quality-compliance`, `/certifications`, `/company-brochure`, `/careers`
- `/insights` + 4 `/insights/[slug]` articles
- `/contact`, `/request-quote`, `/privacy-terms`
- **Total Verified Public Content Pages:** `40` (21 service routes + 19 corporate/industry/insight/contact/legal routes).

### Non-Indexed Client Approval Draft (Excluded from Sitemap & Public Nav)
- `/preview/pure-steam-quality-testing` (`robots: noindex, nofollow`, clearly labeled `DRAFT — PENDING CLIENT SCOPE CONFIRMATION`).

### Technical Endpoints (5 Separate Endpoints)
- `/sitemap.xml`, `/robots.txt`, `/api/enquiry`, Custom `404` (`not-found.tsx`), `/assets/brochures/Techval-Services-Corporate-Brochure.pdf`.
