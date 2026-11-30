# Automated Testing & Verification Report

**Project:** Maharaja Agrasen Global School — *Midnight Burgundy: The World of MAGS*  
**Verification Date:** 30 November 2026 (`2026-11-30T17:18:50.391Z`)  
**Machine-Readable Telemetry:** `docs/test-report.json`  
**Verification Script:** `scripts/verify-site.mjs` (Playwright Chromium against locally served static `dist/`)

---

## 1. Executive Summary

| Verification Gate | Status | Verified Result |
|---|---|---|
| TypeScript & Astro Diagnostics (`npm run check`) | **PASS** | **0 errors, 0 warnings, 0 hints** across 23 files |
| Production Static Build (`npm run build`) | **PASS** | **10 static routes** generated in `dist/` (4.11s) |
| Pagefind Static Search Index (`dist/pagefind/`) | **PASS** | **9 content pages, 1,074 words** indexed in 0.038s |
| Real 3D WebGL Hero Rendering (R3F + Three.js + Bloom) | **PASS** | `webglReady: true`, `fallbackVisible: false`, 272–353 unique colors, 60–109 luminous gold pixels across all 6 viewports |
| Responsive Breakpoints (`320, 390, 768, 1024, 1440, 1920 px`) | **PASS** | **0 px** horizontal overflow, **0** header element collisions, **0** console/network errors |
| All 10 Routes & Image Integrity | **PASS** | **98** rendered `<img>` checks across 10 routes — **0 broken images**, **0 failed requests** |
| Interactive Flows (3D Destinations, Drag, Audience Switcher, Nav Overlay, Pagefind, 100-Point Explorer, Gallery Lightbox) | **PASS** | **100% pass** across all interactive flows |
| Downloadable PDFs (7 files) | **PASS** | All **7/7 PDFs** return HTTP `200` with verified `%PDF-` header signature |
| Reduced Motion Accessibility (`prefers-reduced-motion: reduce`) | **PASS** | `webglReady: true`, **0 runtime errors**, motion gracefully damped |

---

## 2. Build & Type-Check Verification

### 2.1 `npm run check` (`ASTRO_TELEMETRY_DISABLED=1 astro check`)
- **Files Checked:** 23 Astro / TypeScript / TSX source files
- **Errors:** `0`
- **Warnings:** `0`
- **Hints:** `0`

### 2.2 `npm run build` (`ASTRO_TELEMETRY_DISABLED=1 astro build && pagefind --site dist`)
- **Static Output Mode:** `output: "static"` → `dist/`
- **Generated Routes (10):**
  1. `/index.html`
  2. `/our-school/index.html`
  3. `/leadership/index.html`
  4. `/academics/index.html`
  5. `/campus/index.html`
  6. `/admissions/index.html`
  7. `/galleries/index.html`
  8. `/resources/index.html`
  9. `/contact/index.html`
  10. `/search/index.html`
- **Pagefind Indexing:** Indexed 1 language (`en`), 9 `data-pagefind-body` pages, 1,074 words in `0.038s`.

---

## 3. Real WebGL 3D Hero & Multi-Viewport Responsive Telemetry

Tested on a locally served production `dist/` build in real Chromium with hardware-accelerated / SwiftShader WebGL enabled and pixel sampling across the `<canvas>`:

| Viewport | Horizontal Overflow | Header Overlap | `webglReady` | `fallbackVisible` | Sampled Canvas Colors | Luminous Gold Core Pixels | Runtime / Network Errors |
|---|---:|---:|:---:|:---:|---:|---:|---:|
| `320 × 640` | `0 px` | `false` | `true` | `false` | `353` | `108` | `0 / 0` |
| `390 × 844` | `0 px` | `false` | `true` | `false` | `348` | `109` | `0 / 0` |
| `768 × 1024` | `0 px` | `false` | `true` | `false` | `291` | `72` | `0 / 0` |
| `1024 × 768` | `0 px` | `false` | `true` | `false` | `323` | `86` | `0 / 0` |
| `1440 × 900` | `0 px` | `false` | `true` | `false` | `281` | `75` | `0 / 0` |
| `1920 × 1080` | `0 px` | `false` | `true` | `false` | `272` | `60` | `0 / 0` |

---

## 4. Route-by-Route Audit (All 10 Static Pages)

Every route was loaded at desktop viewport, verified for semantic `<h1>`, zero horizontal overflow, zero broken images (`img.complete && img.naturalWidth > 0`), zero console errors, and zero failed HTTP requests:

| Route | Verified `<h1>` | Overflow | Images Verified | Broken Images | Errors |
|---|---|---:|---:|---:|---:|
| `/` | `Every child is a world of possibilities.` | `0 px` | 15 | 0 | 0 |
| `/our-school/` | `Our school & living heritage.` | `0 px` | 3 | 0 | 0 |
| `/leadership/` | `Voices of leadership.` | `0 px` | 5 | 0 | 0 |
| `/academics/` | `Beyond the textbook.` | `0 px` | 7 | 0 | 0 |
| `/campus/` | `Campus & facilities.` | `0 px` | 13 | 0 | 0 |
| `/admissions/` | `Admissions 2027–28.` | `0 px` | 2 | 0 | 0 |
| `/galleries/` | `Moments that make us.` | `0 px` | 46 | 0 | 0 |
| `/resources/` | `Notices & downloads.` | `0 px` | 2 | 0 | 0 |
| `/contact/` | `Visit our campus.` | `0 px` | 3 | 0 | 0 |
| `/search/` | `Find anything at MAGS.` | `0 px` | 2 | 0 | 0 |

---

## 5. Interactive Feature Verification

1. **3D Hero Destination Switching (`Learn`, `Discover`, `Create`, `Belong`):**
   - Clicking each destination pill updates `data-active-dest` and transitions the photographic Discovery Portal (`Discover` → `Create` → `Belong` → `Learn`) with damped camera choreography.
2. **3D Canvas Pointer Drag Interaction:**
   - Simulated drag gesture across `<canvas>` verified responsive without errors (`canvasDragOk: true`).
3. **Interactive Audience Switcher (`Parents` ↔ `Young Explorers`):**
   - Switching to `I'm a Young Explorer` updates heading live to `"Build, click, imagine and discover!"` (`switchedToChild: true`).
4. **Full-Screen Contextual Navigation Overlay:**
   - Opens cleanly opaque (`overlayVisible: true`) and closes cleanly (`overlayClosed: true`).
5. **Static Site Search (Pagefind):**
   - Query `"Balvatika"` inside search dialog returns **5 instant local results** with highlighted excerpts (zero external requests).
6. **Admissions 2027–28 Interactive 100-Point Explorer:**
   - Default `0–1 km` band displays `50` points; enabling Sibling (`+30`) and Staff Child (`+20`) updates dynamically to `100` points.
7. **School Galleries Lightbox:**
   - Clicking a gallery photo opens the keyboard-accessible full-screen lightbox (`lbOpen: true`).
8. **Reduced Motion Accessibility:**
   - Verified under Playwright `reducedMotion: 'reduce'` — WebGL renders stably with zero errors and paused ambient rotation.

---

## 6. Downloadable PDF Integrity Check (7 Files)

| File Path | HTTP Status | Size (Bytes) | Valid `%PDF-` Signature |
|---|---:|---:|:---:|
| `/downloads/MAGS_Admissions_2027-28_Guidelines.pdf` | 200 | 469,476 | Yes |
| `/downloads/Admission_Brochure_2026-27.pdf` | 200 | 2,999,954 | Yes |
| `/downloads/Fee_Structure_2026-27.pdf` | 200 | 2,121,393 | Yes |
| `/downloads/MAGS_Class_XI_Registration_Notice.pdf` | 200 | 1,446,638 | Yes |
| `/downloads/MAGS_Gurpurab_Holiday_Notice.pdf` | 200 | 1,432,751 | Yes |
| `/downloads/MAGS_Periodic_Test_II_Notice.pdf` | 200 | 1,836,380 | Yes |
| `/downloads/MAGS_Winter_Uniform_Notice.pdf` | 200 | 1,479,135 | Yes |

---

## 7. Visual Screenshot Inspection Log

All generated screenshots in `screenshots/` were manually inspected across iterations:
- `home-320.png`, `home-390.png`, `home-768.png`, `home-1024.png`, `home-1440.png`, `home-1920.png`
- `home-1440-full.png` (verified all 7 homepage bands, all photographs loaded, balanced spacing, and editorial rhythm)
- `home-1440-dest-discover.png`, `home-1440-dest-create.png`, `home-1440-dest-belong.png`, `home-1440-dest-learn.png`
- `home-1440-audience-explorer.png`
- `nav-overlay-1440.png`, `search-modal-1440.png`
- `page-our-school.png`, `page-leadership.png`, `page-academics.png`, `page-campus.png`, `page-admissions.png`, `page-galleries.png`, `page-resources.png`, `page-contact.png`, `page-search.png`
- `admissions-calculator-1440.png`, `gallery-lightbox-1440.png`
