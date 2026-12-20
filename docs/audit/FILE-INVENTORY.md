# Complete File Inventory & Classification

**Audit Date:** 2026-12-20  
**Scope:** All repository files (outside `.git/`), uncommitted workspace files, and newly supplied reference files (`about_v2.html`, `use-cases_v3.html`, uploaded evidence images, and uploaded resumes).

**Classification Legend:**
* **Authoritative:** Active source of truth to preserve/migrate.
* **Partially Authoritative:** Contains approved sections/assets that must be reconciled into target files.
* **Generated:** Output inside `dist/` produced by build scripts (or placed manually).
* **Duplicate:** Exact byte/content duplicate of another file.
* **Obsolete / Superseded:** Legacy prototype, old worker/hosting target, or one-off script slated for retirement after approval.
* **External / New Input:** Supplied outside the repo for Stage 1–3 integration.

---

## 1. Root Configuration & Metadata

| File Path | Size (bytes) | Status | Classification | Notes & Proposed Disposition |
| :--- | ---: | :--- | :--- | :--- |
| `.gitignore` | 38 | Tracked | Authoritative | Currently ignores `tmp/`, `node_modules/`, `.env`, `desktop.ini`. Add `dist/` once CI/CD deploys `dist/`. |
| `.htaccess` | 774 | Tracked | Partially Authoritative | Rewrites root requests into `dist/` and blocks `source|scripts|worker|.openai|.git`, but misses `package.json`, exposes `/dist/` on missing trailing slashes, and routes 404s to `index.html`. Replace with `source/static/.htaccess` copied to `dist/.htaccess`. |
| `package.json` | 206 | Tracked | Authoritative | `"type": "module"`, scripts `build` and `validate`, zero dependencies. Keep zero-dependency ESM setup. |
| `desktop.ini` | 114 | Untracked (ignored) | OS Artifact | Windows Explorer metadata. Keep ignored; never deploy. |
| `.openai/hosting.json` | 104 | Tracked | Obsolete | Legacy static hosting manifest (`appgprj_6aeaa539...`). Retire/remove after approval. |
| `worker/index.js` | 119,803 | Tracked | Obsolete | Outdated single-page Cloudflare Worker prototype (`#fa86b1`, `DM Sans`). Superseded; retire/remove after approval. |

---

## 2. Build & Utility Scripts (`scripts/`)

| File Path | Size (bytes) | Status | Classification | Notes & Proposed Disposition |
| :--- | ---: | :--- | :--- | :--- |
| `scripts/build-site.mjs` | 3,292 | Tracked | Authoritative (Refactor) | Builds `dist/` from `layout.mjs`/`pages.mjs`, copies assets, then calls `build-consolidated.mjs` at line 50. Refactor to assemble independent page directories + partials. |
| `scripts/build-consolidated.mjs` | 1,113 | Tracked | Obsolete after Refactor | Overwrites 5 `dist/` routes with `source/consolidated.html` and copies `integration.js`. Retire once independent pages are built. |
| `scripts/validate-artifact.mjs` | 2,986 | Tracked | Authoritative (Upgrade) | Validates `dist/` routes, `noindex`, `alt` text, and resume PDFs, but still checks `.openai/hosting.json`, `/projects/`, `/certifications/`, and `colleen-portrait-2026.jpg` only. Upgrade to validate all pages, links, assets, canonicals, and hygiene. |
| `scripts/generate-auth-worker.mjs` | 2,666 | Tracked | Obsolete | Generates `worker/index.js` from missing `source/index.html`. Retire/remove after approval. |
| `scripts/prepare-portfolio-images.mjs` | 1,009 | Tracked | Obsolete | One-off `sharp` script referencing external `../../upload/...` paths. Retire/remove after approval. |
| `scripts/update-resume.py` | 1,745 | Tracked | Obsolete | One-off `python-docx` script referencing `../../deliverables/...` and rewriting email to `colleen@digiberry.tech`. Retire/remove after approval. |

---

## 3. Source HTML, CSS & JS (`source/`)

| File Path | Size (bytes) | Status | Classification | Notes & Proposed Disposition |
| :--- | ---: | :--- | :--- | :--- |
| `source/consolidated.html` | 148,357 | Tracked | Authoritative (Split) | Currently serves `/`, `/about/`, `/experience/`, `/use-cases/`, `/contact/` via `build-consolidated.mjs`. Authoritative source for **Experience & Education** and base **Home** design; superseded on **About** (`about_v2.html`) and **Use Cases** (`use-cases_v3.html`). Split into independent pages & shared components. |
| `source/approved-home.html` | 9,481 | Tracked | Partially Authoritative | Newer Home Resume section (`resume-preview.png` + direct `<a download>` buttons). Reconcile with `consolidated.html` Home. |
| `source/approved-contact.html` | 12,520 | Tracked | Partially Authoritative | Standalone Contact `<main>` with field icons and `portfolio-contact` FormSubmit form (`site.js`). Reconcile with `consolidated.html` Contact + `integration.js`. |
| `source/approved-header.html` | 983 | **Modified (Uncommitted)** | Partially Authoritative | Working tree changes nav labels to `Exp & Edu`, `Use Cases`, `Lets Connect` (from `Experience`, `Use Cases & Projects`, `Contact`). |
| `source/approved-footer.html` | 3,324 | **Modified (Uncommitted)** | Partially Authoritative | Working tree updates nav labels; has broken `cp-fa-brands` icon classes; provides clean 4-column footer structure with direct PDF links and `/terms/` link. |
| `source/layout.mjs` | 4,733 | Tracked | Partially Authoritative | Wraps `pages.mjs` / `approved-*.html` with `<head>` SEO/OG tags, JSON-LD, Font Awesome, and `<dialog id="image-dialog">`. Port `<head>` SEO/JSON-LD into `source/components/head.html`; retire `.mjs` wrapper. |
| `source/pages.mjs` | 42,856 | Tracked | Superseded | Legacy multi-page HTML strings; `/projects/` and `/certifications/` merged elsewhere. Do **not** overwrite `about_v2.html` or `use-cases_v3.html` with this. |
| `source/uat-home.mjs` | 5,886 | Tracked | Partially Authoritative | Contains the standalone `/terms/` page content (line 9) and Home UAT overrides. Extract `/terms/` into `source/pages/terms/index.html`; retire `.mjs` patcher. |
| `source/approved-shell.css` | 9,582 | Tracked | Partially Authoritative | Header/footer/back-to-top CSS for `.cp-*` classes; sets `.cp-footer-brand-role` to `#fff` instead of `#CB3576`/`#D6CFAF`. Consolidate into `source/styles/components.css`. |
| `source/prototype.css` | 17,087 | Tracked | Partially Authoritative | Home & global prototype CSS (`#CB3576`, `#30D5C8`, `#36383E`). Merge needed Home rules into `source/styles/pages/home.css`. |
| `source/refinements.css` | 5,489 | Tracked | Partially Authoritative | Overrides `styles.css` & `prototype.css` for inner pages. Retire once styles are cleanly modularized. |
| `source/contact-prototype.css` | 26,568 | Tracked | Partially Authoritative | Standalone Contact page CSS. Migrate into `source/styles/pages/contact.css`. |
| `source/styles.css` | 28,354 | Tracked | Superseded | Early CSS baseline heavily overridden by `prototype.css` & `refinements.css`. Extract any retained `/terms/` & `404` styling, then retire. |
| `source/integration.js` | 4,139 | Tracked | Authoritative | FormSubmit AJAX handler (`handleEnquirySubmit`) + dynamic `#contact-reason` placeholder sync. Migrate to `source/scripts/pages/contact.js`. |
| `source/site.js` | 3,445 | Tracked | Partially Authoritative | Mobile `.nav-toggle`, `.back-to-top`, `#image-dialog`, and `#portfolio-contact` AJAX. Merge accessibility/back-to-top/nav logic into `source/scripts/shell.js`. |

---

## 4. Generated Output (`dist/`)

*Note: All files in `dist/` are generated artifacts, except three untracked manual additions:*
* `dist/index.html` (`148,494` B), `dist/about/index.html` (`148,506` B), `dist/experience/index.html` (`148,516` B), `dist/use-cases/index.html` (`148,514` B), `dist/contact/index.html` (`148,510` B): Generated by `build-consolidated.mjs` from `consolidated.html`.
* `dist/terms/index.html` (`10,026` B), `dist/projects/index.html` (`11,120` B), `dist/certifications/index.html` (`17,324` B), `dist/404.html` (`8,255` B): Generated by `build-site.mjs` from `layout.mjs` + `pages.mjs`.
* `dist/approved-shell.css`, `dist/contact-prototype.css`, `dist/prototype.css`, `dist/refinements.css`, `dist/styles.css`, `dist/site.js`, `dist/integration.js`, `dist/robots.txt`, `dist/.openai/hosting.json`: Copied by build scripts.
* `dist/downloads/colleen-thomas-*.pdf/.docx`: **Modified (uncommitted)** mirrors of `source/downloads/` updates.
* `dist/assets/images/video-thumnail.webp.webp` (`138,256` B, **Untracked**): Duplicate of `source/assets/portfolio/introduction-video-thumbnail.webp` with typo + double extension.
* `dist/assets/videos/my-introduction-video..mp4.mp4` (`407,384,587` B, **Untracked**): Oversized introduction video outside build pipeline.

---

## 5. Newly Supplied External Inputs (Not Yet Inside Repo)

| Source / Location | Type | Size (bytes) | Status | Authoritative Role |
| :--- | :--- | ---: | :--- | :--- |
| `C:\Users\Colle\Downloads\about_v2.html` | HTML5 + Tailwind CDN + CSS + JS | 62,433 | External | **Authoritative source for About page** (6 sections, Vimeo ID `1255808302`, 6-step interactive process flow, skills infographic, LedgerFlow sandbox, Three Things About Me + 2013 oil painting). |
| `C:\Users\Colle\Downloads\use-cases_v3.html` | HTML5 + Tailwind CDN + CSS + JS | 50,896 | External | **Authoritative source for Use Cases & Projects page** (3 collapsed cards `UC-01`–`UC-03`, dedicated expanded view A–G + evidence slots, 3 walkthrough cards + modal). |
| `.user_uploaded/media_1797744695944_64cd95f2.jpg` | JPG Image | 164,813 | Uploaded | UC-01 evidence: *Payment API — RAID Log & Cross-Team Gap Tracker*. |
| `.user_uploaded/media_1797744695944_99f9ec40.jpg` | JPG Image | 118,344 | Uploaded | UC-01 evidence: *Confluence — Release Readiness & Compliance Checklist — Payment API v2.4*. |
| `.user_uploaded/media_1797744695945_8489b43e.jpg` | JPG Image | 109,704 | Uploaded | UC-01 evidence: *Jira — Use Case 01: Payment API & Compliance Delivery — Sprint 3 Board*. |
| `.user_uploaded/media_1797744695967_8f660060.jpg` | JPG Image | 107,362 | Uploaded | UC-01 evidence: *Jira Dashboard — PayStream API — Cohort Delivery Overview*. |
| `.user_uploaded/media_1797744784398_817ced27.pdf` | PDF (3 pp.) | 86,237 | Uploaded | Latest Full Resume PDF (12+ yrs experience, `Clear work. Calm teams. Confident delivery.`). |
| `.user_uploaded/media_1797744784398_fb1d54d4.pdf` | PDF (2 pp.) | 82,052 | Uploaded | Latest Summary Resume PDF (`EXECUTIVE SUMMARY`, `HIGH-IMPACT DELIVERY HIGHLIGHTS`). |
| `.user_uploaded/media_1797744784400_d0b95f97.pdf` | PDF (5 pp.) | 87,643 | Uploaded | Alternative Executive Profile PDF (note: page 2 is blank except header/footer). |
| `.user_uploaded/media_1797744784399_{08ad7636,1f372949}.docx`, `..._00ed9fdb.docx` | DOCX (×3) | 43,794 / 41,762 / 44,460 | Uploaded | Word source versions corresponding to the newly uploaded resumes. |
| `.user_uploaded/media_1796991417988_5a082cb6.pdf` | PDF (6 pp.) | 259,586 | Uploaded | *Colleen Thomas — Brand Identity & Design System Guidelines*. |
