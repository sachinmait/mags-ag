# Project Log — Midnight Burgundy: The World of MAGS

**Institution:** Maharaja Agrasen Global School (MAGS), Sector-22, Rohini, Delhi – 110086  
**Stack:** Astro 5 · React 19 · TypeScript · Three.js / React Three Fiber / Drei / Postprocessing · GSAP + ScrollTrigger · Lenis · CSS View Transitions · Local JSON · Pagefind

---

## Iteration 0 — Source Audit, Privacy Protection & Architecture
- Audited `/Users/sachingupta/Downloads/mags-final-website`, `/Users/sachingupta/Downloads/mags-school-wp-20261130-104938-rpqvyb2qbnvi.wpress`, and Admissions 2027–28 Word documents (`ADMISSIONS 2027–28-2.docx`, `ADMISSIONS 2027–28.docx`, `admission criteria.docx`).
- Reconciled complete public institutional content from `plugins/mags-core/includes/real-content.php` into typed local JSON files under `src/data/`.
- Verified authentic school telephone numbers (`+91 89206 65645`, `011-8448186948`) directly from the permanent campus signboard photographed in `school-building.jpg`.
- Excluded private/staging artefacts found in the WordPress backup (`BOAT-INVOICE.pdf`, `vedantgangrade18@wpengine.local`, `wp_users`, theme staging zips, AI drafts).
- Generated an authoritative, branded single-page printable PDF (`public/downloads/MAGS_Admissions_2027-28_Guidelines.pdf`) directly from `ADMISSIONS 2027–28-2.docx`.

## Iteration 1 — Full Implementation & Real Browser / WebGL Audit
- Built all 10 static routes (`/`, `/our-school/`, `/leadership/`, `/academics/`, `/campus/`, `/admissions/`, `/galleries/`, `/resources/`, `/contact/`, `/search/`) with Astro 5 + React 19 + local `@fontsource` fonts + Pagefind static index (9 content pages, 1,074 indexed words).
- Built the real interactive 3D hero universe (`src/components/UniverseHero.tsx`): sculpted LatheGeometry diya chalice & animated GLSL golden flame, translucent physical burgundy glass sphere with Fresnel rim, 3 counter-inclined antique-gold orbital rings, 4 clickable destination star-nodes (`Learn`, `Discover`, `Create`, `Belong`), damped camera choreography, pointer/touch drag, and bloom postprocessing.
- Ran Playwright verification across 320, 390, 768, 1024, 1440, and 1920 px and **visually inspected every screenshot**.

### Issues Identified Through Visual Inspection (Iteration 1)
1. **Header brand lockup collision at 320px, 390px, and 1024px:** Full school name (`Maharaja Agrasen Global School`) collided with Search/Explore buttons on narrow phones and crowded the inline nav at 1024px (causing two-line pill wrapping).
2. **Full-Screen Navigation Overlay bleed-through:** Subtle header & hero bleed-through visible through the translucent top radial gradient of `#mags-nav-overlay`.
3. **Below-the-fold sections invisible prior to scroll in full-page captures:** GSAP `fromTo` immediately set `opacity: 0` on `[data-reveal]` elements before scroll, and `loading="lazy"` left sticky storytelling images unrendered before scroll.
4. **3D Stardust Particles rendered as tiny squares:** Default WebGL `PointsMaterial` without a circular radial alpha map rendered square dots instead of soft bokeh fireflies.
5. **Audience Switcher hydration timing:** `client:visible` delayed hydration until scrolled into view, causing fast clicks to miss the state switch.
6. **Search modal native browser cancel button:** Default blue WebKit `×` appeared beside our custom antique-gold Close button.
7. **Admissions 2027–28 PDF pagination:** Initial A4 PDF spilled 1 table row onto page 2; tightened layout to fit cleanly onto a single balanced A4 sheet.

## Iteration 2 — Visual, Motion & Ergonomic Refinements
- Added responsive short brand lockup (`MAGS`) below `540px` and elevated full inline desktop navigation breakpoint to `1200px` with `white-space: nowrap` — zero collisions or wrapping from `320px` through `1920px`. Added programmatic header bounding-box overlap assertion to `scripts/verify-site.mjs`.
- Made `.nav-overlay` 100% opaque Midnight Burgundy (`z-index: 1500`) and hid underlying `.site-header` while open.
- Added procedural circular radial-glow `CanvasTexture` to the 280 3D golden stardust embers in `UniverseHero.tsx`.
- Upgraded `MotionController.tsx` to use `immediateRender: false` on GSAP ScrollTrigger reveals and re-bind cleanly on `astro:page-load` for seamless Astro View Transitions — guaranteeing zero stuck-invisible sections anywhere on the site.
- Upgraded `AudienceExperience`, `ScrollStorytelling`, and `AdmissionsPointExplorer` to `client:idle` hydration and eager loading on primary above-the-fold / active frames.
- Styled out native `-webkit-search-cancel-button` on search inputs.
- Re-built static bundle + Pagefind index and re-ran full Playwright verification across all 6 viewports and all 10 routes.

## Iteration 3 — Final Visual Polish, TypeScript Cleanliness & Production Packaging
- Upgraded the Purpose & Heritage photographs (`teachers-day-07.jpg`, `patron.jpg`) in `src/pages/index.astro` to `loading="eager"` so full-page captures and immediate scrolling render 100% of imagery with zero blank placeholders.
- Refined the narrow-phone (`< 540px`) brand subtitle in `src/components/SiteHeader.tsx` and `src/styles/global.css` to omit the Devanagari suffix cleanly on ultra-compact viewports.
- Resolved all 8 TypeScript diagnostics (unused `React` default imports across 6 components, unused `state` parameter, and deprecated `MutableRefObject` in `UniverseHero.tsx`) — achieving **0 errors, 0 warnings, and 0 hints** across all 23 files under `astro check`.
- Updated `scripts/verify-site.mjs` to resolve paths via `import.meta.url` so automated verification runs cleanly from any working directory.
- Re-built static bundle + Pagefind index (`10 pages built`, `9 content pages / 1,074 words indexed in 0.038s`), re-ran full Playwright WebGL + 6-viewport + 10-route verification (**100% pass, 0 errors**), visually re-inspected updated screenshots, wrote `docs/AUTOMATED_TESTING_REPORT.md`, and packaged `mags-website-dist.zip`.
