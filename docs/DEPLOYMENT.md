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
npm run build:validate
npm run build:staging
```

Use `npm run build:staging` for the staging subdomain. It generates staging canonical URLs for `staging-colleen-thomas.digiberry.io`. Use `npm run build:validate` for the production-host canonical by default.

The result must contain:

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

1. Open the staging subdomain document root in Hostinger File Manager or FTP.
2. Confirm the target is `staging-colleen-thomas.digiberry.io`.
3. Back up the existing staging document root if needed.
4. Upload the contents of local `dist/`, not the `dist/` directory itself.
5. Confirm the root contains `index.html`, `.htaccess`, and `robots.txt`.
6. Confirm `assets/`, `downloads/`, `scripts/`, `styles/`, and `tokens/` are present.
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
- Test all UC-01 evidence images.
- Test mobile navigation and the mobile menu.
- Test the About process popover.
- Test the Use Cases card expansion and evidence modal.
- Test the Experience role-detail modal.
- Test the Contact form only after the staging hostname is activated with FormSubmit.
- Confirm staging `robots.txt` disallows crawling.
- Confirm no `/source/`, `/scripts/`, `/docs/`, `/archive/`, `/package.json`, or `/.git/` path is public.

## Search and Privacy

Staging should remain excluded from search:

- `<meta name="robots" content="noindex, nofollow, noarchive">`
- Googlebot directives in generated HTML.
- `dist/robots.txt` containing `Disallow: /`.

## FormSubmit

The contact form targets `colleen@digiberry.io` through FormSubmit. If it has not been activated for the staging hostname, submit a test only after deployment and complete any activation email sent by FormSubmit.

Do not publish confidential form submissions or test personal data.
