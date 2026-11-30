# Maharaja Agrasen Global School — *Midnight Burgundy: The World of MAGS*

Production-ready, 100% static website for **Maharaja Agrasen Global School (MAGS)**, 1, Lakhi Ram Park, Opp. Sector-22, Rohini, Delhi – 110086.

> **Hero Headline:** Every child is a world of possibilities.  
> **School Motto:** आत्म दीपो भवः — Be your own light.

---

## Architecture & Stack

- **Framework:** Astro 5 (`output: 'static'`) + React 19 + TypeScript (strict)
- **Interactive 3D Universe:** Three.js + React Three Fiber + Drei + Postprocessing (`Bloom`)
- **Motion & Scroll:** GSAP + ScrollTrigger + Lenis + Native CSS & Astro View Transitions
- **Search:** Pagefind static local search index (`dist/pagefind/`)
- **Typography:** 100% locally bundled `@fontsource/cormorant-garamond`, `@fontsource/plus-jakarta-sans`, and `@fontsource/noto-serif-devanagari`
- **Content:** Structured local JSON modules (`src/data/*.json`) — zero backend, database, WordPress, forms, ERP, authentication, or external API dependencies.

## Palette — Midnight Burgundy

| Role | Hex |
|---|---|
| Midnight | `#170E19` |
| Burgundy | `#54232E` |
| Antique Gold | `#C79B56` |
| Luminous Gold | `#EAC180` |
| Warm Ivory | `#F8F3E9` |

## Project Structure

```text
├── public/
│   ├── images/          # 49 authentic MAGS school photographs & official crest
│   └── downloads/       # Authoritative 2027–28 Guidelines PDF + 6 archive PDFs
├── src/
│   ├── components/      # UniverseHero (3D), SiteHeader, AudienceExperience, ScrollStorytelling, AdmissionsPointExplorer, GalleryShowcase, MotionController, SearchPageWidget
│   ├── data/            # Local JSON institutional datasets (school, admissions, leadership, academics, galleries, universe, resources)
│   ├── layouts/         # BaseLayout.astro (View Transitions + bundled fonts + footer)
│   ├── pages/           # 10 complete static routes
│   └── styles/          # global.css & universe-hero.css
├── scripts/
│   ├── generate-admissions-pdf.mjs  # Generates printable 2027–28 Guidelines PDF from JSON
│   └── verify-site.mjs              # Playwright WebGL, responsive (320–1920px), link & interaction test suite
├── docs/
│   ├── AUTOMATED_TESTING_REPORT.md
│   ├── CONTENT_MIGRATION_REPORT.md
│   ├── MAINTENANCE_AND_DEPLOYMENT.md
│   ├── PROJECT_LOG.md
│   └── test-report.json
├── screenshots/         # Visual verification captures across all viewports & interactions
└── dist/                # Production-ready static output (with dist/pagefind/)
```

## Quick Commands

```bash
npm install
npm run dev        # Local dev server
npm run build      # Static Astro build + Pagefind indexing -> dist/
npm run preview    # Preview built static dist/
npm run check      # TypeScript & Astro diagnostics
npm run test:e2e   # Full Playwright WebGL, responsive & link audit
```
