# Client Approval & Outstanding Integration Checklist

Before publishing to `https://www.techval.in`, review and confirm each item below with Techval™ Services leadership.

---

## 1. Brand Authorization & Third-Party Logos
- [ ] Confirm written authorization from each organization listed in `Techval Service.pdf` (`Macleods`, `Parrish Pharmaceutical`, `Eurolife Healthcare`, `Aarge Healthcraft`, `Unoscott`, `Zeon`, `Puniska Injectables`, `Immaculé`, `Norex`, `SaludCare`, `Tirupati`, `Riken`) to display their corporate logo artwork publicly.
- [ ] Verify exact brand spellings and relationship descriptions (no invented project stories).
- [ ] Once approved, set `APPROVAL_FLAGS.partnerLogosApproved = true` in `src/data/company.ts`.

## 2. Certifications & Business Registrations
- [ ] Provide verified copy and certificate number/validity of **ISO 9001:2015** Quality Management System certification (if formal seal/number is to be published).
- [ ] Provide **Udyam Registration** certificate details if registration number is to be displayed.
- [ ] Once verified, update `CREDENTIALS` and set `APPROVAL_FLAGS.certificatesVerified = true` in `src/data/company.ts`.

## 3. Projects, Case Studies & Careers
- [ ] Supply client-approved project summaries (scope, facility type, anonymized or approved client name) for `/projects` and set `APPROVAL_FLAGS.caseStudiesApproved = true`.
- [ ] Confirm active hiring vacancies (title, location, experience, description) for `/careers` and configure résumé intake storage if file uploads are desired.

## 4. Material System Disclosures (Epoxy Flooring)
- [ ] Confirm whether Techval™ Services holds formal applicator/partner status with **Sika**, **BASF**, or **Fosroc**; otherwise keep the current non-dealership material specification note on `/services/epoxy-flooring-waterproofing`.

## 5. Email Delivery & Domain Cutover
- [ ] Provision SMTP credentials (or Gmail App Password / transactional email relay such as Resend/SES) in Vercel Environment Variables for `infotechval3@gmail.com`.
- [ ] Confirm Vercel DNS records while preserving existing MX/SPF/DKIM email records on `techval.in`.
- [ ] Confirm brochure typography/typos reviewed (note: brochure PDF typos such as "quaility", "Engininering", "Samrt", "laboratotied", and "Calibratory" have already been corrected across website copy; client may wish to update the downloadable PDF source file as well).
