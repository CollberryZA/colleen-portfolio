# Hostinger Staging Deployment

## Deployable Package

Deploy only the contents of `dist/` to the staging document root.

Do not upload:

- `source/`
- `scripts/`
- `docs/`
- `archive/`
- `package.json`
- `node_modules/`
- `.git/`
- `.github/`
- `local-media-backup/`
- Generated repository history or logs

## Generate the Package

```powershell
npm run build:staging
```

This command creates and validates staging canonical URLs for `staging-colleen-thomas.digiberry.io`. For production, wait for explicit approval and use `npm run build:validate`. Each command performs a clean build; do not run both for one deployment.

The generated result must contain:

- `index.html`
- `about/index.html`
- `experience/index.html`
- `use-cases/index.html`
- `contact/index.html`
- `terms/index.html`
- `404.html`
- `.htaccess`
- `robots.txt`
- `assets/`
- `downloads/`
- `scripts/`
- `styles/`
- `tokens/`

## Hostinger Upload

1. Confirm the target is `staging-colleen-thomas.digiberry.io` and its document root is separate from production.
2. Back up the existing staging deployment before replacing it.
3. Upload only the contents of validated local `dist/`, including hidden files; do not upload the `dist/` directory itself or any repository files.
4. Confirm the root contains `index.html`, `.htaccess`, and `robots.txt`.
5. Confirm `assets/`, `downloads/`, `scripts/`, `styles/`, and `tokens/` are present.
6. Confirm the deployed document root does not retain repository or development files.
7. Confirm directory names do not contain extra case or encoding differences.

Do not enable PHP runtimes or upload server-side application dependencies. Apache serves these static files directly.

## Routing

Expected staging URLs:

- `/`
- `/about/`
- `/experience/`
- `/use-cases/`
- `/contact/`
- `/terms/`
- `/404.html`

Apache `.htaccess` must:

- Force HTTPS.
- Use `index.html` as the directory index.
- Serve `/404.html` for missing resources.
- Redirect `/projects/` to `/use-cases/`.
- Redirect `/certifications/` to `/experience/#certificates-section`.
- Redirect legacy resume filenames to `/downloads/resumes/`.
- Set security and MIME-safe response headers.
- Block accidental access to internal paths.

## Hostinger Checks

After upload:

- Open staging over HTTPS.
- Test every route with and without a trailing slash where applicable.
- Test `/projects/` and `/certifications/`.
- Test a missing URL and confirm `/404.html` is used.
- Test every resume PDF and DOCX link.
- Test every certificate PDF link from `/experience/`.
- Test all About images and the Vimeo embed.
- Test UC01, UC02, and UC03 evidence galleries and modal navigation.
- Confirm each of the three video demonstration thumbnails is visible and the Loom slot remains an intentional placeholder.
- Test mobile navigation and the mobile menu.
- Check desktop, tablet, and mobile layouts.
- Test the About process popover.
- Test Use Cases card expansion and evidence modal.
- Test the Experience role-detail modal.
- Test the Contact form only after the staging hostname is activated with FormSubmit.
- Confirm staging `robots.txt` disallows crawling.
- Confirm `/source/`, `/docs/`, `/archive/`, `/.git/`, `/.github/`, `/node_modules/`, and `/package.json` are not exposed. Built frontend files under `/scripts/` are intentionally public and must load for the site to work.
- Confirm canonical URLs use the staging hostname and there are no mixed-content errors or unexpected redirects.

## Search and Privacy

Staging should remain excluded from search:

- `<meta name="robots" content="noindex, nofollow, noarchive">`
- Googlebot directives in generated HTML.
- `dist/robots.txt` containing `Disallow: /`.

## FormSubmit

The contact form targets `colleen@digiberry.io` through FormSubmit. If it has not been activated for the staging hostname, submit a test only after deployment and complete any activation email sent by FormSubmit.

Do not publish confidential form submissions or test personal data.

## Production Promotion

Production is a separate release. After explicit approval, build with `npm run build:validate`, back up the production document root, and deploy only the validated contents of `dist/`. Do not change DNS or use the staging document root as a production target.
