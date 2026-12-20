# Deployment Validation

## Commands

```powershell
npm run validate
npm run build:validate
```

`npm run validate` validates an existing `dist/`.
`npm run build:validate` removes and recreates `dist/`, then validates it.

## Report

The validator prints:

- Total checks.
- Passed checks.
- Critical failures.
- Warnings.
- Final `VALIDATION PASSED` or `VALIDATION FAILED`.

## Critical Coverage

- Seven expected HTML routes.
- URL-to-file mapping.
- Internal links.
- Local image, stylesheet and JavaScript paths.
- Resume and certificate downloads.
- PDF signatures.
- Page metadata and canonical URLs.
- HTML structure and accessibility basics.
- Archived-file absence.
- Development-only `dist/` exclusions.
- Approved external dependency hosts.
- 404 and deployment configuration.
- Asset and download byte-for-byte hashes.

The validator exits with code `1` when any critical check fails.
