# Git Baseline & Protection Snapshot

**Audit Date:** 2026-12-20  
**Repository:** `https://github.com/CollberryZA/colleen-portfolio.git` (`origin`)  
**Rule:** Zero Git operations (no branch switches, commits, resets, pushes, or tags) were executed during Stage 0.

---

## 1. Branches, HEAD & Tags

* **Current Branch (`HEAD`):** `main` (`0459a45`)
* **Local Branches:**
  * `main` → `0459a45` (`origin/main`)
  * `staging` → `d16dd09` (`origin/staging`)
* **Remote Branches:**
  * `origin/main` → `0459a45`
  * `origin/staging` → `d16dd09`
* **Tags:**
  * `v1.0.0` → points to `d16dd09` (on `staging`)
* **GitHub Workflows (`.github/`):** **None** (`.github/` directory does not exist).

---

## 2. Commit History (Full Log)

| Commit | Refs | Author / Summary |
| :--- | :--- | :--- |
| `0459a45` | `HEAD -> main, origin/main` | `chore: untrack and ignore Windows desktop.ini` |
| `d16dd09` | `tag: v1.0.0, origin/staging, staging` | `chore: finalize v1.0.0 portfolio build, contact integration, and validation` |
| `e13a936` | — | `Add root .htaccess to serve dist and block internal folders` |
| `39f7804` | — | `Initial import of portfolio source, scripts, and dist build` |

---

## 3. Uncommitted Modifications & Untracked Files (Preserve Before Restructuring!)

### 3.1 Modified Tracked Files (`git diff --stat`)
* `source/approved-header.html` (+3 / -3): Changed nav link text from `Experience`, `Use Cases & Projects`, `Contact` → `Exp & Edu`, `Use Cases`, `Lets Connect`.
* `source/approved-footer.html` (+3 / -3): Changed footer Portfolio links to match (`Exp & Edu`, `Use Cases`, `Lets Connect`).
* `source/downloads/colleen-thomas-full-resume.docx` (`41,869` → `43,824` bytes)
* `source/downloads/colleen-thomas-full-resume.pdf` (`697,395` → `184,106` bytes)
* `source/downloads/colleen-thomas-summary.docx` (`39,175` → `41,506` bytes)
* `source/downloads/colleen-thomas-summary.pdf` (`80,268` → `124,789` bytes)
* `dist/downloads/colleen-thomas-full-resume.{docx,pdf}` & `dist/downloads/colleen-thomas-summary.{docx,pdf}` (matching copies of `source/downloads/`).

*Note:* The newly uploaded resumes in `.user_uploaded/` (`86,237` B / `82,052` B PDFs and `43,794` B / `41,762` B DOCXs) are newer/distinct from the uncommitted Dec 5 files currently sitting in `source/downloads/`.

### 3.2 Untracked Files
* `source/assets/portfolio/introduction-video-thumbnail.webp` (`138,256` bytes) — **Preserve** (used by `about_v2.html`).
* `dist/assets/images/video-thumnail.webp.webp` (`138,256` bytes) — Exact SHA-256 duplicate (`6310E26BC033...`) of the thumbnail above; **Delete in Stage 3** once `source/assets/` is confirmed preserved.
* `dist/assets/videos/my-introduction-video..mp4.mp4` (`407,384,587` bytes) — **DO NOT COMMIT OR DELETE IN PLACE**. Move safely out of the repository/build directory before running `npm run build` (`rm(dist)` would destroy it).
* `desktop.ini` — Windows Explorer folder file (already in `.gitignore`).

---

## 4. Certificate Baseline

* **12 Coursera verification PDFs** in `source/downloads/certificates/` & `dist/downloads/certificates/` are committed and unchanged since `39f7804`.
* **12 WebP certificate images/thumbnails** in `source/assets/certificates/` & `dist/assets/certificates/` are committed and unchanged.

---

## 5. Recommended Branching & Release Workflow

```text
feature/<task-name>  ──(PR + ci.yml pass)──▶  staging  ──(deploy-staging.yml)──▶  staging-colleen-thomas.digiberry.io
                                                │
                                      (PR + review + ci.yml pass)
                                                ▼
                                              main  ──(deploy-production.yml)──▶  colleen-thomas.digiberry.io
                                                │
                                      git tag -a v2.0.0
```

* Protect `main` and `staging` with required status check `ci / build-and-validate`.
* Tag every production release on `main` (`v2.0.0`, `v2.1.0`, etc.) so rollback can re-deploy any prior tag.
