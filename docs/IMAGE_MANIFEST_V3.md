# Techval™ V3 Asset Manifest & Old-to-New Migration Report

**Branch:** `redesign/techval-v3`  
**Zero Stale References Verified:** `0` references to `/assets/hero/`, `/assets/services/`, `/assets/industries/`, `/assets/equipment/`, or `og-techval.jpg` remain in `src/`. Obsolete generated/cropped folders were removed from `redesign/techval-v3` while remaining safely backed up on Git `main` (`d94f491`).

---

## 1. Preserved Official Client Materials (Untouched)
- `/assets/branding/techval-mark.png` — Official geometric Techval mark (client supplied)
- `/assets/branding/techval-logo-full.png` — Official horizontal `TECHVAL.` wordmark (extracted from official brochure)
- `/assets/branding/techval-icon-192.png` & `/assets/branding/techval-icon-512.png` — App/favicon derivatives of official mark
- `/assets/brochures/Techval-Services-Corporate-Brochure.pdf` — Original client brochure PDF (`6.32 MB`)
- `/assets/partners/*` — Staged brochure partner logos (disabled publicly via `APPROVAL_FLAGS.partnerLogosApproved = false`)

---

## 2. Newly Generated V3 Indian-Pharma Photoreal Editorial Assets (`public/assets/images/v3/`)

| File | Dimensions | Brand Placement / Disclosure | Prompt Summary | Impacted Routes |
| :--- | :---: | :--- | :--- | :--- |
| `home-hero.webp` | `1600×900` | Restrained Techval emblem composited on right-chest lab coat lapel; labelled `"Illustrative visual"` | Indian pharma validation engineer in cleanroom PPE inspecting stainless sterile process skid | `/`, `/company-brochure`, Brochure Concepts A/B/C |
| `about-team-concept.webp` | `1400×787` | Clean unbranded office concept; labelled `"Illustrative engineering review concept"` | Multidisciplinary Indian engineers reviewing cleanroom blueprints in modern meeting room | `/`, `/about`, Brochure Concepts A/B/C |
| `regulatory-compliance.webp` | `1400×787` | Clean desk & protocol binders; labelled `"Illustrative capability scene"` | Indian QA specialist reviewing spiral-bound validation protocols and SOP binders | `/services/regulatory-compliance`, `/services`, Brochure Concepts |
| `og-techval-v3.jpg` | `1200×630` | Derived from `home-hero.webp` | Social sharing / Open Graph metadata banner | Global metadata (`layout.tsx`) |

---

## 3. Image Generation Quota Blocker & Staged Engineering Schematic Plates

During Phase 03 execution, `generate_image` successfully produced the **3 new photoreal Indian-pharma visuals** above before returning **`HTTP 429 RESOURCE_EXHAUSTED` (quota resets after ~4h53m)**. Per V3 governance rules:
- Old Dec 20 AI images were **not** retained or disguised as completed V3 photos.
- **44 crisp, original engineering schematic SVG plates** were generated under `public/assets/images/v3/*.svg` covering every specialized validation page, industry sector, and all 15 equipment catalogue items—each clearly labelled as a conceptual engineering schematic.

### Queued Photographic Prompts (Ready for Generation Once Image Quota Resets)
1. `turnkey-pharma.webp`: Two Indian pharma engineers in coats & hard hats inspecting cleanroom glass partitions & SS piping.
2. `csv.webp`: Indian automation engineer reviewing PLC/SCADA trends in pharma control room.
3. `hvac-cleanroom.webp` & `hvac-detail.webp`: Gowned Indian cleanroom technician holding portable particle counter below ceiling HEPA diffuser.
4. `airflow-smoke-study.webp` & `afvs-detail.webp`: Grade A/B laminar flow tracer fog visualization observed by gowned Indian engineer.
5. `thermal-validation.webp` & `sterilization-validation.webp`: Indian technician checking thermocouple leads on stainless pharmaceutical steam autoclave.
6. `temperature-mapping.webp` & `thermal-mapping-detail.webp`: Cold storage warehouse shelving with calibrated data loggers.
7. `compressed-air-gas.webp` & `compressed-air-detail.webp`: Point-of-use compressed air sampling manifold with calibrated dew-point/particle instrumentation.
8. `calibration.webp`: Indian instrumentation technician at precision sensor calibration bench.
9. `cqv-equipment.webp`, `utility-qualification.webp`, `process-validation.webp`, `cleaning-validation.webp`: Domain-accurate Indian pharma qualification scenes.
10. `pharma-industry.webp`, `biotech-industry.webp`, `medical-device-industry.webp`, `healthcare-industry.webp`, `engineering-it.webp`, `pharma-software.webp`, `digital-marketing.webp`, `interior-workspace.webp`, `epoxy-waterproofing.webp`, and the 15 individual equipment photos (`eq-*.webp`).
