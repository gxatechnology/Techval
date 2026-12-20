# Asset & Licensing Inventory — Techval™ Services Website

All assets are stored locally inside `public/assets/`. Zero external image URLs, hotlinked stock assets, or temporary cloud URLs are used anywhere in the codebase.

---

## 1. Branding & Official Brochure (`public/assets/branding/` & `public/assets/brochures/`)

| Local File | Source & Ownership | Status |
| :--- | :--- | :--- |
| `/assets/branding/techval-mark.png` | Client-supplied official geometric Techval mark (1254×1254 RGBA PNG) | Approved / Official |
| `/assets/branding/techval-logo-full.png` | Extracted `TECHVAL.` full wordmark from official brochure page 1 | Official Brochure Asset |
| `/assets/branding/techval-icon-192.png` | Derived 192×192 PNG icon from `techval-mark.png` | Official |
| `/assets/branding/techval-icon-512.png` | Derived 512×512 PNG icon from `techval-mark.png` | Official |
| `/assets/branding/og-techval.jpg` | 1200×630 Open Graph banner derived from official brochure team visual | Official Brochure Asset |
| `/assets/brochures/Techval-Services-Corporate-Brochure.pdf` | Official client-supplied `Techval Service.pdf` corporate brochure | Approved / Official |

---

## 2. Brochure Hero & Service Visuals (`public/assets/hero/` & `public/assets/services/`)

All files converted and optimized to `.webp` directly from embedded imagery in `Techval Service.pdf`:

- `/assets/hero/hero-cleanroom-engineer.webp`
- `/assets/hero/hero-full-brochure.webp`
- `/assets/hero/cta-engineer.webp`
- `/assets/services/about-techval-team.webp`
- `/assets/services/turnkey-projects.webp`
- `/assets/services/workspace-glass-banner.webp`
- `/assets/services/regulatory-compliance.webp`
- `/assets/services/engineering-it-scada.webp`
- `/assets/services/pharma-software-dashboard.webp` *(conceptual UI illustration from brochure)*
- `/assets/services/digital-marketing.webp`
- `/assets/services/interior-qc-lab.webp`
- `/assets/services/epoxy-flooring.webp`

---

## 3. Industries Photography (`public/assets/industries/`)

Custom generated original studio photography (stored locally as `.webp`, zero external dependencies):

- `/assets/industries/pharmaceutical.webp`
- `/assets/industries/biotechnology.webp`
- `/assets/industries/medical-devices.webp`
- `/assets/industries/hospitals-healthcare.webp`

---

## 4. Pharmaceutical Equipment Catalogue (`public/assets/equipment/`)

### Generated Studio Industrial Photography (9 items)
- `ahu.webp`, `dynamic-pass-box.webp`, `static-pass-box.webp`, `laminar-air-flow.webp`, `rlaf.webp`, `biosafety-cabinet.webp`, `air-shower.webp`, `hepa-modules.webp`, `sterile-vessels.webp`

### Derived High-Resolution Crops from Brochure & Studio Sources (6 items)
- `cleanroom-panels.webp`, `cip-sip-system.webp`, `mixing-storage-vessels.webp`, `pressure-filtration-vessels.webp`, `transfer-systems.webp`, `ss-fabrication-piping.webp`

---

## 5. Staged Partner Logos (`public/assets/partners/`) — Pending Brand Authorization

Extracted from `Techval Service.pdf` page 2 and staged locally (currently disabled on public UI via `APPROVAL_FLAGS.partnerLogosApproved = false`):
`macleods.png`, `parrish.jpg`, `eurolife.jpg`, `aarge.jpg`, `unoscott.jpg`, `zeon.jpg`, `puniska.jpg`, `immacule.jpg`, `norex.jpg`, `saludcare.png`, `tirupati.jpg`, `riken.jpg`.
