# Authoritative Page Source Matrix

**Audit Date:** 2026-12-20  
**Purpose:** Establish the single authoritative source and reconciliation rules for every page in the restructured architecture before Stage 1 begins.

---

## 1. Page-by-Page Source Matrix

| Route | Page Title / Role | Authoritative Source | Secondary / Reconcile Sources | Obsolete Sources (Do NOT Use to Overwrite) | Key Reconciliation & Migration Actions |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`/`** | **Home** | **`source/consolidated.html`** (`#view-home`, lines 2001–2263) + **`source/approved-home.html`** | `source/prototype.css`, `source/refinements.css`, `source/layout.mjs` (SEO/JSON-LD) | `source/pages.mjs` (initial draft), `worker/index.js` | Preserve Hero card, Beige portrait frame + Caveat quote card, Sand credibility band, Short Version, Dark Portfolio Map (3 photo cards linking to `/use-cases/`, `/use-cases/#toolkits-band`, `/experience/#certificates-section`). Reconcile Resume section: keep `approved-home.html` direct `<a download>` buttons + `resume-preview.png` (or confirm vs HTML sheet). |
| **`/about/`** | **About** | **`C:\Users\Colle\Downloads\about_v2.html`** (1,601 lines) | `source/assets/portfolio/introduction-video-thumbnail.webp`, `my-first-oil-painting-2013.jpg` | `source/consolidated.html` (`#view-about`), `source/pages.mjs` (`about`) | Migrate all 7 sections verbatim (Hero + Teams call image + quote, Vimeo ID `1255808302` intro video + thumbnail, Interactive 6-step `MAKE WORK MOVE.` flow, Soft/Hard Skills Infographic, Charcoal Tools & Technical Context band, LedgerFlow Personal Sandbox, Three Things About Me + 2013 Oil Painting). **Convert Tailwind Play CDN utilities to pure CSS3** and resolve missing local image filenames. |
| **`/experience/`** | **Experience & Education** | **`source/consolidated.html`** (`#view-experience-education`, lines 2425–2801 + `roleDetailsData` & `openRoleModal()` lines 3400–3503) | `source/downloads/certificates/*.pdf` (12 PDFs) | `source/pages.mjs` (`experience`, `certifications`) | Preserve 7 chronological timeline entries, interactive `openRoleModal` detail dialog, UNISA Education card + SVG Competency Ring, and all 12 Coursera certificates (Group 1: 7 cards; Group 2: 5 cards) with Coursera verify links + local PDF view links. Update any date/copy mismatches if aligned with newly uploaded resumes (only with approval). |
| **`/use-cases/`** | **Use Cases & Projects** | **`C:\Users\Colle\Downloads\use-cases_v3.html`** (1,303 lines) | 4 uploaded **UC-01** `.jpg` evidence screenshots | `source/consolidated.html` (`#view-use-cases-projects`), `source/pages.mjs` (`use-cases`, `projects`) | Migrate v3 collapsed 3-card stack (`UC-01`, `UC-02`, `UC-03`), dedicated expanded view (`A`–`G` + Project Evidence column), and 3 Loom walkthrough cards + modal. Integrate the 4 uploaded UC-01 evidence screenshots (RAID Tracker, Confluence Checklist, Jira Sprint 3 Board, Cohort Delivery Dashboard) into UC-01's evidence panel. **Convert Tailwind Play CDN utilities to pure CSS3.** |
| **`/contact/`** | **Contact** | **`source/approved-contact.html`** + **`source/consolidated.html`** (`#view-contact`, lines 3032–3232) | `source/contact-prototype.css`, `source/integration.js` | `source/pages.mjs` (`contact`), `source/consolidated.html` inline `handleEnquirySubmit` (line 3632) | Both share identical visual layout (`contact-workspace.jpg`, handwritten quote, Contact Details, FormSubmit form to `https://formsubmit.co/ajax/colleen@digiberry.io`, Sand "Prefer Context First?" 3-card band). Use real `<a href="/experience/">` links (not `navigateTo(...)`), single clean `contact.js` FormSubmit handler (eliminating duplicate function conflict), and add `_honey` spam honeypot + dynamic `SITE_URL` `_url` field. |
| **`/terms/`** | **Terms & Conditions** | **`source/uat-home.mjs`** (line 9, built to `dist/terms/index.html`) | `source/consolidated.html` (`openTermsModal()` text, lines 3610–3620) | None | Keep dedicated standalone `/terms/` page (linked directly from footer `<a href="/terms/">`) using the unified brand shell CSS (`base.css` + `components.css` + `terms.css`). |
| **`/404.html`** | **404 Error Page** | **`scripts/build-site.mjs`** (lines 32–35, built to `dist/404.html`) | `source/layout.mjs` | None | Extract into `source/pages/404/index.html` using the unified brand shell + `.htaccess` `ErrorDocument 404 /404.html`. |
| **`/projects/`** & **`/certifications/`** | **Legacy Routes** | **Retired / Redirected** | `source/static/.htaccess` | `source/pages.mjs` (`projects`, `certifications`) | `pages.mjs` already merged these into `/use-cases/#projects` and `/experience/#education`. Replace standalone legacy pages with 301 Apache redirects in `dist/.htaccess` to `/use-cases/` and `/experience/#certificates-section`. |

---

## 2. Shared Navigation & Shell Reconciliation Needed

| Shared Element | `consolidated.html` | `approved-header.html` / `footer.html` (Uncommitted) | `about_v2.html` | `use-cases_v3.html` |
| :--- | :--- | :--- | :--- | :--- |
| **Nav Labels** | `Home`, `About`, `Experience & Education`, `Use Cases & Projects`, `Contact` | `Home`, `About`, `Exp & Edu`, `Use Cases`, `Lets Connect` | `Home`, `About`, `Experience & Education`, `Use Cases & Projects`, `Contact` | `Home`, `About`, `Exp & Edu`, `Use Cases`, `Let's Connect ↗` (CTA button) |
| **Header Subtitle Color** | `#CB3576` (Berry) | `#CB3576` (Berry) | `#6B707B` (Muted Slate) | `#6B707B` (Muted Slate) |
| **Mobile Menu** | None (wraps links) | None (missing `.nav-toggle` in HTML) | Hamburger button + `#mobileNavMenu` | Hamburger button + `#mobileNavMenu` |
| **Footer Background** | `#2B2D32` | `#2B2D31` | `#36383E` | `#2B2D31` |
| **Footer Subtitle Color** | `#CB3576` (Berry) | `#FFFFFF` (overridden at line 358) | `#D6CFAF` (Beige) | `#D6CFAF` (Beige) |
| **Footer Social Icons** | `fa-brands` (visible) | `cp-fa-brands` (invisible bug) | Text-only buttons (`linkedin.com` placeholder!) | Text-only buttons (`colleenpthomas` / `collberryza`) |
| **Footer Links** | Hash SPA (`navigateTo`) + Resume/Terms modals | Clean routes (`/about/`, `/terms/`) + direct PDF links | Placeholder `index.html`, `resume-full.pdf` | Clean routes (`/`, `/about/`, `/use-cases/`, `/terms/`) + `/downloads/*.pdf` + `Colleen Thomas` Caveat sign-off |

*All discrepancies above are logged in `KNOWN-ISSUES.md` for explicit user confirmation before Stage 1.*
