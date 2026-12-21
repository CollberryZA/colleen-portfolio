# Asset & Media Inventory

**Audit Date:** 2026-12-20  
**Scope:** All images, SVGs, favicons, documents, certificates, and video assets in `source/`, `dist/`, `about_v2.html`, `use-cases_v3.html`, and uploaded files.

> Historical pre-implementation inventory. Its proposed destinations and “Required?” values describe the audit-time state, not the current repository. See `ASSET-MANIFEST.md` for the current asset map and `../RELEASE-READINESS.md` for current release caveats.

---

## 1. Brand, Social & UI Graphics (`source/assets/` & `dist/assets/`)

| Filename | Type | Size (bytes) | Current Location | Current References | Proposed Destination | Required? |
| :--- | :--- | ---: | :--- | :--- | :--- | :--- |
| `og-share-card.jpg` | JPG | 547,410 | `source/assets/` & `dist/assets/` | `layout.mjs` (OG/Twitter), `consolidated.html` (OG/Twitter) | `source/assets/brand/og-share-card.jpg` | **Yes** |
| `ct-favicon-uat.svg` | SVG (raster-embedded) | 554,949 | `source/assets/` & `dist/assets/` | `layout.mjs` (`<link rel="icon">`) | Replace with lightweight vector `source/assets/brand/ct-favicon.svg` (or retain if explicitly chosen) | **Conditional** (555 KB is oversized for a favicon) |
| `ct-favicon.svg` | SVG | 589 | `source/assets/` & `dist/assets/` | `generate-auth-worker.mjs` (obsolete); lightweight vector alternative | `source/assets/brand/ct-favicon.svg` | **Yes** (or inline SVG from `consolidated.html`) |
| `ct-favicon.png` | PNG | 25,319 | `source/assets/` & `dist/assets/` | `build-site.mjs` / `validate-artifact.mjs` | `source/assets/brand/ct-favicon.png` | **Yes** (PNG fallback / apple-touch-icon) |
| `ct-badge.jpg` | JPG | 415,994 | `source/assets/` & `dist/assets/` | `layout.mjs` (`apple-touch-icon`) | `source/assets/brand/ct-badge.jpg` (or replace with crisp PNG) | **Conditional** |
| `resume-preview.png` | PNG | 149,433 | `source/assets/` & `dist/assets/` | `approved-home.html`, `uat-home.mjs` | `source/assets/pages/home/resume-preview.png` | **Conditional** (depends on Home Resume preview decision) |
| `colleen-portfolio-share.jpg` | JPG | 144,659 | `source/assets/` & `dist/assets/` | `validate-artifact.mjs` only (legacy share card) | `docs/archive/` or remove | **No** (superseded by `og-share-card.jpg`) |
| `colleen-social.png` | PNG | 58,489 | `source/assets/` & `dist/assets/` | `generate-auth-worker.mjs` only | Remove / archive | **No** |
| `colleen-social.svg` | SVG | 1,436 | `source/assets/` | None | Remove / archive | **No** |
| `brand-visual.png` | PNG | 13,554,232 | `source/assets/` | None | Remove from repo (archive externally) | **No** (13.55 MB unused) |
| `brand-visual.webp` | WEBP | 122,448 | `source/assets/` | None | Remove / archive | **No** |
| `digiberry-logo.png` | PNG | 2,114,641 | `source/assets/` | None | Archive externally / `docs/brand-kit/` | **No** (DigiBerry company brand, not portfolio) |
| `favicon.png` | PNG | 864,129 | `source/assets/` | None | Remove | **No** (864 KB unused favicon) |
| `ct-header-cropped.svg` | SVG | 295,474 | `source/assets/` & `dist/assets/` | `build-site.mjs` only (HTML/CSS badge used instead) | Archive or remove | **No** |
| `ct-footer-cropped.svg` | SVG | 261,138 | `source/assets/` & `dist/assets/` | `build-site.mjs` only | Archive or remove | **No** |
| `ct-footer.jpg` | JPG | 195,749 | `source/assets/` & `dist/assets/` | `build-site.mjs` only | Archive or remove | **No** |
| `ct-horizontal.jpg` | JPG | 221,500 | `source/assets/` & `dist/assets/` | `build-site.mjs` only | Archive or remove | **No** |
| `ct-vertical.jpg` | JPG | 221,243 | `source/assets/` & `dist/assets/` | `pages.mjs` (superseded by `approved-contact.html`) | Archive or remove | **No** |
| `ct-logo-horizontal.svg` | SVG | 837 | `source/assets/` & `dist/assets/` | `build-site.mjs` only | `source/assets/brand/ct-logo-horizontal.svg` (optional brand kit) | **Optional** |
| `ct-logo-stacked.svg` | SVG | 1,031 | `source/assets/` & `dist/assets/` | `build-site.mjs` only | `source/assets/brand/ct-logo-stacked.svg` (optional brand kit) | **Optional** |
| `case-study-visual.svg` | SVG | 572 | `source/assets/` & `dist/assets/` | `uat-home.mjs` (superseded by `proof-photo-1.jpg`) | Remove / archive | **No** |
| `project-visual.svg` | SVG | 747 | `source/assets/` & `dist/assets/` | `uat-home.mjs` (superseded by `proof-photo-2.jpg`) | Remove / archive | **No** |
| `learning-visual.svg` | SVG | 560 | `source/assets/` & `dist/assets/` | `uat-home.mjs` (superseded by `proof-photo-3.jpg`) | Remove / archive | **No** |

---

## 2. Page Photography, Portraits & Media (`source/assets/` & `dist/assets/`)

| Filename | Type | Size (bytes) | Current Location | Current References | Proposed Destination | Required? |
| :--- | :--- | ---: | :--- | :--- | :--- | :--- |
| `colleen-portrait-2026.jpg` | JPG | 2,516,893 | `source/assets/portfolio/` & `dist/assets/portfolio/` | `consolidated.html` (Home, About), `approved-home.html`, `validate-artifact.mjs` | `source/assets/pages/home/colleen-portrait-2026.jpg` (recommend lossless/high-quality WebP or compressed JPG sibling while keeping original archived) | **Yes** |
| `proof-photo-1.jpg` | JPG | 64,735 | `source/assets/` & `dist/assets/` | `consolidated.html`, `approved-home.html` | `source/assets/pages/home/proof-use-cases.jpg` (or retain filename if preferred) | **Yes** |
| `proof-photo-2.jpg` | JPG | 96,717 | `source/assets/` & `dist/assets/` | `consolidated.html`, `approved-home.html` | `source/assets/pages/home/proof-projects.jpg` | **Yes** |
| `proof-photo-3.jpg` | JPG | 68,059 | `source/assets/` & `dist/assets/` | `consolidated.html`, `approved-home.html` | `source/assets/pages/home/proof-education.jpg` | **Yes** |
| `contact-workspace.jpg` | JPG | 62,672 | `source/assets/` & `dist/assets/` | `consolidated.html` (About, Contact), `approved-contact.html` | `source/assets/pages/contact/contact-workspace.jpg` | **Yes** |
| `my-first-oil-painting-2013.jpg` | JPG | 51,934 | `source/assets/portfolio/` & `dist/assets/portfolio/` | `consolidated.html` (About), `about_v2.html` (as `CT - Portfolio - Asset - My First Oil Painting.jpg`) | `source/assets/pages/about/oil-painting-2013.jpg` | **Yes** |
| `introduction-video-thumbnail.webp` | WEBP | 138,256 | `source/assets/portfolio/` (**Untracked**) | `about_v2.html` (line 843, broken relative path `source/assets/portfolio/...`) | `source/assets/media/introduction-video-thumbnail.webp` | **Yes** |
| `video-thumnail.webp.webp` | WEBP | 138,256 | `dist/assets/images/` (**Untracked**) | None | **Delete** (exact SHA-256 duplicate `6310E26BC033...` with typo & double extension) | **No (Duplicate)** |
| `my-introduction-video..mp4.mp4` | MP4 | 407,384,587 | `dist/assets/videos/` (**Untracked**) | None (`about_v2.html` uses Vimeo ID `1255808302`) | **Move outside Git repo** (archive externally; never commit to Git) | **No in repo (Vimeo replaces)** |
| `colleen-portrait.jpg` | JPG | 80,652 | `source/assets/portfolio/` & `dist/assets/portfolio/` | `pages.mjs`, `uat-home.mjs` (superseded by `colleen-portrait-2026.jpg`) | Archive / remove | **No** |
| `colleen-at-desk.webp` | WEBP | 81,038 | `source/assets/portfolio/` & `dist/assets/portfolio/` | `pages.mjs`, `validate-artifact.mjs` (stripped at runtime by `pages.mjs` lines 198–200) | Archive / remove | **No** |
| `colleen-delivery-focus.webp` | WEBP | 121,202 | `source/assets/portfolio/` & `dist/assets/portfolio/` | `pages.mjs`, `validate-artifact.mjs` | Archive / remove | **No** |
| `colleen-planning-studio.webp` | WEBP | 135,860 | `source/assets/portfolio/` & `dist/assets/portfolio/` | `pages.mjs`, `validate-artifact.mjs` | Archive / remove | **No** |
| `colleen-reflection-studio.webp` | WEBP | 123,790 | `source/assets/portfolio/` & `dist/assets/portfolio/` | `pages.mjs`, `validate-artifact.mjs` | Archive / remove | **No** |

---

## 3. External Assets Referenced by `about_v2.html` & Uploaded UC-01 Evidence

| Filename / Source | Type | Size (bytes) | Current Location | Current References | Proposed Destination | Required? |
| :--- | :--- | ---: | :--- | :--- | :--- | :--- |
| `animated_teams_call_stock_image_2.png` (fallback `animated_teams_call_stock_image.png`) | PNG | 2,542,210 (`_1`) / *`_2` missing* | `C:\Users\Colle\Downloads\` (not in repo!) | `about_v2.html` lines 761–764 | Copy into `source/assets/pages/about/about-teams-call.png` (or `.webp`) | **Yes (Missing from repo)** |
| `Scrum Flow and Continuous Facilitation_2.png` (fallback `...Facilitation.png`) | PNG | *Not in repo* | External (`Downloads` inaccessible/missing `_2`) | `about_v2.html` lines 937–940 | Import into `source/assets/pages/about/scrum-flow-diagram.png` | **Yes (Missing from repo)** |
| `Six-Panel Continuous Facilitation Flowchart.png` | PNG | *Not in repo* | External (`Downloads` missing/unreadable) | `about_v2.html` line 946 (interactive hover/click sprite) | Import into `source/assets/pages/about/scrum-flow-sprite.png` | **Yes (Missing from repo)** |
| `Soft and Hard Skills Infographic NO BG_2.png` (fallback `...NO BG.png`) | PNG | *Not in repo* | External (`Downloads` missing/unreadable) | `about_v2.html` lines 1088–1091 | Import into `source/assets/pages/about/skills-infographic.png` | **Yes (Missing from repo)** |
| `media_1797744695944_64cd95f2.jpg` | JPG | 164,813 | `.user_uploaded/` | Uploaded for UC-01 expanded evidence | `source/assets/pages/use-cases/uc01-raid-gap-tracker.jpg` | **Yes** |
| `media_1797744695944_99f9ec40.jpg` | JPG | 118,344 | `.user_uploaded/` | Uploaded for UC-01 expanded evidence | `source/assets/pages/use-cases/uc01-release-readiness-checklist.jpg` | **Yes** |
| `media_1797744695945_8489b43e.jpg` | JPG | 109,704 | `.user_uploaded/` | Uploaded for UC-01 expanded evidence | `source/assets/pages/use-cases/uc01-jira-sprint-3-board.jpg` | **Yes** |
| `media_1797744695967_8f660060.jpg` | JPG | 107,362 | `.user_uploaded/` | Uploaded for UC-01 expanded evidence | `source/assets/pages/use-cases/uc01-cohort-delivery-dashboard.jpg` | **Yes** |

---

## 4. Certificates & Downloadable Documents (`source/assets/certificates/`, `source/downloads/`, & Uploaded Resumes)

| Filename | Type | Size (bytes) | Current Location | Current References | Proposed Destination | Required? |
| :--- | :--- | ---: | :--- | :--- | :--- | :--- |
| `22A5HCAP164A.pdf`, `5O8FR5T15HY2.pdf`, `9O81G7NXJP03.pdf`, `HVKAQBVH9AEK.pdf`, `I8C2SJPJQ8LG.pdf`, `LDQ9FGR2C52D.pdf`, `LFGB2TBTJQ2J.pdf`, `LQYRW100S7NK.pdf`, `OXSXI0FVRIHJ.pdf`, `WM00TYERGWDA.pdf`, `XWP04RL6FT4T.pdf`, `YYKE7U7VYWF1.pdf` (12 PDFs) | PDF | 289,614–400,380 each | `source/downloads/certificates/` & `dist/downloads/certificates/` | `consolidated.html` (Experience & Education page) | `source/downloads/certificates/*.pdf` | **Yes** |
| `adobe-ecommerce.webp`, `agile-coaching.webp`, `agile-scrum.webp`, `psm-preparation.webp`, `scrum-capstone.webp`, `working-scrum-master.webp` + 6 `thumb-*.webp` (12 files) | WEBP | 11,170–88,064 each | `source/assets/certificates/` & `dist/assets/certificates/` | `pages.mjs` (superseded certificates view) | `source/assets/certificates/` (retain if lightbox previews are desired, else archive) | **Conditional** |
| `colleen-thomas-full-resume.pdf` / `.docx` | PDF / DOCX | 184,106 / 43,824 | `source/downloads/` & `dist/downloads/` (**Uncommitted Dec 5 edits**) | `consolidated.html`, `approved-home.html`, `approved-footer.html`, `use-cases_v3.html` | Replace with confirmed latest uploaded version in `source/downloads/resumes/` (keep URL `/downloads/colleen-thomas-full-resume.pdf` & `.docx` or redirect) | **Yes** |
| `colleen-thomas-summary.pdf` / `.docx` | PDF / DOCX | 124,789 / 41,506 | `source/downloads/` & `dist/downloads/` (**Uncommitted Dec 5 edits**) | `consolidated.html`, `approved-home.html`, `approved-footer.html`, `use-cases_v3.html` | Replace with confirmed latest uploaded version in `source/downloads/resumes/` | **Yes** |
| Uploaded Full Resume (`817ced27.pdf`, `08ad7636.docx`) | PDF / DOCX | 86,237 / 43,794 | `.user_uploaded/` | Uploaded in Stage 0 prompt | `source/downloads/resumes/colleen-thomas-full-resume.{pdf,docx}` | **Yes (Pending confirmation)** |
| Uploaded Summary Resume (`fb1d54d4.pdf`, `1f372949.docx`) | PDF / DOCX | 82,052 / 41,762 | `.user_uploaded/` | Uploaded in Stage 0 prompt | `source/downloads/resumes/colleen-thomas-summary.{pdf,docx}` | **Yes (Pending confirmation)** |
| Uploaded Alt Profile (`d0b95f97.pdf`, `00ed9fdb.docx`) | PDF / DOCX | 87,643 / 44,460 | `.user_uploaded/` | Uploaded in Stage 0 prompt (5-page PDF has blank page 2) | Hold / clarify if 3rd variant or older draft | **Clarify** |
| `DigiBerry-Client-Portfolio.pdf` | PDF | 172,660 | `source/downloads/` & `dist/downloads/` | `pages.mjs` (`/projects/` only) | `source/downloads/archive/` or remove | **No** (archived artifact) |
| Brand Identity Guidelines PDF (`5a082cb6.pdf`) | PDF | 259,586 | `.user_uploaded/` | Brand reference manual | `docs/brand-kit/Colleen_Thomas_Brand_Kit.pdf` | **Reference Only (Not deployed to `dist/`)** |
