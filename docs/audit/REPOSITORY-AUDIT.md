# Repository Audit & Target Architecture Plan

**Project:** Colleen Thomas — Professional Portfolio Website  
**Repository:** `CollberryZA/colleen-portfolio`  
**Live Domain:** `https://colleen-thomas.digiberry.io/`  
**Staging Domain:** `https://staging-colleen-thomas.digiberry.io/`  
**Audit Date:** 2026-12-20  
**Stage:** Stage 0 — Repository Audit and Baseline Protection (Read-Only Analysis; no project source, build, asset, or Git state modified)

---

## 1. Executive Summary

The repository currently maintains a **split-brain static build** built with zero-dependency **Node.js ESM**, **HTML5**, **CSS3**, and **Vanilla JavaScript**:

1. `scripts/build-site.mjs` first generates an 8-page multi-route site (`index.html`, `about/`, `experience/`, `use-cases/`, `projects/`, `certifications/`, `contact/`, `terms/`, `404.html`) from `source/layout.mjs`, `source/pages.mjs`, `source/uat-home.mjs`, `source/approved-header.html`, `source/approved-footer.html`, `source/approved-home.html`, `source/approved-contact.html`, 4 CSS stylesheets, and `source/site.js`.
2. At line 50, `scripts/build-site.mjs` invokes `scripts/build-consolidated.mjs`, which **overwrites** the five primary routes (`/`, `/about/`, `/experience/`, `/use-cases/`, `/contact/`) in `dist/` with five ~148 KB copies of `source/consolidated.html` (an all-in-one SPA bundle containing inline `<style>`, inline `<script>`, and all 5 `#view-*` sections).
3. Meanwhile, newer approved page iterations (`about_v2.html` and `use-cases_v3.html`), 4 UC-01 evidence images, and updated resumes exist outside the current build pipeline and introduce a **Tailwind Play CDN** dependency (`https://cdn.tailwindcss.com`) that conflicts with the zero-framework vanilla CSS3 constraint.
4. Additionally, an untracked **407.4 MB** (`407,384,587` bytes) video file sits inside `dist/assets/videos/my-introduction-video..mp4.mp4` (exceeding GitHub's 100 MB limit and exposed to deletion on `npm run build`), alongside an exact duplicate thumbnail (`dist/assets/images/video-thumnail.webp.webp`).

Restructuring into **independent per-page HTML/CSS/JS sources** assembled at build time with **centralized brand tokens** and **shared header/footer/modal/back-to-top partials** will eliminate the consolidated monolith while preserving 100% of the approved visual design, content, and functionality.

---

## 2. Technology Stack & Constraint Compliance

| Layer | Current Repo | Newly Supplied Prototypes (`about_v2`, `use-cases_v3`) | Target Architecture (Preserved Stack) |
| :--- | :--- | :--- | :--- |
| Runtime / Build | Node.js ESM (`"type": "module"`, 0 npm deps) | Standalone static HTML | Node.js ESM (`"type": "module"`, 0 frontend deps) |
| Markup | HTML5 (`consolidated.html`, `pages.mjs`, `approved-*.html`) | HTML5 | HTML5 (independent per-page `index.html` + shared partials) |
| Styling | Vanilla CSS3 (inline in `consolidated.html`; 4 CSS files in `source/`) | Custom CSS tokens + `<script src="https://cdn.tailwindcss.com">` | Pure Vanilla CSS3 (`design-tokens.css` + `base.css` + `components.css` + per-page CSS); **no Tailwind CDN** |
| Interactivity | Vanilla JS (`integration.js`, `site.js`, inline `<script>`) | Vanilla JS (inline `<script>`) | Vanilla JS (`shell.js` + per-page modules) |
| Hosting Output | Static `dist/` + root `.htaccess` (plus obsolete `worker/index.js`) | N/A | Clean static `dist/` + `dist/.htaccess` deployed to Hostinger |

**Framework Evaluation:** No frontend framework (React, Next.js, Astro, Vue) is warranted. A 6-page + 404 portfolio with lightweight interactive controls (mobile nav drawer, modals, 6-step process diagram, case-study expander, and FormSubmit AJAX) compiles deterministically in pure Node.js ESM with zero dependency churn and full CSS fidelity.

---

## 3. Brand System & Design Kit Audit

Reference: **Colleen Thomas — Brand Identity & Design System Guidelines** (6-page Client UI/UX Design Handover Deliverable).

### 3.1 Colour Tokens
| Token Name | CSS Variable | Hex Value | Verified Usage Across Repo / Prototypes |
| :--- | :--- | :--- | :--- |
| Signature Berry | `--color-berry` | `#CB3576` | Primary CTAs, eyebrow kickers, active nav underlines, badge rings, quote accent border, dividers |
| Interactive Teal | `--color-hover-teal` | `#30D5C8` | Hover/focus-visible states across buttons, nav links, proof overlays, footer links |
| Slate Charcoal | `--color-charcoal` | `#36383E` | Headlines, secondary buttons, header badge fill, dark sections, footer background |
| Deep Charcoal | `--color-charcoal-deep` | `#2C2E33` | Footer badge fill, social buttons, floating Back-to-Top surface |
| Footer Charcoal *(variant)* | `--color-footer-bg` | `#2B2D31` / `#2B2D32` | Used in `approved-shell.css` (`#2B2D31`), `use-cases_v3.html` (`#2B2D31`), `consolidated.html` (`#2B2D32`); `about_v2.html` uses `#36383E` |
| Body Ink | `--color-body-text` | `#4F535E` | Body copy & descriptions (`approved-shell.css` uses `#525660`) |
| Muted Slate | `--color-muted-text` | `#6B707B` | Metadata, helper text, subtitles (`approved-shell.css` uses `#6E7380`) |
| Card Surface | `--color-card-surface` | `#F4F4F6` | Hero card & detail surfaces |
| Warm Beige Frame | `--color-beige-frame` | `#D6CFAF` | Portrait outer frame, resume preview frame, dark-section eyebrow labels |
| Sand-Taupe Band | `--color-sand-band` | `#EAE4D3` | Full-width credibility/context bands (`#D2C9B0` border, `#C4B99B` column dividers) |
| White Canvas | `--color-white` | `#FFFFFF` | Page canvas, button hover text, inverted card surfaces |

### 3.2 Typography & Fallbacks
* **Primary UI & Body:** `Poppins` (weights `400, 500, 600, 700, 800`; fallback `Arial, sans-serif`).
  * Hero H1: `46px` / `1.12` (`-0.02em`), Section H2: `34–36px` / `1.2`, Eyebrow: `11.5px` Bold (`+0.14em` uppercase), Body: `15.5px` / `1.72`.
* **Brand Monogram & Wordmark:** `Playfair Display` (weights `600, 700`; fallback `Georgia, 'Times New Roman', serif`).
  * Header badge `20–21px`, Footer badge `23–24px`, Wordmark `16px` Bold (`+0.06em` uppercase).
* **Handwritten Accent:** `Caveat` (weights `600, 700`).
  * Floating portrait quote card / signoff (`24–25px` Bold / `1.22`, `+0.01em`).

### 3.3 Geometry, Components & Imagery Rules
* **Layout Grid:** `1180px` max container, `32px` horizontal desktop padding (`20px` mobile in `v2`/`v3`), `88px` section vertical padding (`80px` in `use-cases_v3`), `36px` grid gutter, `24px`/`22px` major card radius, `16px`/`14px` inner frame radius.
* **Action Buttons:** Title-Case labels, `14px 26px` padding, `10px` radius, weight `600`, `14.5px`, hover lifts `-2px` and shifts fill to `#30D5C8` with white text.
* **3D Card Elevation:** Layered ambient + directional shadow (`0 28px 50px -12px rgba(45,42,34,0.22)`).
* **Portrait Framing:** Warm Beige `#D6CFAF` `12px` outer border, `16px` inner corner radius, `object-position: center 18%`.
* **Brand Handover Deliverables Gap:** Standalone files from Brand Guidelines PDF Section 09 (`design-tokens.css`, `tokens.json`, `CT_Badge.svg`, `Lockup_Light.svg`, `Lockup_Dark.svg`, `Favicon_64.png`) do not yet exist in a clean tokens/brand package.

---

## 4. Oversized Media & Vimeo Recommendation

* **Location:** `dist/assets/videos/my-introduction-video..mp4.mp4` (`407,384,587` bytes ≈ `388.5 MiB`, untracked in Git).
* **References:** Not referenced by any HTML, CSS, or JS file in `source/` or `dist/`. (`about_v2.html` embeds Vimeo Video ID `1255808302` instead, alongside thumbnail `source/assets/portfolio/introduction-video-thumbnail.webp`.)
* **Risks:**
  1. Exceeds GitHub's 100 MB per-file hard limit (cannot be pushed to Git).
  2. Sitting inside `dist/` means `npm run build` (`rm(dist, { recursive: true })`) will **permanently delete** it unless moved out of `dist/` first.
* **Safest Vimeo-Hosted Implementation:**
  1. Preserve the `.mp4` locally outside the Git repository (e.g., local archive / cloud backup) and **remove it from `dist/`** prior to running clean builds.
  2. Host the video exclusively on **Vimeo** (`1255808302`), configured as **Unlisted / Hide from Vimeo** with **Domain-Level Embed Privacy** restricted to `colleen-thomas.digiberry.io` and `staging-colleen-thomas.digiberry.io`.
  3. Confirm the exact Vimeo embed URL (including `?h=<privacy_hash>` if privacy is Unlisted/Private) to replace the placeholder in `about_v2.html`.
  4. Implement a **progressive click-to-load poster facade** using `introduction-video-thumbnail.webp` (served from `/assets/media/introduction-video-thumbnail.webp`), injecting the Vimeo `<iframe>` on click (autoplay disabled by default, `referrerpolicy="strict-origin-when-cross-origin"`).

---

## 5. Recommended Target Repository Structure

```text
colleen-portfolio/
├── .github/workflows/          # ci.yml, deploy-staging.yml, deploy-production.yml
├── docs/
│   ├── audit/                  # Stage 0 audit baseline deliverables
│   └── brand-kit/              # Optional reference PDF
├── scripts/
│   ├── build-site.mjs          # Compiles independent pages + shared partials + assets -> dist/
│   └── validate-artifact.mjs   # Verifies routes, noindex, canonical URLs, links, assets, PDFs
├── source/
│   ├── tokens/                 # design-tokens.css + tokens.json
│   ├── components/             # head.html, header.html, footer.html, back-to-top.html, modal.html
│   ├── styles/                 # base.css, components.css, pages/{home,about,experience,use-cases,contact,terms}.css
│   ├── scripts/                # shell.js + pages/{experience,use-cases,contact}.js
│   ├── pages/                  # {home,about,experience,use-cases,contact,terms,404}/{page.json,index.html}
│   ├── assets/                 # brand/, shared/, pages/{home,about,use-cases,contact}/, media/, certificates/
│   ├── downloads/              # resumes/, certificates/, archive/
│   └── static/                 # .htaccess (for dist/ root), robots.txt
├── dist/                       # Production build output (gitignored once CI/CD is active)
├── .gitignore
├── package.json
└── README.md
```

---

## 6. Deployment & GitHub Strategy Summary

* **Branching:** `feature/*` → PR (`ci.yml` check) → `staging` (`deploy-staging.yml` → `staging-colleen-thomas.digiberry.io`) → PR → `main` (`deploy-production.yml` → `colleen-thomas.digiberry.io`) + semantic version tags (`v2.0.0`, etc.).
* **Hostinger Publishing:** Deploy **only the contents of `dist/`** to each subdomain's document root via GitHub Actions (FTPS or SSH/rsync using GitHub Secrets). Never expose `source/`, `scripts/`, `worker/`, `.openai/`, or `.git/` on Hostinger.
* **Search Privacy:** Enforce `<meta name="robots" content="noindex, nofollow, noarchive">` and `robots.txt` (`Disallow: /`) on **both** staging and production.
* **Apache Rules (`dist/.htaccess`):** Force HTTPS, serve `/404.html` on 404, enforce clean directory URLs without exposing `/dist/`, add 301 redirects for legacy `/projects/` and `/certifications/` URLs, and apply security headers.
