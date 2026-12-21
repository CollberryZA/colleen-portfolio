# GitHub Actions CI

## Purpose

`.github/workflows/ci.yml` is the portfolio's build and validation gate.

It:

- Runs for pull requests targeting `main`, `staging`, or feature branches.
- Runs for pushes to `main`, `staging`, or feature branches.
- Checks out source without repository secrets.
- Uses the Node.js version in `.nvmrc`.
- Runs `npm run build:staging` for pushes to `staging` and pull requests targeting `staging`.
- Runs `npm run build:validate` for other configured branches and pull requests.
- Fails when clean build, artifact validation, accessibility checks, or link checks fail.
- Uploads `dist/`, including hidden files such as `.htaccess`, as a short-lived GitHub Actions artifact for inspection.

It does not:

- Deploy to staging or production.
- Create or update repository commits.
- Push generated deployment files.
- Use FTP, SSH, hosting, or cloud credentials.
- Read or expose environment secrets.

## Relevant Changes

CI runs only when relevant source, script, package, Node version, or workflow files change:

- `source/**`
- `scripts/**`
- `package.json`
- `.nvmrc`
- `.github/workflows/ci.yml`

Documentation-only changes do not trigger the portfolio build.

## Branch Strategy

The existing branch strategy remains:

```text
feature/* -> pull request -> staging -> pull request -> main
```

- Feature branches receive CI on pushes and pull requests.
- `staging` receives CI on pushes and pull requests.
- `main` receives CI on pushes and pull requests.
- Production deployment remains a separate, explicitly configured process.

## Generated Files

`dist/` remains ignored by Git and is not committed by CI. The generated artifact is retained only as an Actions artifact for seven days. The artifact is for inspection or an explicitly approved deployment; CI does not deploy it.
