# Techval™ Services — V5 Original Image & Asset Inventory

**Branch:** `redesign/techval-v5`  
**Audit Date:** December 24, 2026  

---

## 1. Original Photorealistic WebP / JPG Assets (`public/assets/images/v5/`)

All 14 files below are locally stored, responsive `16:9` (1344–1600px) WebP images or social Open Graph JPEG (`1200x630`), verified loading (`complete: true`, `naturalWidth > 0`) in headless Chromium. All depictions are illustrative scenes, not photographs of actual Techval premises, staff, or client facilities.

| Subject / Target | Local Asset Path | Resolution / Size | ALT Text Summary | Status |
| :--- | :--- | :--- | :--- | :--- |
| Home Hero Banner | `/assets/images/v5/home-hero.webp` | Optimized WebP | Illustrative photograph: Indian pharmaceutical validation engineer inspecting a sterile stainless steel process skid | Active |
| Corporate / About Team | `/assets/images/v5/about-corporate.webp` | Optimized WebP | Illustrative photograph: Indian pharmaceutical engineers reviewing cleanroom facility blueprints | Active |
| Service 01 — Airflow Visualization (AFVS) | `/assets/images/v5/service-afvs.webp` | `1344x756` (90,912 B) | Illustrative photograph: Indian cleanroom engineer conducting a controlled unidirectional airflow visualization smoke study at a sterile Grade A workstation | Generated & Active |
| Service 02 — CSV / CSA / PLC | `/assets/images/v5/service-csv.webp` | `1344x756` (68,762 B) | Illustrative photograph: Indian automation validation engineer reviewing a GMP PLC/SCADA touchscreen control panel with validation tablet | Generated & Active |
| Service 03 — Pure Steam Quality Testing (PSQT) | `/assets/images/v5/service-psqt.webp` | `1344x756` (91,014 B) | Illustrative photograph: Indian utility validation engineer inspecting a stainless steel pure steam quality condenser test kit connected to a clean steam header | Generated & Active |
| Service 04 — Thermal Validation | `/assets/images/v5/service-thermal.webp` | `1344x756` (85,780 B) | Illustrative photograph: Indian validation specialist inspecting calibrated thermocouple feedthrough leads on a stainless pharmaceutical steam autoclave | Generated & Active |
| Service 05 — Temperature Mapping | `/assets/images/v5/service-temperature-mapping.webp` | `1344x756` (107,780 B) | Illustrative photograph: Indian validation technician placing a wireless calibrated temperature data logger on a cold-storage pharmaceutical warehouse rack | Generated & Active |
| Service 06 — Compressed Air & Gases | `/assets/images/v5/service-compressed-air-gas.webp` | `1344x756` (63,174 B) | Illustrative photograph: Indian validation engineer sampling Nitrogen (N2) and Clean Dry Air (CDA) drop valves using a stainless steel clean-gas manifold and meter | Generated & Active |
| Service 07 — HVAC Validation | `/assets/images/v5/service-hvac.webp` | `1344x756` (52,892 B) | Illustrative photograph: Gowned Indian HVAC validation technician measuring airflow velocity beneath a ceiling HEPA swirl diffuser with laser particle counter nearby | Generated & Active |
| Service 08 — CQV | `/assets/images/v5/service-cqv.webp` | `1344x756` (102,362 B) | Illustrative photograph: Indian validation engineers inspecting a sanitary SS316L pharmaceutical process vessel skid and qualification documentation | Generated & Active |
| Service 09 — GMP Support Services | `/assets/images/v5/service-gmp-support.webp` | Optimized WebP | Illustrative photograph: Indian QA specialist reviewing bound GMP protocols and quality management SOP records | Active |
| Service 10 — Turnkey Pharma Projects | `/assets/images/v5/service-turnkey.webp` | `1344x756` (71,816 B) | Illustrative photograph: Indian project engineers inspecting a modern modular pharmaceutical cleanroom corridor, pass boxes, and overhead utility piping | Generated & Active |
| Industry — Biotechnology | `/assets/images/v5/industry-biotechnology.webp` | `1344x756` (104,170 B) | Illustrative photograph: modern Indian biotechnology bioprocess laboratory with stainless bioreactor skids | Generated & Active |
| Open Graph / Social Card | `/assets/images/v5/og-techval-v5.jpg` | `1200x630` JPEG | Illustrative visual: Techval Services Indian pharmaceutical validation engineer in a sterile GMP cleanroom | Active |

---

## 2. Conceptual Engineering Schematics & Pending Quota-Blocked Photos

After generating **10 new V5 images cleanly** in parallel batches, `generate_image` hit **`HTTP 429 RESOURCE_EXHAUSTED` (quota resets after ~4h56m)**. Per Phase 04 rules, remaining slots use clean conceptual engineering schematics (`/assets/images/v3/*.svg`) with honest schematic ALT text, and the exact pending image prompts are queued below:

### Pending Photorealistic Generation Queue (Blocked by Model Quota HTTP 429)
1. **Industry — Pharmaceuticals** (currently `/assets/images/v3/pharma-industry.svg` schematic):  
   *Prompt:* "Wide 16:9 photorealistic architectural shot inside a modern Indian sterile pharmaceutical vial filling and formulation cleanroom seen through flush corridor glazing, stainless steel orbital-welded piping, laminar hood enclosure, cool clinical LED lighting, teal/navy panel trim."
2. **Industry — Medical Devices** (currently `/assets/images/v3/medical-device-industry.svg` schematic):  
   *Prompt:* "Wide 16:9 photorealistic editorial scene of an ISO-classified Indian medical device assembly and inspection cleanroom featuring ergonomic stainless workbenches, overhead HEPA modules, optical inspection station, and two gowned technicians with hairnets, masks, and blue nitrile gloves."
3. **Industry — Hospitals & Healthcare** (currently `/assets/images/v3/healthcare-industry.svg` schematic):  
   *Prompt:* "Wide 16:9 photorealistic architectural photo of a modern sterile hospital CSSD and pharmacy compounding suite with double-door stainless sterilizers, biosafety hood behind flush glazing, coved clean floors, subtle teal/navy accents."
4. **Engineering Utilities Scene + Equipment Detail Items** (`eq-*.svg` inside CQV / Turnkey interactive catalogue): Retained as labelled conceptual schematic plates until next image generation quota window or real client-supplied photography.

---

## 3. Genuine Brand Assets Preserved
- `/assets/branding/techval-mark.png`, `techval-logo-full.png`, `techval-icon-192.png`, `techval-icon-512.png`, `src/app/favicon.ico`
- `/assets/brochures/Techval-Services-Corporate-Brochure.pdf` (regenerated V5 clean 2-page PDF; original archived under `docs/backups/v3-removed-content/brochure/`). Notice `Techval_Services_Corporate_Brochure_V4_18_Pages.pdf` was not present in the repository or attachments.
