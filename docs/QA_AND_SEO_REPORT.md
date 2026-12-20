# Browser Testing, Accessibility, SEO & Performance Report

## 1. Automated Playwright Production Audit (`http://127.0.0.1:3130`)

Executed against the compiled Next.js 16 production server (`npm run start`) with Chromium headless:

- **Routes Tested (26 routes covering all 24 required pages + `/services` + insight detail):** `26 / 26` returned HTTP `200`.
- **Responsive Viewports Verified (Zero horizontal overflow):** `360px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`.
- **Console & Runtime Errors:** `0` console errors, `0` uncaught page errors.
- **Image Integrity:** `0` broken images (`complete && naturalWidth > 0` across all rendered routes).
- **Brochure Asset:** `/assets/brochures/Techval-Services-Corporate-Brochure.pdf` returned HTTP `200` (`application/pdf`).
- **Interactive Controls Verified:**
  - Desktop **Services Mega Menu** opens cleanly on hover/click and remains open without flicker.
  - **Mobile Navigation Drawer** opens cleanly at `390px` with expandable Services and Resources accordions.
  - **Equipment Catalogue Tabs** filter accurately between `All (15)`, `Cleanroom Equipment (9)`, and `Process Equipment (6)`.
  - **Request-a-Quote & Contact Form** validates required inputs client-side & server-side (`/api/enquiry`), detects unconfigured SMTP environment variables honestly (`emailDelivered: false`, HTTP `202`), and renders direct prefilled WhatsApp & `mailto:` fallback links.
  - **WhatsApp (`https://wa.me/919759301333`) & Telephone (`tel:+919759301333`)** links verified across header, consultation bands, contact page, quote page, and footer.

---

## 2. Technical SEO & Structured Data

- **Page-Specific Metadata:** Unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, and Open Graph tags configured across every route (`metadataBase: https://www.techval.in`, `/assets/branding/og-techval.jpg`).
- **Structured Data (JSON-LD):**
  - `Organization` schema in `src/app/layout.tsx` using verified brochure details.
  - `Service` schema in `src/components/ServicePageShell.tsx` on all 10 service routes.
  - `BreadcrumbList` schema in `src/components/Breadcrumbs.tsx`.
- **Crawlability:** `/sitemap.xml` (`200 OK`) and `/robots.txt` (`200 OK`) generated dynamically; custom branded `404` page implemented at `src/app/not-found.tsx`.

---

## 3. Performance & Accessibility Notes

- **Local Optimized Assets:** All brochure & studio imagery converted to `.webp` and served via Next.js `<Image />` with `AVIF`/`WebP` negotiation and explicit `sizes` attributes.
- **Typography:** `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` self-hosted via `next/font/google` (`display: swap`).
- **Accessibility:** Skip-to-main-content link, visible `:focus-visible` outlines, semantic landmarks (`header`, `nav`, `main`, `footer`), `aria-expanded` / `aria-haspopup` / `role="tab"` attributes, and `prefers-reduced-motion` support across CSS and Framer Motion.
- **Lighthouse Consideration:** Live Lighthouse scores against `www.techval.in` should be run after Vercel deployment and DNS cutover (note: embedding the 6.3 MB brochure PDF inside an `<iframe>` on `/company-brochure` is isolated to desktop viewports via `hidden md:block` so mobile performance remains lightweight).
