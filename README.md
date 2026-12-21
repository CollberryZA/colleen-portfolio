# Colleen Thomas Portfolio

A zero-dependency static portfolio built with Node.js ESM, standalone HTML pages, CSS, and vanilla JavaScript.

## Pages

The site has seven standalone routes:

- `/` — Home
- `/about/` — About
- `/experience/` — Experience and certificates
- `/use-cases/` — Use Cases
- `/contact/` — Contact
- `/terms/` — Terms
- `/404.html` — Not found

## Source layout

| Path | Purpose |
|---|---|
| `source/pages/<page>/` | Page HTML and route metadata (`page.json`) |
| `source/components/` | Shared head, header, footer, modal, and back-to-top markup |
| `source/styles/` | Global, component, utility, and page-specific CSS |
| `source/tokens/` | Brand and design tokens |
| `source/scripts/` | Shared and page-specific vanilla JavaScript |
| `source/assets/` | Images, icons, and media used by active pages |
| `source/downloads/` | Approved resume and certificate files |
| `source/static/` | Deployment files such as `.htaccess` and `robots.txt` |
| `scripts/` | Zero-dependency build and artifact-validation scripts |
| `docs/` | Architecture, build, validation, deployment, and audit documentation |
| `archive/` | Historical, superseded, duplicate, and approved reference files; never deployed |
| `dist/` | Generated deployment output; ignored by Git and never edited by hand |

The approved About and Use Cases source HTML files are preserved under `archive/approved-sources/`. They are references, not runtime pages.

## Build and validate

Use Node.js 24 (see `.nvmrc`). No dependency installation is required.

```powershell
npm run build
npm run validate
npm run build:validate
npm run build:staging
```

- `npm run build` recreates `dist/` using production canonical URLs.
- `npm run validate` validates an existing production-canonical `dist/`.
- `npm run build:validate` performs a clean production-canonical build and validation.
- `npm run build:staging` performs a clean staging-canonical build and validation for `staging-colleen-thomas.digiberry.io`.

Always rebuild after changing source. Do not edit or commit `dist/`; it is disposable build output. See [docs/BUILD.md](docs/BUILD.md) and [docs/VALIDATION.md](docs/VALIDATION.md).

## Branch and release process

The GitHub default branch is `main`. Use `staging` for integration and the non-indexed staging preview:

```text
feature/* -> pull request -> staging -> review staging -> pull request -> main
```

GitHub Actions builds and validates changes but does not deploy. A change to `staging` uses staging canonical URLs and uploads a short-lived artifact that includes hidden files such as `.htaccess`. Deployment is a separate, reviewed operation:

1. Validate with `npm run build:staging`.
2. Back up the existing staging deployment.
3. Deploy only the contents of `dist/` to the staging document root, including hidden files.
4. Verify routes, assets, downloads, security paths, canonical URLs, and search-engine restrictions.
5. Promote to production only after review and explicit approval. Build production output with `npm run build:validate`, back up production, and deploy only that validated `dist/` output.

Do not upload the repository, source files, documentation, archives, build scripts, or `.git/`. Do not deploy directly to production from a feature or staging branch. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md), [docs/CI.md](docs/CI.md), and [docs/RELEASE-READINESS.md](docs/RELEASE-READINESS.md).

## Evidence and media

- The current Use Case 01–03 image galleries use assets under `source/assets/media/`.
- The UC02 image order and descriptions are documented in [docs/use-cases/UC02/README.md](docs/use-cases/UC02/README.md).
- Vimeo is used for the About introduction; the Loom slot remains a placeholder pending approval.
- UC03 production-readiness caveats are recorded in [docs/RELEASE-READINESS.md](docs/RELEASE-READINESS.md). Do not alter the evidence screenshots without approval.
