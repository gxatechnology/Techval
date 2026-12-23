# Techval™ Services — V5 Manual Deployment & Release Guide

**Verified Development Branch:** `redesign/techval-v5`  
**Planned Production Domain:** `https://www.techval.in/`  
**Current Preview / Main Branch Status:** `main` preserved untouched pending GXA Technology approval.

---

## 1. Release Blockers & Pre-Flight Approvals Required
1. **Production SMTP Mail Configuration:** `/api/enquiry` validates inputs and currently returns HTTP `202` (`integrationStatus: "pending_smtp_configuration"`, `emailDelivered: false`) when SMTP env vars are unset. Automated email delivery to `infotechval3@gmail.com` will remain inactive until all SMTP env vars below are set in Vercel. WhatsApp/phone/mailto fallbacks remain active.
2. **18-Page Brochure Verification:** `Techval_Services_Corporate_Brochure_V4_18_Pages.pdf` was not supplied alongside the repository. A clean 2-page capabilities PDF aligned strictly with the 10 approved services and zero unverified claims is published at `public/assets/brochures/Techval-Services-Corporate-Brochure.pdf`. Replace ONLY after reviewing the 18-page PDF against the approved 10-service scope and removing any version labels or unverified claims.
3. **Optional Post-Quota Image Replacement:** Replace the 3 remaining conceptual industry schematics (`Pharmaceuticals`, `Medical Devices`, `Hospitals & Healthcare`) once the `generate_image` quota resets (~4h56m) or when real authorized client photography is supplied.
4. **Registered Address & Optional Case Studies/Credentials:** Confirm `1st Floor, 73 MIG, Avas Vikas, Rudrapur, Uttarakhand 263153, India` and supply verified certificates, partner logo approvals, case studies, or active vacancies before enabling `APPROVAL_FLAGS` in `src/data/company.ts`.

---

## 2. Vercel Environment Variables (Names Only)
Configure these in **Vercel Project Settings -> Environment Variables**:
- `SMTP_HOST` (Production / Preview as authorized)
- `SMTP_PORT` (`587` or `465`)
- `SMTP_USER`
- `SMTP_PASS` (Sensitive secret — never commit to Git)
- `SMTP_FROM_EMAIL`
- `ENQUIRY_TO_EMAIL` (set to `infotechval3@gmail.com` for production)
- `NEXT_PUBLIC_SITE_URL` (`https://www.techval.in` for Production; leave unset or preview URL on Preview builds)
- `NEXT_PUBLIC_DISABLE_INDEXING` (`true` on temporary staging/preview environments; `false` or unset on approved `www.techval.in` production)

---

## 3. Manual PowerShell Review, Merge & Deployment Commands
Do **not** force-push or push directly without GXA approval. After reviewing the V5 preview deployment:

```powershell
# 1. Push development branch to GitHub to generate a Vercel Preview URL
git status
git push -u origin redesign/techval-v5

# 2. ONLY AFTER GXA APPROVAL OF V5 PREVIEW — fast-forward or merge cleanly into main
git checkout main
git pull origin main
git merge --no-ff redesign/techval-v5 -m "Release Techval V5 approved 10-service corporate website"
git push origin main
```

---

## 4. Production Cutover & Rollback Checklist
- [ ] Verify Vercel Preview deployment URL renders all 27 public routes, mega menu hover navigation, mobile bar, and brochure PDF cleanly.
- [ ] Confirm temporary preview deployments do not index (`robots.txt` disallows `/` when `VERCEL_ENV=preview` or `NEXT_PUBLIC_DISABLE_INDEXING=true`).
- [ ] Configure Production SMTP env vars and test one controlled enquiry submission to confirm HTTP `200` (`emailDelivered: true`).
- [ ] Point `www.techval.in` & apex `techval.in` DNS records to Vercel while preserving existing `MX`, `SPF`, `DKIM`, and `DMARC` mail records.
- [ ] Post-cutover, verify live `https://www.techval.in/sitemap.xml`, `https://www.techval.in/robots.txt`, and HTTP 307/308 redirects for `/certifications` -> `/quality-compliance` and `/clients-partners` -> `/about`.
- **Instant Rollback:** Reassign the previous Production deployment in the Vercel Dashboard **Deployments** tab, or locally revert `main` via `git revert -m 1 HEAD && git push origin main`.
