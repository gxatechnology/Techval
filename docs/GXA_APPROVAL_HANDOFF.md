# GXA Technology & Techval™ Client Approval & Handoff Guide (V4)

**Branch:** `redesign/techval-v3` (**NOT merged or pushed to `main` or live `www.techval.in` yet**)
**Approved Reference Sources:** `https://cleanstep.in/` and client-provided PharmaGenics screenshot.

---

## 1. Summary of V4 Service Corrections Applied
1. **Strict 10-Service Portfolio Enforced:**
   1. Airflow Visualization Studies (AFVS) — `/services/airflow-visualization`
   2. Computer System Validation (CSV/CSA/PLC) — `/services/computer-system-validation`
   3. Pure Steam Quality Testing (PSQT) — `/services/pure-steam-quality-testing`
   4. Thermal Validation — `/services/thermal-validation`
   5. Temperature Mapping (Thermal Mapping) — `/services/temperature-mapping`
   6. Compressed Air & Gases Testing (Compressed Air, Nitrogen N₂, O₂, CO₂, CDA, Process/Instrument Air & Medical Gases) — `/services/compressed-air-gas-validation`
   7. HVAC Validation & Qualification — `/services/hvac-cleanroom-validation`
   8. Commissioning, Qualification & Validation (CQV — Facilities, Utilities, Process & Containment Equipment, Lab Equipment & Vent Filter Integrity Testing) — `/services/commissioning-qualification-validation`
   9. GMP Support Services (GMP Support, Pharma Consulting, Training Programs & Third-Party Audits) — `/services/gmp-support-services`
   10. Turnkey Pharmaceutical Projects — `/services/turnkey-pharmaceutical-projects`
2. **Removed Unrelated Standalone Pages (Backed up in `docs/backups/v3-removed-content/`):**
   - `/services/digital-marketing` (`404`)
   - `/services/interior-workspace` (`404`)
   - `/services/epoxy-flooring-waterproofing` (`404`)
   - `/services/engineering-it` (`404`)
   - `/services/pharmaceutical-software` (`404`)
   - `/services/pharmaceutical-equipment` (`404`)
   - `/services/validation-qualification` (`404`)
   - `/services/regulatory-compliance` (`404`)
   - `/services/utility-qualification` (`404`)
   - `/services/process-validation` (`404`)
   - `/services/cleaning-validation` (`404`)
   - `/services/sterilization-validation` (`404`)
   - `/services/calibration` (`404`)
   - `/preview/pure-steam-quality-testing` (`404`)
3. **Equipment & Software Re-Housed Appropriately:**
   - Cleanroom & Process Equipment coverage (15 units: AHU, Dynamic/Static Pass Boxes, LAF, RLAF, BSC, Air Showers, Terminal HEPA Modules, Cleanroom Panels, Vessels, CIP/SIP, Mixing/Filtration/Transfer Skids, SS Piping) retained strictly inside **CQV (08)** and **Turnkey Pharmaceutical Projects (10)**.
   - DMS / QMS / TMS / LIMS / ERP software workflows retained strictly inside **Computer System Validation (02)** and **GMP Support Services (09)**—no standalone software sales.
4. **Updated Corporate Brochure PDF:** `public/assets/brochures/Techval-Services-Corporate-Brochure.pdf` regenerated for the strict 10-service V4 portfolio (`3,577,297` bytes; original backed up in `docs/backups/v3-removed-content/brochure/`).

---

## 2. Pending Credential / Third-Party Flags (`APPROVAL_FLAGS` in `src/data/company.ts`)
- `partnerLogosApproved`: `false` (displaying text list cleanly until signed logo consent)
- `certificatesVerified`: `false` (ISO 9001:2015 and Udyam labelled *Verification Pending* until certificates supplied)
- `caseStudiesApproved`: `false` (no fabricated case studies)
- `activeVacanciesPublished`: `false` (no fabricated job openings)
- `teamGalleryPhotosApproved`: `false` (illustrative Indian pharma imagery clearly captioned)

---

## 3. Deployment & Rollback Plan (After GXA Approval)
- **Preview Deployment:** Deploy `redesign/techval-v3` to a Vercel Preview URL first; keep `main` untouched until client sign-off.
- **SMTP Env Vars:** Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_EMAIL`, and `ENQUIRY_TO_EMAIL=infotechval3@gmail.com` in Vercel.
- **Instant Rollback:** Keep `main` (`d94f491`) as production alias until sign-off; post-merge rollback via prior Vercel deployment alias or git revert.
