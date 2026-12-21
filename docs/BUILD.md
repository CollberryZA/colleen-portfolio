# Build Process

## Requirements

- Node.js with ESM support.
- No npm dependencies.
- No frontend framework or package installation.

The repository's only build dependencies are Node.js core modules.

## Commands

```powershell
npm run build
npm run validate
npm run build:validate
npm run build:staging
```

- `npm run build` creates a clean `dist/`.
- `npm run validate` verifies the generated artifact.
- `npm run build:validate` performs a clean build and full validation.
- `npm run build:staging` creates and validates a clean artifact with staging canonical URLs.

Use `npm run build:staging` for the non-indexed staging site. Use `npm run build:validate` for production-canonical output. These commands do not deploy.

## Build Sources

The build reads:

- `source/pages/*/page.json` for route metadata.
- `source/pages/*/index.html` for page content.
- `source/components/*.html` for shared assembly.
- `source/styles/`, `source/tokens/`, and `source/scripts/` for global/page assets.
- `source/assets/` for images and brand media.
- `source/downloads/` for resumes and certificates.
- `source/static/.htaccess` and `source/static/robots.txt` for deployment configuration.

## Assembly

1. Delete `dist/` completely.
2. Create a new empty output directory.
3. Read the seven page metadata files.
4. Verify that exactly seven page directories exist.
5. Render each page with shared head, header, footer, modal and back-to-top components.
6. Insert canonical URL, title, description, social metadata and JSON-LD values.
7. Insert that page's declared global/page stylesheets and scripts.
8. Copy assets, downloads, styles, tokens and scripts into `dist/`.
9. Copy `.htaccess` and `robots.txt` into the deployment root.
10. Write clean directory-route HTML and `404.html`.

## URL Structure

- `/` → `dist/index.html`
- `/about/` → `dist/about/index.html`
- `/experience/` → `dist/experience/index.html`
- `/use-cases/` → `dist/use-cases/index.html`
- `/contact/` → `dist/contact/index.html`
- `/terms/` → `dist/terms/index.html`
- `/404.html` → `dist/404.html`

## Deployment

Deploy only the contents of `dist/`. The production server does not require `source/`, `scripts/`, `docs/`, `archive/`, `package.json`, or the repository `.git/` directory.

Repeated builds are deterministic: `dist/` is removed before assembly, stale generated files cannot remain, and source assets and downloads are copied unchanged.
