# Portfolio delivery: request through UAT

**Status:** Draft case-study evidence  
**Evidence period:** 24 October 2026 onward  
**Project:** Colleen Thomas professional portfolio  
**Purpose:** Demonstrate how work can move from a stakeholder request through approved design, implementation, testing, UAT, and release governance.

> **Disclosure:** The portfolio work described here was actually performed. Jira tracking began after some work had already been completed. Sprint dates, story points, and junior-developer effort estimates were reconstructed retrospectively to organize the evidence; they are planning estimates, not original commitments or time logs. Later sprints remain planned or in progress until their Jira and UAT evidence confirms an outcome.

## Delivery flow

```mermaid
flowchart LR
    A[Request and scope] --> B[Requirements and acceptance criteria]
    B --> C[Approved wireframes and prototype version]
    C --> D[Development backlog and department handoff]
    D --> E[Code review]
    E --> F[Manual testing]
    F --> G[UAT feedback and sign-off]
    G --> H[Release readiness and deployment]
    H --> I[Post-release review and reporting]
```

Each handoff should carry an owner, acceptance criteria, dependencies, the approved design/version where relevant, and evidence required by the next team. A change does not become release-ready merely because implementation is complete.

## Reconstructed delivery timeline

| Sprint | Dates | Focus | Record boundary |
| --- | --- | --- | --- |
| S1: Historical Mapping | 24 Oct–6 Nov 2026 | Reconstruct the initial portfolio baseline | Actual earlier work mapped retrospectively; estimates are illustrative |
| S2: Portfolio Foundation | 7–20 Nov 2026 | Routes, résumé downloads, and brand assets | Completed work recorded in Jira; completion evidence remains linked to its issue records |
| S3: Portfolio Pages & Release | 21 Nov–4 Dec 2026 | Page updates, shared features, verification, and release records | Completed work recorded in Jira; it is not original time-tracking data |
| S4: About Page UAT & Handoff | 5–18 Dec 2026 | About page review, manual testing, visible evidence, and sign-off tracking | Open work must remain open until test evidence and UAT decisions are captured |
| S5: Traceability & Report | 19 Dec 2026–1 Jan 2027 | Prototype gate, handoffs, GitHub traceability, and reporting | Planned; do not report as completed |

The sprint ranges organize a real work history. They do not imply that Jira was used to record the original daily activity.

## What the delivery record is intended to show

- **Intake:** a request is translated into scope, stakeholders, requirements, and acceptance criteria.
- **Design readiness:** development receives the approved wireframe/prototype version and knows which change it represents.
- **Cross-team handoff:** work moves between design, development, review, testing, UAT, and operations with ownership and blockers visible.
- **Small, testable backlog items:** each story has a clear user outcome, acceptance criteria, estimate, priority, and relevant sprint.
- **Quality and release:** manual test results, UAT decisions, release readiness, deployed URL checks, and rollback details are recorded before a release is called complete.
- **Reporting:** Jira data can support sprint scope, completed points, estimates, queue status, and capacity views once the lifecycle and evidence are reconciled.

## Estimation and reporting notes

Story points are relative sizing estimates. Junior-developer effort hours were created only as an illustrative capacity-planning aid (approximately four hours per point); they are not time logged. Historical completion dates are evidence-based at the level available and must not be presented as precise time tracking. Sprint velocity should be reported only after each sprint is closed with its actual goal outcome, committed scope, completed scope, and scope changes.

## Evidence still required before calling the case study release-ready

- A visible approved prototype/version linked to the relevant Jira story.
- Manual test execution evidence with environment, steps, expected and actual results, pass/fail, tester, date, and screenshot.
- UAT feedback, disposition, and approval or rejection decision.
- A reviewed GitHub commit or pull request using a CTP issue key, plus the commit SHA and Jira Development-panel visibility check.
- Verified staging/production URL, HTTPS, résumé download behavior, and rollback/release record.

This draft intentionally makes no claim that the above remaining checks are complete.

## Public-sharing boundary

This portfolio is an internal professional evidence exercise, not a client delivery. The source repository is public, but Jira and Confluence details may require account access. Do not publish confidential third-party data, credentials, or screenshots containing private information. Keep internal issue and documentation links in authorized project spaces unless access has been reviewed.
