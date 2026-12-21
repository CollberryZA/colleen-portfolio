# Archive Directory

This directory preserves historical, superseded, and duplicate files from before the Stage 1 modular architecture restructure.

**Archive Policy:**
- Nothing under `archive/` is imported, copied, or compiled by `scripts/build-site.mjs`.
- Nothing under `archive/` is deployed to Hostinger staging or production.
- Files in `archive/duplicates/` and `archive/legacy-assets/` are retained here until explicit Stage 2+ deletion approval.

## Subfolders
- `approved-sources/`: Exact copies of the authoritative `about_v2.html` and `use-cases_v3.html` approved HTML sources.
- `legacy-pages/`: Superseded consolidated monolith (`consolidated.html`), early `.mjs` page/layout builders (`pages.mjs`, `layout.mjs`, `uat-home.mjs`), legacy partial fragments (`approved-*.html`), CSS stylesheets (`styles.css`, `prototype.css`, `refinements.css`, `contact-prototype.css`, `approved-shell.css`), and old JS (`site.js`, `integration.js`).
- `legacy-scripts/`: Retired build/migration helpers (`build-consolidated.mjs`, `generate-auth-worker.mjs`, `prepare-portfolio-images.mjs`, `update-resume.py`, `root-htaccess.legacy`).
- `legacy-worker/`: Obsolete Cloudflare Worker (`worker-index.js`) and `.openai/hosting.json`.
- `legacy-assets/`: Unreferenced or superseded brand graphics, old stock/generated likenesses, the superseded UC-01 evidence images, and archived portfolio PDF (`DigiBerry-Client-Portfolio.pdf`).
- `legacy-resumes-dec5/`: Uncommitted December 5 resume PDF/DOCX edits preserved prior to replacing active downloads with the newly uploaded resumes.
- `external-drafts/`: Newly uploaded 5-page resume draft (`colleen-thomas-profile-5p-draft.{pdf,docx}`) preserved here due to blank page 2 pagination issue.
- `duplicates/`: Exact byte-for-byte duplicate assets preserved prior to deletion approval (`video-thumnail.webp.webp`).
