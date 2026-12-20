# Vercel Deployment & Domain Cutover Guide (`www.techval.in`)

> **Important:** Do **not** modify live DNS records, mail routing, or domain ownership settings without explicit authorization from Techval™ Services.

---

## 1. Vercel Project Configuration

1. Push this repository to a private GitHub/GitLab/Bitbucket repository owned by Techval™ Services.
2. Log in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import the repository with the following settings (auto-detected via `vercel.json`):
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
   - **Node.js Version:** `20.x` or `22.x` LTS

---

## 2. Environment Variables (Vercel Project Settings → Environment Variables)

Configure the following variables for **Production** (and Preview if desired):

| Variable | Example / Value | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.techval.in` | Canonical URL, Open Graph, and XML sitemap base |
| `ENQUIRY_TO_EMAIL` | `infotechval3@gmail.com` | Destination mailbox for `/api/enquiry` |
| `SMTP_HOST` | `smtp.gmail.com` (or client SMTP) | Outbound SMTP host |
| `SMTP_PORT` | `587` (STARTTLS) or `465` (SSL) | SMTP port |
| `SMTP_USER` | Client SMTP username | Authenticated sender account |
| `SMTP_PASS` | App Password / SMTP secret | Store encrypted in Vercel Secrets (never commit) |
| `SMTP_FROM_EMAIL` | Verified sender email | From header used by Nodemailer |

> **Note:** Until `SMTP_*` variables are populated, `/api/enquiry` validates inputs server-side, returns HTTP `202` with `emailDelivered: false`, and surfaces an honest notice with direct WhatsApp and `mailto:` fallback links.

---

## 3. Domain Connection (`www.techval.in` & `techval.in`)

1. In Vercel **Project Settings → Domains**, add:
   - `www.techval.in` (Primary)
   - `techval.in` (Redirect `308` to `https://www.techval.in`)
2. Preserve all existing **`MX`**, **`TXT` (SPF/DKIM/DMARC)**, and email-related DNS records at the domain registrar/DNS host.
3. Add only the web DNS records requested by Vercel:
   - **Apex (`@` / `techval.in`):** `A` record pointing to Vercel's recommended IP (typically `76.76.21.21` or the exact IP shown in Vercel Domains UI).
   - **Subdomain (`www`):** `CNAME` record pointing to `cname.vercel-dns.com` (or the project-specific Vercel CNAME).

---

## 4. SSL Verification & Post-Deploy Testing

1. Confirm Vercel marks both `techval.in` and `www.techval.in` as **Valid Configuration** with auto-provisioned Let's Encrypt TLS certificates.
2. Verify HTTPS redirect (`http://techval.in` → `https://www.techval.in`).
3. Verify `/sitemap.xml`, `/robots.txt`, and `/assets/brochures/Techval-Services-Corporate-Brochure.pdf` return HTTP `200`.
4. Submit a test enquiry on `/request-quote` after setting `SMTP_*` variables and confirm arrival in `infotechval3@gmail.com`.
