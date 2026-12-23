# GXA Technology & Techval™ Client Approval & Handoff Guide (V3)

**Branch:** `redesign/techval-v3` (Commit ready for review; **NOT pushed to `main` or live `www.techval.in` yet**)

---

## 1. Client Confirmations Required Before Promoting Pending Items
1. **Pure Steam Quality Testing (PSQT):** Review internal non-indexed draft at `/preview/pure-steam-quality-testing`. Confirm if EN 285 / HTM 01-01 NCG, Dryness Fraction & Superheat testing should be promoted to `/services/pure-steam-quality-testing` and added to `sitemap.xml` (`APPROVAL_FLAGS.pureSteamQualityTestingApproved`).
2. **Nitrogen (N₂) Gas Validation:** Confirm dedicated Nitrogen purity/analyzer testing scope before lifting the confirmation badge on `/services/compressed-air-gas-validation` (`APPROVAL_FLAGS.nitrogenSpecificValidationApproved`).
3. **Computer Software Assurance (CSA):** Confirm if standalone FDA CSA consulting is offered (`APPROVAL_FLAGS.csaApproved`).
4. **Food / Microbiological / Air / Water Testing & "CM Services":** Confirm laboratory scope (direct vs third-party) and clarify what "CM Services" refers to (`SERVICE_APPROVAL_MATRIX.csv`).
5. **GAPM Reference (`gapmservices.com`):** Domain returned Wix 404 (*"This domain isn't connected to a site"*). Supply updated URL or screenshots if still needed.
6. **Brochure Sample Concept Selection:** Review the 3 original 2-page brochure PDFs under `docs/brochure_concepts/`:
   - `Techval-Brochure-Concept-A-NavyTeal.pdf`
   - `Techval-Brochure-Concept-B-ClinicalEditorial.pdf`
   - `Techval-Brochure-Concept-C-IndustrialPhoto.pdf`
7. **Remaining V3 Photoreal Assets:** 3 new Indian-pharma editorial scenes (`home-hero.webp`, `about-team-concept.webp`, `regulatory-compliance.webp`) were generated before hitting `generate_image` `HTTP 429` quota (`~4h53m` reset). All queued prompts are logged in `docs/IMAGE_MANIFEST_V3.md` while crisp conceptual engineering schematic plates (`public/assets/images/v3/*.svg`) serve every remaining slot cleanly.
8. **Credentials, Partner Logos, Case Studies & Careers:** `APPROVAL_FLAGS` in `src/data/company.ts` remain `false` until verified certificates, brand authorizations, NDA project briefs, and active job posts are supplied.

---

## 2. Deployment & Rollback Plan (For GXA Approval)
- **Preview Deployment:** Deploy `redesign/techval-v3` to a Vercel Preview URL first; keep `main` untouched until client sign-off.
- **SMTP Env Vars:** Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_EMAIL`, and `ENQUIRY_TO_EMAIL=infotechval3@gmail.com` in Vercel.
- **Domain Cutover:** Attach `www.techval.in` & `techval.in` only after GXA approval, preserving all existing `MX`, `SPF`, `DKIM`, and `DMARC` mail DNS records.
- **Instant Rollback:** `git checkout main` (commit `d94f491`) or revert Vercel production alias to the prior deployment.
