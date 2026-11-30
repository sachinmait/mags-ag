# Content Migration & Privacy Protection Report

**Institution:** Maharaja Agrasen Global School (MAGS), Sector-22, Rohini, Delhi – 110086  
**Project:** Midnight Burgundy — The World of MAGS (Static Production Website)  
**Migration Date:** 30 November 2026

---

## 1. Source Audit & Reconciliation

Three authoritative institutional sources were audited, reconciled, and structured into local JSON data modules (`src/data/*.json`):

1. **WordPress Backup Archive (`mags-school-wp-20261130-104938-rpqvyb2qbnvi.wpress`)**
   - Inspected `plugins/mags-core/includes/real-content.php`, `settings.php`, theme templates, `database.sql` (published public entries only), and `uploads/`.
   - Reconciled complete institutional narratives that had been abridged in earlier static prototypes, including the full Legend of Maharaja Agrasen ("one brick, one coin"), the 1998–2024 Maharaja Agrasen Technical Education Society (MATES) continuum, five-dimension student counselling, Merit & Merit-cum-Means scholarships, full leadership pull-quotes, and all six photo gallery albums.
2. **Existing Static Prototype (`mags-final-website/`)**
   - Audited all 8 HTML files, authentic school photographs, brand crest (`logo.png`), and 6 archived PDF notices/brochures.
   - Verified official school telephone numbers (`+91 89206 65645`, `011-8448186948`) directly against the permanent campus signboard visible in `school-building.jpg`.
3. **Admissions 2027–28 Official Documents (`ADMISSIONS 2027–28-2.docx` vs earlier drafts)**
   - Reconciled `ADMISSIONS 2027–28-2.docx` (latest revision, 16:49) against earlier drafts (`ADMISSIONS 2027–28.docx` and `admission criteria.docx`).
   - Adopted the authoritative 100-point matrix from `ADMISSIONS 2027–28-2.docx` (Distance 0–1 km: 50 pts / 1–3 km: 40 pts / >3 km: 30 pts + Sibling: 30 pts + School Staff: 20 pts = 100 points total), 25% EWS/DG/CWSN reservation, DoE prohibited-practices charter, indicative timeline (1 Dec 2026 – 12 Mar 2027), and required documents checklist.
   - Generated a single-page branded printable PDF (`public/downloads/MAGS_Admissions_2027-28_Guidelines.pdf`) directly from the verified JSON dataset.

---

## 2. Privacy & Security Exclusions (Protected Data)

In accordance with strict institutional privacy requirements, the following non-public, staging, or personal artefacts present in the WordPress backup were **deliberately excluded** and never copied into the repository or `dist/`:

| Excluded Item | Location in Backup | Reason for Exclusion |
|---|---|---|
| `BOAT-INVOICE.pdf` & `BOAT-INVOICE-pdf.jpg` | `uploads/2026/08/` | Private personal purchase invoice — unrelated to school public content |
| `vedantgangrade18@wpengine.local` | `database.sql` (`mags_settings`) | Developer staging/personal email address — excluded from contact details |
| `wp_users`, `wp_usermeta`, `wp_comments`, contact-form logs | `database.sql` | Private WordPress user accounts, hashed credentials, and admin metadata |
| `mags-theme*.zip`, `ChatGPT-Image-*.png`, `png2pdf*.pdf` | `uploads/2026/07–09/` | Unverified theme backup zips and AI-generated staging drafts |
| WordPress PHP runtime, plugins, Elementor CSS, DB dumps | `.wpress` root | Eliminated completely; final production site is 100% static |

---

## 3. Migrated Public Content Inventory

| Domain | Structured Data Module | Target Route(s) | Status |
|---|---|---|---|
| School Identity, Motto (`आत्म दीपो भवः`), Heritage & MATES Timeline | `src/data/school.json` | `/`, `/our-school/`, `/contact/` | Complete |
| Admissions 2027–28 Criteria, 100-Point System & Schedule | `src/data/admissions.json` | `/`, `/admissions/` | Complete |
| Leadership Messages (Dr. Nand Kishore Garg, Er. T.R. Garg, Mrs. Meetu Aggarwal) | `src/data/leadership.json` | `/`, `/leadership/` | Complete |
| CBSE Academics, 4 Stages, Scholarships, 5-Dimension Counselling, Facilities | `src/data/academics.json` | `/academics/`, `/campus/` | Complete |
| 6 Photo Albums (44 authentic school photographs) | `src/data/galleries.json` | `/galleries/`, `/campus/`, `/` | Complete |
| 3D Interactive Universe Destinations (`Learn`, `Discover`, `Create`, `Belong`) & Audience Stories | `src/data/universe.json` | `/` | Complete |
| Downloadable Official Guidelines & Archive Circulars (7 PDFs) | `src/data/resources.json` | `/resources/`, `/admissions/` | Complete |

---

## 4. Institutional Verification Notes

- **Chairman's Message (`Er. T.R. Garg`):** Presented with the institutional welcome message from `real-content.php` and a dignified disclosure note so the school can supply a revised personal foreword if desired.
- **Archived 2026–27 PDFs:** All 6 original backup PDFs were migrated intact to `/downloads/` for archive completeness and clearly badged as `Backup Archive` or `School Notice` with guidance to confirm current 2027–28 details with the school office; the new `MAGS_Admissions_2027-28_Guidelines.pdf` is prominently featured as the current authoritative document.
