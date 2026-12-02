# Maintenance & Static Deployment Guide

**Website:** Maharaja Agrasen Global School — *Midnight Burgundy: The World of MAGS*  
**Architecture:** 100% Static Multi-Page Application (Astro 5 + React 19 + TypeScript + Three.js / React Three Fiber + GSAP/ScrollTrigger + Lenis + CSS View Transitions + Pagefind)  
**Runtime Requirements:** None — zero backend, database, PHP, WordPress, ERP, or external API dependencies.

---

## 1. Local Development & Build Commands

```bash
# Install dependencies (Node.js 20+ recommended)
npm install

# Run local development server (http://localhost:4321)
npm run dev

# Build production static bundle + Pagefind local search index into dist/
npm run build

# Preview production static bundle locally
npm run preview

# Regenerate the single-page Admissions 2027–28 PDF after editing src/data/admissions.json
node scripts/generate-admissions-pdf.mjs

# Run full Playwright automated browser, WebGL, responsive & link verification suite
npm run test:e2e

# Check sitemap, robots.txt and canonical URLs in the built site
npm run test:seo
```

---

## 2. How to Update Institutional Content (No Code Changes Required)

All school content lives in clean, human-readable local JSON files under `src/data/`:

- **Admissions 2027–28 dates, age criteria, 100-point rules, documents:** `src/data/admissions.json`
  - After updating `src/data/admissions.json`, run `node scripts/generate-admissions-pdf.mjs` to automatically regenerate `public/downloads/MAGS_Admissions_2027-28_Guidelines.pdf`, then run `npm run build`.
- **School contact details, office hours, heritage, FAQs:** `src/data/school.json`
- **Leadership portraits & messages:** `src/data/leadership.json`
- **Academics, scholarships, counselling, campus facilities:** `src/data/academics.json`
- **Photo galleries & albums:** Add `.jpg`/`.webp` images to `public/images/` and register them in `src/data/galleries.json`.
- **Notices & downloadable PDFs:** Place PDF files in `public/downloads/` and add an entry in `src/data/resources.json`.
- **3D Hero destinations & homepage stories:** `src/data/universe.json`

Whenever you run `npm run build`, Pagefind automatically re-indexes all updated pages into `dist/pagefind/`.

---

## 3. Static Production Deployment

The GitHub Actions workflow deploys `main` to the `gh-pages` branch for the custom domain `https://mags.org.in/`. It builds with `SITE_URL=https://mags.org.in` and `SITE_BASE=/`, and writes the domain's `CNAME` on each deployment. If the domain changes, update both the workflow and the repository's Pages settings.

For a GitHub Pages project URL instead of the custom domain, build with `SITE_URL=https://sachinmait.github.io` and `SITE_BASE=/mags-ag`; assets and links must use the same base as the deployed URL.

Astro generates `sitemap-index.xml`, its sitemap files and `robots.txt` during the build. They use `SITE_URL` and `SITE_BASE`, as do canonical page URLs; the internal search page is excluded from the sitemap and marked `noindex`. Submit `https://mags.org.in/sitemap-index.xml` in Google Search Console after deployment. Crawlers only look for `robots.txt` at the host root, so a project hosted under a subpath also needs a host-root `robots.txt` pointing to its sitemap.

Upload the contents of `dist/` (or extract the provided `mags-website-dist.zip`) directly to any static hosting provider:

- **Cloudflare Pages / Netlify / Vercel (Static):** Point publish directory to `dist` (or upload `dist/` directly via drag-and-drop).
- **Apache / cPanel / Shared Hosting (`public_html`):** Extract `mags-website-dist.zip` directly into `public_html/`. Because Astro builds clean directory routes (`/admissions/index.html`, `/our-school/index.html`, etc.), every URL works out of the box without rewrite rules.
- **Nginx:** Serve `dist/` with standard `try_files $uri $uri/ =404;` and long cache headers on `/_astro/*` and `/images/*`.

### Zero External Runtime Dependencies
- All fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `Noto Serif Devanagari`) are bundled locally via `@fontsource` inside `dist/_astro/`.
- Three.js environment reflections use procedural local `<Lightformer>` studio lighting (no external HDR CDN calls).
- Search runs 100% locally via static Pagefind WebAssembly/index chunks in `dist/pagefind/`.
- No cookies, analytics trackers, third-party iframes, or server-side scripts are loaded.
