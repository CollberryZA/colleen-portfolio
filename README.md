# Colleen Thomas | Professional Portfolio

Static multi-page portfolio for **Colleen Thomas** (Senior Scrum Master, Agile Coach & Technical Project Manager), showcasing delivery experience, coaching artifacts, verified credentials, and sanitized case studies.

- **Live URL:** `https://colleen-thomas.digiberry.io`
- **Contact:** `colleen@digiberry.io`
- **Visibility:** Unlisted (`noindex, nofollow, noarchive` via meta tags and `robots.txt`)

## Routes & Structure
- `/` — Home (Executive summary, delivery highlights, resume downloads)
- `/about/` — About, Agile coaching philosophy, tools & background
- `/experience/` — Experience, education & verified Coursera credentials
- `/use-cases/` — Sanitized cohort & personal delivery case studies
- `/contact/` — Direct contact form (FormSubmit AJAX) & social links

## Project Layout
- `source/pages.mjs` & `source/layout.mjs` — Page content, metadata & navigation shell
- `source/styles.css` & `source/site.js` — Brand tokens, responsive layout & UI interactions
- `source/assets/` & `source/downloads/` — CT brand marks, portraits, certificates & PDFs
- `scripts/build-site.mjs` — Generates static `dist/` output
- `scripts/validate-artifact.mjs` — Validates routes, assets, metadata & PDF signatures

## Build & Validate Locally
```bash
npm run build
npm run validate
