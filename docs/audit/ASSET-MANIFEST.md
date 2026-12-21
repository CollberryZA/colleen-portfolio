# Portfolio Asset and Download Manifest

**Audit Date:** 2026-12-21
**Scope:** Original files in `source/assets/` and `source/downloads/`, plus the separately hosted introduction video.

The approved About and Use Cases designs remain the reference for active pages. UC03 evidence attachments supplied with a double `.png` suffix contained JPEG data; repository copies were converted to valid PNG files, and the internal hostname in the Image 03 copy was replaced with `example.invalid`. Other evidence screenshots were not altered.

## Brand Assets

| Asset | Purpose | Active Use |
|---|---|---|
| `source/assets/brand/ct-badge.jpg` | Original CT badge portrait/brand asset | Preserved brand reference; not a runtime active-page dependency |
| `source/assets/brand/ct-favicon.png` | PNG favicon fallback and Apple-touch asset | Shared page head |
| `source/assets/brand/ct-favicon.svg` | Vector favicon | Shared page head |
| `source/assets/brand/ct-logo-horizontal.svg` | Approved horizontal CT lockup | Preserved brand package; available for future shell use |
| `source/assets/brand/ct-logo-stacked.svg` | Approved stacked CT lockup | Preserved brand package; available for future shell use |
| `source/assets/brand/og-share-card.jpg` | Social preview image | Open Graph and Twitter metadata |

## Shared Page Asset

| Asset | Purpose | Active Use |
|---|---|---|
| `source/assets/shared/contact-workspace.jpg` | Contact-page workspace photograph | `/contact/` |

## Home Assets

| Asset | Purpose | Active Use |
|---|---|---|
| `source/assets/pages/home/colleen-portrait-2026.jpg` | Current professional portrait | Home hero and resume-preview frame |
| `source/assets/pages/home/proof-photo-1.jpg` | Home portfolio proof card | Home Use Cases proof card |
| `source/assets/pages/home/proof-photo-2.jpg` | Home portfolio proof card | Home project/toolkit proof card |
| `source/assets/pages/home/proof-photo-3.jpg` | Home portfolio proof card | Home Experience/Education proof card |
| `source/assets/pages/home/resume-preview.png` | Resume preview graphic | Home resume preview and resume section |

## About Assets

| Asset | Purpose | Active Use |
|---|---|---|
| `source/assets/pages/about/animated_teams_call_stock_image_2.png` | Approved team-facilitation hero image | `/about/` hero |
| `source/assets/pages/about/scrum-flow-diagram.png` | Base five-step continuous-facilitation diagram | `/about/` MAKE WORK MOVE. section |
| `source/assets/pages/about/scrum-flow-sprite.png` | Six-panel interactive process sprite | `/about/` process-step interaction |
| `source/assets/pages/about/skills-infographic.png` | Soft/hard skills infographic | `/about/` capabilities section |
| `source/assets/pages/about/oil-painting-2013.jpg` | Personal 2013 oil painting | `/about/` Three Things About Me section |

## Use Cases Assets

| Asset | Purpose | Active Use |
|---|---|---|
| `source/assets/media/uc01-ledgerflow-board.png` | Jira Sprint 3 board evidence | UC01 card and first gallery item |
| `source/assets/media/uc01-release-readiness.png` | Release readiness checklist | UC01 Delivery Gates / Readiness |
| `source/assets/media/uc01-gap-visibility-tracker.png` | Cohort gap and visibility tracker | UC01 Risk & Visibility |
| `source/assets/media/uc01-delivery-analytics.png` | Delivery analytics and traceability dashboard | UC01 Outcomes & Telemetry |
| `source/assets/media/uc02_01_squad_wip_board.png` | Squad WIP board | UC02 gallery, Image 01 |
| `source/assets/media/uc02_02_cfd_cycle_time.png` | Cumulative flow and cycle-time evidence | UC02 gallery, Image 02 |
| `source/assets/media/uc02_03_governance_playbook.png` | Governance playbook | UC02 gallery, Image 03 |
| `source/assets/media/uc02_04_retro_flow_scorecard.png` | Retrospective flow scorecard | UC02 gallery, Image 04 |
| `source/assets/media/uc03_01_ingestion_pipeline.png` | Sprint telemetry and commit ingestion pipeline | UC03 gallery, Image 01 |
| `source/assets/media/uc03_02_sprint_summary_ui.png` | AI sprint summary and risk digest | UC03 gallery, Image 02 |
| `source/assets/media/uc03_03_release_notes_diff.png` | Release-note draft and Jira/PR traceability | UC03 gallery, Image 03 |
| `source/assets/media/uc03_04_approval_scorecard.png` | Human sign-off and audit scorecard | UC03 gallery, Image 04 |
| `source/assets/media/figjam-vs-miro-thumbnail.png` | FigJam vs Miro demonstration thumbnail | More Ways to Explore: Agile Tooling & Collaboration |
| `source/assets/media/making-work-visible-thumbnail.png` | Kanban visibility demonstration thumbnail | More Ways to Explore: Delivery Visibility |
| `source/assets/media/behind-the-delivery-thumbnail.png` | Delivery practices demonstration thumbnail | More Ways to Explore: Working Practices |

The four earlier UC-01 images, which are no longer referenced by active page code, are retained under `archive/legacy-assets/` and are not copied to `dist/`.

## Introduction Video Asset

| Asset | Purpose | Active Use |
|---|---|---|
| `source/assets/media/introduction-video-thumbnail.webp` | Vimeo poster/thumbnail | `/about/` professional introduction |
| `local-media-backup/my-introduction-video.mp4` | Original local MP4 master/backup | Preserved locally and excluded from Git/dist; Vimeo video ID `1255808302` is the active web embed |

The MP4 is not copied to `dist/`. It is not referenced as a local web asset. The approved About page uses Vimeo and the local thumbnail only.

## Certificate Preview Images

These original WebP assets are preserved and copied to `dist/assets/certificates/`, but the active Experience page currently uses downloadable certificate PDFs and external Coursera verification links rather than these previews.

| Asset | Purpose |
|---|---|
| `source/assets/certificates/adobe-ecommerce.webp` | Adobe e-commerce certificate preview |
| `source/assets/certificates/agile-coaching.webp` | Agile coaching certificate preview |
| `source/assets/certificates/agile-scrum.webp` | Agile/Scrum certificate preview |
| `source/assets/certificates/psm-preparation.webp` | PSM preparation preview |
| `source/assets/certificates/scrum-capstone.webp` | Scrum capstone certificate preview |
| `source/assets/certificates/working-scrum-master.webp` | Working as Scrum Master certificate preview |
| `source/assets/certificates/thumb-adobe-ecommerce.webp` | Adobe e-commerce thumbnail |
| `source/assets/certificates/thumb-agile-coaching.webp` | Agile coaching thumbnail |
| `source/assets/certificates/thumb-agile-scrum.webp` | Agile/Scrum thumbnail |
| `source/assets/certificates/thumb-psm-preparation.webp` | PSM preparation thumbnail |
| `source/assets/certificates/thumb-scrum-capstone.webp` | Scrum capstone thumbnail |
| `source/assets/certificates/thumb-working-scrum-master.webp` | Working as Scrum Master thumbnail |

## Resume Downloads

| Download | Purpose | Active Page Use |
|---|---|---|
| `source/downloads/resumes/colleen-thomas-full-resume.pdf` | Approved full executive resume PDF | Home and footer |
| `source/downloads/resumes/colleen-thomas-full-resume.docx` | Approved full executive resume Word source | Home |
| `source/downloads/resumes/colleen-thomas-full-resume-ats.pdf` | Approved ATS full resume PDF | Home and footer |
| `source/downloads/resumes/colleen-thomas-full-resume-ats.docx` | Approved ATS full resume Word source | Home |
| `source/downloads/resumes/colleen-thomas-summary.pdf` | Approved 2-page summary resume PDF | Home and footer |
| `source/downloads/resumes/colleen-thomas-summary.docx` | Approved summary resume Word source | Home |

## Certificate Downloads

| Download | Certificate |
|---|---|
| `source/downloads/certificates/LFGB2TBTJQ2J.pdf` | Scrum Master PSM I Preparation Specialization |
| `source/downloads/certificates/OXSXI0FVRIHJ.pdf` | Introduction to Agile Development and Scrum |
| `source/downloads/certificates/YYKE7U7VYWF1.pdf` | Coaching Agile Teams |
| `source/downloads/certificates/22A5HCAP164A.pdf` | Working as a Scrum Master |
| `source/downloads/certificates/HVKAQBVH9AEK.pdf` | Scrum Master Capstone |
| `source/downloads/certificates/9O81G7NXJP03.pdf` | Practice Exam for Certified Scrum Master |
| `source/downloads/certificates/LQYRW100S7NK.pdf` | Introduction to Scrum Master Profession |
| `source/downloads/certificates/5O8FR5T15HY2.pdf` | Adobe Ecommerce Foundation Specialization |
| `source/downloads/certificates/WM00TYERGWDA.pdf` | Adobe Course 1 |
| `source/downloads/certificates/I8C2SJPJQ8LG.pdf` | Adobe Course 2 |
| `source/downloads/certificates/LDQ9FGR2C52D.pdf` | Adobe Course 3 |
| `source/downloads/certificates/XWP04RL6FT4T.pdf` | Adobe Course 4 |

All certificate PDFs are linked from `/experience/` and copied unchanged to `dist/downloads/certificates/`.

## Distribution Rules

- `source/assets/` is the active source of truth.
- `source/downloads/` is the active downloadable-document source of truth.
- `dist/` is generated and must contain byte-identical copies of all source assets and downloads.
- `archive/` contains legacy and superseded files and is never referenced by active pages.
- The original MP4 remains under `local-media-backup/`, excluded by `.gitignore`, and is not published locally.
