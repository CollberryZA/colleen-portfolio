# Known Issues, Conflicts & Technical Risks

**Audit Date:** 2026-12-20

---

## 1. Critical Architectural & Build Issues

1. **Split-Brain Build (`build-site.mjs` + `build-consolidated.mjs`):**
   * `build-site.mjs` builds multi-page HTML and then overwrites the 5 main routes with 5 full copies of `source/consolidated.html` (~148 KB each), leaving `/terms/`, `/projects/`, `/certifications/`, and `404.html` on a completely different CSS/HTML shell (`approved-shell.css` + `styles.css` + `prototype.css` + `refinements.css`).
2. **Tailwind Play CDN Dependency in `about_v2.html` & `use-cases_v3.html`:**
   * Both newly supplied authoritative HTML files include `<script src="https://cdn.tailwindcss.com"></script>`, violating the **zero frontend framework / vanilla CSS3** architecture requirement and introducing external runtime script execution + FOUC risk. Must be compiled/converted to pure CSS3 in Stage 2.
3. **Oversized 407.4 MB Video Inside `dist/`:**
   * `dist/assets/videos/my-introduction-video..mp4.mp4` (`407,384,587` bytes) exceeds GitHub's 100 MB file limit, is unreferenced, has a broken filename (`..mp4.mp4`), and will be **permanently deleted** if `npm run build` runs `rm(dist)` before it is moved out.
4. **Missing Images Required by `about_v2.html`:**
   * `about_v2.html` references 4 external PNGs not yet present in the repo (`animated_teams_call_stock_image_2.png` / `_1`, `Scrum Flow and Continuous Facilitation_2.png` / `_1`, `Six-Panel Continuous Facilitation Flowchart.png`, `Soft and Hard Skills Infographic NO BG_2.png` / `_1`) and references `introduction-video-thumbnail.webp` via broken relative path `source/assets/portfolio/...` instead of `/assets/...`.

---

## 2. Functional & UI Bugs

5. **Duplicate `handleEnquirySubmit` Definition (`consolidated.html` vs `integration.js`):**
   * `consolidated.html` defines a mock `function handleEnquirySubmit(event)` at line 3632 (which only prints "is staged for...") while also loading `<script src="/integration.js" defer></script>` (which assigns `window.handleEnquirySubmit` for real FormSubmit delivery). Any refactor must keep **only** the real FormSubmit handler + `_honey` anti-spam field.
6. **Resume Buttons in `consolidated.html` Do Not Download Files:**
   * `openResumeModal()` only displays the path string (e.g., `/downloads/colleen-thomas-full-resume.pdf`) inside a modal without an `<a>` download link, whereas `approved-home.html` and the footer provide real downloadable `<a href="..." download>` links.
7. **Broken Footer Social Icons in `source/approved-footer.html`:**
   * Uses `cp-fa-brands cp-fa-linkedin` and `cp-fa-github`, which have no CSS rules anywhere in `dist/*.css` (Font Awesome requires `fa-brands`). Icons are invisible on `/terms/` and `404.html`.
8. **Missing Mobile Hamburger Menu in `consolidated.html` & `approved-header.html`:**
   * `consolidated.html` wraps all nav links vertically on `<= 680px`; `approved-header.html` omits `.nav-toggle` even though `site.js` expects it. (`about_v2.html` and `use-cases_v3.html` both include `#mobileMenuBtn` + `#mobileNavMenu`.)
9. **Placeholder / Inconsistent External Links in `about_v2.html`:**
   * `about_v2.html` uses relative `.html` links (`index.html`, `experience.html`, `projects.html`, `resume-full.pdf`, `terms.html`) instead of `/`, `/experience/`, `/use-cases/`, `/downloads/...`, `/terms/`; links social buttons to generic `https://www.linkedin.com` and `https://github.com` instead of `https://www.linkedin.com/in/colleenpthomas/` and `https://github.com/collberryza`; uses `tel:0839296777` instead of `https://wa.me/27839296777`; and still contains Vimeo privacy hash placeholder `REPLACE_WITH_VIMEO_PRIVACY_HASH_IF_REQUIRED`.
10. **Placeholder Content & Loom Slots in `use-cases_v3.html`:**
    * `UC-01` currently shows `"Placeholder Thumbnail"` / `"Evidence Slot Ready"` boxes (to be replaced with the 4 newly uploaded UC-01 evidence screenshots). `UC-02` and `UC-03` still contain `"Placeholder for..."` evidence copy, and the 3 walkthrough cards say `"Loom Embed Slot"` / `"Replace with approved Loom embed URL after prototype sign-off"`.
11. **Uploaded 5-Page Resume PDF (`media_1797744784400_d0b95f97.pdf`) Has a Blank Page 2:**
    * Page 2 contains only the top CT header and bottom footer with no body content. Do not publish this variant without fixing pagination (prefer the clean 3-page Full and 2-page Summary PDFs).

---

## 3. Design Token & Brand Consistency Discrepancies

12. **Footer Color & Subtitle Divergence:**
    * Footer background varies across files: `#2B2D32` (`consolidated.html`), `#2B2D31` (`approved-shell.css`, `use-cases_v3.html`), `#36383E` (`about_v2.html`).
    * Footer subtitle (`Senior Scrum Master & Coach`) is `#CB3576` in Brand PDF & `consolidated.html`, `#FFFFFF` in `approved-shell.css` line 358, and `#D6CFAF` in `about_v2.html` / `use-cases_v3.html`.
13. **Header Subtitle & Nav Label Divergence:**
    * Header subtitle is `#CB3576` in `consolidated.html` / `approved-shell.css` vs `#6B707B` in `about_v2.html` / `use-cases_v3.html`.
    * Nav labels vary between `Experience & Education` / `Use Cases & Projects` / `Contact` vs `Exp & Edu` / `Use Cases` / `Let's Connect ↗`.

---

## 4. Deployment & Hostinger Configuration Gaps

14. **Root `.htaccess` Exposes `/dist/` Edge Cases & Misses `package.json`:**
    * Current `.htaccess` blocks `source|scripts|worker|.openai|.git` but not `package.json`, routes 404s to `index.html` instead of `404.html`, and lacks HTTPS forcing and clean `/dist/`-less directory trailing-slash handling. Moving to a `dist/`-only CI/CD deployment eliminates exposing repo internals altogether.
15. **Hardcoded Production URLs & Validator Assumptions:**
    * `build-consolidated.mjs`, `layout.mjs`, and `approved-contact.html` hardcode `https://colleen-thomas.digiberry.io` (must become `SITE_URL`-configurable for `staging-colleen-thomas.digiberry.io`).
    * `validate-artifact.mjs` asserts `.openai/hosting.json`, `/projects/index.html`, `/certifications/index.html`, and legacy `colleen-*.webp` filenames, which will fail once legacy files are retired unless updated alongside the refactor.
16. **FormSubmit Domain Activation:**
    * Changing from prototype/root to live `colleen-thomas.digiberry.io` and `staging-colleen-thomas.digiberry.io` requires one live test submission on each hostname to activate email delivery to `colleen@digiberry.io`.
