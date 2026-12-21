(function () {
  const dom = window.document;
  const USE_CASES = [
    {
      id: 'uc-01',
      ref: 'UC-01',
      category: 'FinTech & Payments',
      title: 'Payment API & Compliance Delivery Alignment',
      summary: 'Coordinating engineering, product and compliance stakeholders around payment integration and release readiness.',
      date: '2026',
      cardImage: '/assets/media/uc01-ledgerflow-board.png',
      cardImageAlt: 'LedgerFlow Sprint 3 Jira board showing delivery workflow, blocked dependencies and release-ready work.',
      overview: 'Sanitised delivery scenario representing payment API integration and release-readiness coordination across multi-currency payment workflows and compliance checkpoints.',
      challenge: 'Aligning engineering, product, operations and compliance stakeholders around integration dependencies and release gates without creating late-stage bottlenecks.',
      responsibilities: ['Scrum Master facilitation', 'Delivery coordination', 'Business analysis', 'Stakeholder alignment', 'Dependency management', 'Release readiness'],
      approach: ['Backlog refinement', 'Sprint planning', 'Daily Scrum', 'Sprint reviews', 'Retrospectives', 'Stakeholder communication', 'Delivery reporting'],
      decisionsAndDependencies: 'Sequenced API integration milestones around external gateway readiness and compliance sign-off criteria prior to release.',
      outcomesAndLessons: 'Supports structured readiness reviews and clearer stakeholder alignment. Verified client metrics are not published.',
      skills: ['Scrum', 'Jira', 'Confluence', 'Business Analysis', 'Release Management', 'Stakeholder Management', 'Dependency Management', 'Delivery Governance'],
      evidence: [
        {
          category: 'Jira Sprint Board',
          title: 'Jira Sprint 3 Active Board — LF',
          description: 'Sanitised delivery board showing sprint progress, dependencies and readiness lanes.',
          image: '/assets/media/uc01-ledgerflow-board.png',
          alt: 'LedgerFlow Sprint 3 active Jira board with To Do, In Progress, Blocked, Compliance Review, Testing and Ready for Release lanes.',
          confluenceSpace: 'LS',
          confluenceUrl: 'CONFLUENCE_IMAGE_01_URL'
        },
        {
          category: 'Delivery Gates / Readiness',
          title: 'Release Readiness Checklist — Sprints 2 & 3',
          description: 'Sanitised readiness checklist covering integration, governance, gateway dependencies, testing and release approval.',
          image: '/assets/media/uc01-release-readiness.png',
          alt: 'LedgerFlow Release Readiness Checklist for Sprints 2 and 3, with integration, governance, dependency, testing and release approval gates.',
          confluenceSpace: 'LS',
          confluenceUrl: 'CONFLUENCE_IMAGE_02_URL'
        },
        {
          category: 'Risk & Visibility',
          title: 'Cohort Gap & Visibility Tracker — CO / CTP',
          description: 'The tracker shows 21 gaps, 9 open or follow-up items and 16 questions logged.',
          image: '/assets/media/uc01-gap-visibility-tracker.png',
          alt: 'Cohort Gap and Visibility Tracker showing 21 total gaps, 9 open follow-up items and 16 questions logged.',
          confluenceSpace: 'CO',
          confluenceUrl: 'CONFLUENCE_IMAGE_03_URL'
        },
        {
          category: 'Outcomes & Telemetry',
          title: 'Delivery Analytics & Traceability Dashboard',
          description: 'Roll-up: 6 epics, 40 stories and 168 story points. Readiness gate is Amber with one dependency pending.',
          image: '/assets/media/uc01-delivery-analytics.png',
          alt: 'LedgerFlow delivery dashboard showing 6 epics, 40 stories, 168 story points and an Amber readiness gate with one dependency pending.',
          confluenceSpace: 'CO',
          confluenceUrl: 'CONFLUENCE_IMAGE_04_URL'
        }
      ]
    },
    {
      id: 'uc-02',
      ref: 'UC-02',
      category: 'Multi-Squad Agile',
      title: 'Unblocking Cross-Squad Dependencies & Cadence',
      summary: 'Creating visibility, ownership and predictable delivery across distributed engineering teams.',
      date: '2026',
      overview: 'Prototype delivery scenario reflecting multi-squad Agile coaching and cadence alignment across distributed engineering teams.',
      challenge: 'Maintaining shared sprint visibility, clear ownership and timely escalation of cross-team dependencies.',
      responsibilities: ['Scrum Master facilitation', 'Agile coaching', 'Delivery coordination', 'Dependency management', 'Risk and impediment management', 'Continuous improvement'],
      approach: ['Sprint planning', 'Backlog refinement', 'Daily Scrum', 'Sprint reviews', 'Retrospectives', 'Cross-team coordination', 'Jira workflow management'],
      decisionsAndDependencies: 'Standardised shared integration checkpoints and demo-readiness criteria ahead of cross-squad reviews.',
      outcomesAndLessons: 'Encourages repeatable ceremony habits and transparent blocker tracking.',
      skills: ['Scrum', 'Agile Coaching', 'Jira', 'Confluence', 'Dependency Management', 'Delivery Governance'],
      evidence: [
        {
          category: 'Squad WIP Board',
          title: 'UC02 — Image 01',
          description: 'Distributed squad delivery board with shared work-in-progress and blocker visibility.',
          image: '/assets/media/uc02_01_squad_wip_board.png',
          alt: 'LedgerFlow executive dashboard showing distributed engineering squads, delivery metrics, work in progress and active blockers.',
          confluenceSpace: 'LF-01'
        },
        {
          category: 'Cumulative Flow & Cycle Time',
          title: 'UC02 — Image 02',
          description: 'Cumulative flow and cycle-time performance across distributed squads and Sprints 1–4.',
          image: '/assets/media/uc02_02_cfd_cycle_time.png',
          alt: 'LedgerFlow delivery analytics dashboard showing a 4.2-day average cycle time, 168 story points, 40 stories and cumulative flow across four sprints.',
          confluenceSpace: 'LF-01'
        },
        {
          category: 'Governance Playbook',
          title: 'UC02 — Image 03',
          description: 'Governance flow covering Definition of Ready, asynchronous handoffs, QA pairing and release gates.',
          image: '/assets/media/uc02_03_governance_playbook.png',
          alt: 'Agile governance playbook diagram with Definition of Ready gates, asynchronous standup handoffs, shift-left QA pairing and release gates.',
          confluenceSpace: 'LF-01'
        },
        {
          category: 'Retrospective Flow Scorecard',
          title: 'UC02 — Image 04',
          description: 'Executive retrospective scorecard tracking carryover, lead time, cycle time, team morale and release readiness.',
          image: '/assets/media/uc02_04_retro_flow_scorecard.png',
          alt: 'LedgerFlow executive retrospective scorecard showing sprint carryover, lead and cycle time, team morale and an Amber release gate.',
          confluenceSpace: 'LF-01'
        }
      ]
    },
    {
      id: 'uc-03',
      ref: 'UC-03',
      category: 'AI-Assisted Delivery Management',
      title: 'AI-Powered Sprint Summary & Release Note Generator',
      summary: 'LedgerFlow sandbox workflow exploring AI-assisted sprint reporting and release documentation through structured, reviewable delivery summaries.',
      date: '2026',
      overview: [
        'Environment: LedgerFlow — Sandbox.',
        'This use case explores how AI can support sprint reporting and release documentation by consolidating information from Jira, GitHub and sprint ceremony records into structured, reviewable delivery summaries.',
        'The objective was to reduce the manual effort involved in preparing sprint summaries and release notes while improving consistency, traceability and visibility of delivery risks.',
        'Rather than allowing AI to produce and publish release documentation without oversight, the workflow incorporates data sanitisation, structured context assembly, human review and explicit release-governance checks.'
      ],
      challenge: [
        'Sprint information is distributed across multiple delivery systems and artefacts. Jira captures sprint progress, stories, blockers and status changes. GitHub provides pull requests, commits and implementation context. Ceremony records capture decisions, risks and follow-up actions.',
        'Bringing these sources together into a reliable release narrative requires considerable manual effort.',
        'Generated summaries must not introduce unsupported claims, expose sensitive information or imply that unresolved release blockers have been cleared. The solution therefore addresses both reporting efficiency and the reliability of the resulting documentation.'
      ],
      responsibilities: ['Delivery Lead', 'Scrum Master', 'Delivery Governance'],
      approach: [
        'Source Data Ingestion: Consolidate Jira sprint telemetry, GitHub pull requests and commits, and sprint ceremony records.',
        'Data Redaction and Validation: Filter potential API keys, secrets and personal identifiers; replace usernames with role-based identifiers; check for proprietary or client-specific records; and verify the synthetic sandbox data structure.',
        'AI Summary Generation and Context Assembly: Structure goals, outcomes, risks and carryover items into drafts for executive summaries, impact-grouped release notes, blocker rationale and operational dependencies, retaining Jira references for review.',
        'Human-in-the-Loop Verification and Output: Keep generated documentation as a draft until reviewed; support editing, approval and audit logging; then direct approved documentation to Confluence evidence pages and sprint close-out documentation.'
      ],
      decisionsAndDependencies: 'AI-generated documentation remains a draft until reviewed, and release readiness is assessed separately from documentation quality. The evidence shows an outstanding LF-74 / S3 IAM dependency subject to final verification; it does not establish that the blocker was cleared.',
      outcomesAndLessons: 'The accompanying scorecard reports 40 of 40 stories and 34 of 34 pull requests cross-referenced, an 18.4% human revision rate with 81.6% of generated content retained, and two of two sign-offs recorded. It also reports a clean-room check with no PII, credentials or proprietary tokens in the evaluated data. These are sandbox evidence claims, not proof of a completed production release; the LF-74 / S3 IAM dependency remains subject to final verification.',
      skills: ['Jira', 'GitHub', 'Confluence', 'AI-Assisted Reporting', 'Data Sanitisation', 'Traceability', 'Release Readiness', 'Human-in-the-Loop AI', 'Release Governance'],
      evidence: [
        {
          category: 'Sprint Telemetry & Commit Ingestion',
          title: 'UC03 — Image 01',
          description: 'Pipeline combining Jira sprint telemetry, GitHub pull-request and commit metadata, and ceremony records, with a redaction and validation gate before AI context assembly.',
          image: '/assets/media/uc03_01_ingestion_pipeline.png',
          alt: 'Workflow diagram showing Jira sprint telemetry, GitHub pull requests and ceremony notes passing through PII and credential redaction, validation, AI context assembly, and human review.',
          confluencePage: 'LF-01',
          confluenceSpace: 'LS'
        },
        {
          category: 'AI Sprint Summary & Risk Digest',
          title: 'UC03 — Image 02',
          description: 'Sprint 3 AI-assisted executive summary and release-note view showing review pending in Amber, delivery progress, carryover and release risks.',
          image: '/assets/media/uc03_02_sprint_summary_ui.png',
          alt: 'Sprint 3 AI-assisted executive summary showing review pending in Amber, 40 stories and 168 story points committed, 34 stories and 142 story points delivered, six stories carried over, and release risks.',
          confluencePage: 'LF-01',
          confluenceSpace: 'LS'
        },
        {
          category: 'Release Note Draft & Traceability',
          title: 'UC03 — Image 03',
          description: 'Editable release-note draft linking pull requests and Jira issues, with generated release sections, a pending blocker and human review.',
          image: '/assets/media/uc03_03_release_notes_diff.png',
          alt: 'Editable release-note draft showing pull requests and Jira issue traceability, generated release-note sections, a pending LF-74 dependency, and human review.',
          confluencePage: 'LF-01',
          confluenceSpace: 'LS'
        },
        {
          category: 'Human Review & Audit Scorecard',
          title: 'UC03 — Image 04',
          description: 'Governance scorecard showing traceability, human revision, sign-off and data-hygiene indicators alongside an outstanding release-readiness dependency.',
          image: '/assets/media/uc03_04_approval_scorecard.png',
          alt: 'Human-in-the-loop governance scorecard showing story and pull-request traceability, human revision rate, recorded sign-offs, clean-room checks, and an outstanding LF-74 release-readiness item.',
          confluencePage: 'LF-01',
          confluenceSpace: 'LS'
        }
      ]
    }
  ];

  dom.addEventListener('DOMContentLoaded', () => {
    const collapsed = dom.getElementById('collapsedCasesView');
    const expanded = dom.getElementById('expandedCaseView');
    let lastTrigger = null;

    function renderCards() {
      collapsed.innerHTML = USE_CASES.map((item) => {
        const cardImage = item.cardImage
          ? `<div class="ct-evidence-thumb has-image mb-4"><img src="${item.cardImage}" alt="${item.cardImageAlt}" loading="lazy" decoding="async" /></div>`
          : '';
        return `
        <button type="button" class="ct-case-card-btn" data-case-id="${item.id}" aria-label="Open ${item.ref} ${item.title}">
          ${cardImage}
          <div class="flex items-start sm:items-center justify-between gap-4">
            <div class="space-y-1.5 min-w-0">
              <div class="flex flex-wrap items-center gap-2.5 text-[12px]"><span class="font-bold text-[#CB3576]">${item.ref}</span><span class="text-[#D2C9B0]">•</span><span class="font-semibold text-[#6B707B]">${item.category}</span><span class="text-[#D2C9B0]">•</span><span class="text-[#6B707B] font-medium">${item.date}</span></div>
              <h2 class="text-[20px] sm:text-[23px] font-bold text-[#36383E] m-0 leading-snug">${item.title}</h2>
              <p class="text-[14.5px] text-[#6B707B] m-0 max-w-3xl">${item.summary}</p>
            </div><span class="ct-expand-arrow" aria-hidden="true">→</span>
          </div>
        </button>`;
      }).join('');
      collapsed.querySelectorAll('[data-case-id]').forEach((button) => button.addEventListener('click', () => openCase(button.dataset.caseId, button)));
    }

    function openCase(id, trigger) {
      const item = USE_CASES.find((entry) => entry.id === id);
      if (!item) return;
      lastTrigger = trigger;
      const evidence = item.evidence.length
        ? item.evidence.map((ev) => {
          const confluenceReference = ev.confluenceUrl
              ? `<a class="text-[12px] font-semibold text-[#CB3576] underline underline-offset-2" href="${ev.confluenceUrl}" target="_blank" rel="noopener noreferrer">Confluence child page (${[ev.confluencePage, ev.confluenceSpace].filter(Boolean).join(' · ')})</a>`
              : `<span class="text-[12px] font-semibold text-[#CB3576]">Confluence reference (${[ev.confluencePage, ev.confluenceSpace].filter(Boolean).join(' · ')})</span>`;
          return `<article class="ct-evidence-card"><button type="button" class="ct-evidence-thumb has-image evidence-image" data-image="${ev.image}" data-title="${ev.title}" data-alt="${ev.alt}" aria-label="Open ${ev.title}"><img src="${ev.image}" alt="${ev.alt}" loading="lazy" decoding="async" /></button><div class="p-5 space-y-2.5">${confluenceReference}<span class="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#6B707B]">${ev.category}</span><h4 class="text-[16px] font-bold text-[#36383E] m-0">${ev.title}</h4><p class="text-[13.5px] text-[#4F535E] m-0">${ev.description}</p></div></article>`;
        }).join('')
        : `<article class="ct-evidence-card"><div class="ct-evidence-thumb"><span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[#CB3576]">Evidence Slot Ready</span></div><div class="p-5"><h4 class="text-[16px] font-bold text-[#36383E] m-0">Sanitised evidence pending approval</h4></div></article>`;
      expanded.innerHTML = `<div class="ct-detail-surface"><div class="flex flex-wrap items-center justify-between gap-4 pb-5 mb-7 border-b border-[#E2E4E9]"><button type="button" id="backToUseCasesBtn" class="inline-flex items-center gap-2 text-[14px] font-semibold text-[#CB3576] bg-transparent border-0 cursor-pointer p-0">← Back to Use Cases</button><span class="text-[12.5px] text-[#6B707B]">${item.ref} • ${item.category} • ${item.date}</span></div><div class="mb-8"><span class="ct-eyebrow">${item.ref} — ${item.category}</span><h2 class="text-[26px] sm:text-[34px] font-extrabold text-[#36383E] m-0 mb-2">${item.title}</h2><p class="text-[15.5px] text-[#4F535E] max-w-3xl m-0">${item.summary}</p></div><div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"><div class="lg:col-span-7 space-y-5">${detail('A. Project Overview', item.overview)}${detail('B. The Challenge', item.challenge)}${listDetail('C. My Role & Responsibilities', item.responsibilities)}${listDetail('D. Approach & Delivery', item.approach)}${detail('E. Key Decisions & Dependencies', item.decisionsAndDependencies)}${detail('F. Outcomes & Lessons Learned', item.outcomesAndLessons)}${skillsDetail(item.skills)}</div><aside class="lg:col-span-5 space-y-5" aria-label="Project Evidence"><div class="bg-white rounded-[16px] border border-[#D2C9B0] p-5"><span class="ct-eyebrow !mb-1">PROJECT EVIDENCE</span><h3 class="text-[18px] font-bold text-[#36383E] m-0">Sanitised Artefacts</h3><p class="text-[12.5px] text-[#6B707B] m-0 mt-2">Jira boards (LF, CTP, CMD) are private; these sanitised images are portfolio evidence.</p></div>${evidence}</aside></div></div>`;
      collapsed.classList.add('hidden');
      expanded.classList.remove('hidden');
      dom.getElementById('useCasesTop').scrollIntoView({ behavior: 'smooth', block: 'start' });
      dom.getElementById('backToUseCasesBtn').focus();
      dom.getElementById('backToUseCasesBtn').addEventListener('click', closeCase);
      expanded.querySelectorAll('.evidence-image').forEach((button) => button.addEventListener('click', () => openEvidence(button.dataset.image, button.dataset.title, button.dataset.alt)));
    }

    function closeCase() {
      expanded.classList.add('hidden');
      expanded.innerHTML = '';
      collapsed.classList.remove('hidden');
      dom.getElementById('useCasesTop').scrollIntoView({ behavior: 'smooth', block: 'start' });
      lastTrigger?.focus();
    }

    function detail(title, text) {
      const paragraphs = Array.isArray(text) ? text : [text];
      return `<div class="ct-detail-block"><h3 class="text-[12px] font-bold uppercase tracking-[0.12em] text-[#CB3576] mb-2">${title}</h3><div class="space-y-3">${paragraphs.map((paragraph) => `<p class="text-[14.5px] text-[#4F535E] m-0">${paragraph}</p>`).join('')}</div></div>`;
    }
    function listDetail(title, items) { return `<div class="ct-detail-block"><h3 class="text-[12px] font-bold uppercase tracking-[0.12em] text-[#CB3576] mb-2">${title}</h3><ul class="list-disc pl-5 space-y-1 text-[14.5px] text-[#4F535E] m-0">${items.map((item) => `<li>${item}</li>`).join('')}</ul></div>`; }
    function skillsDetail(skills) { return `<div class="ct-detail-block"><h3 class="text-[12px] font-bold uppercase tracking-[0.12em] text-[#CB3576] mb-3">G. Skills & Technologies</h3><div class="flex flex-wrap gap-2">${skills.map((skill) => `<span class="ct-pill">${skill}</span>`).join('')}</div></div>`; }

    const modal = dom.getElementById('walkthroughModal');
    const modalTitle = dom.getElementById('modalTitle');
    const modalDescription = dom.getElementById('modalDescription');
    const modalSlotText = dom.getElementById('modalSlotText');
    const modalPlaceholderLabel = dom.getElementById('modalPlaceholderLabel');
    let modalTrigger = null;

    function openEvidence(image, title, alt) {
      modalTrigger = dom.activeElement;
      modalPlaceholderLabel.classList.add('hidden');
      dom.getElementById('modalEyebrow').textContent = 'PROJECT EVIDENCE';
      modalTitle.textContent = title;
      modalDescription.textContent = 'Sanitised portfolio evidence.';
      modalSlotText.innerHTML = `<img class="ct-modal-preview-img" src="${image}" alt="${alt || title}" decoding="async" />`;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      dom.getElementById('closeModalBtn').focus();
    }

    function closeModal() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      modalTrigger?.focus();
    }

    dom.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
    dom.getElementById('doneModalBtn')?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
    dom.querySelectorAll('[data-walkthrough]').forEach((card) => card.addEventListener('click', () => {
      modalTrigger = card;
      modalPlaceholderLabel.classList.remove('hidden');
      dom.getElementById('modalEyebrow').textContent = card.querySelector('.ct-eyebrow')?.textContent || 'WALKTHROUGH';
      modalTitle.textContent = card.querySelector('h3')?.textContent || 'Walkthrough';
      modalDescription.textContent = card.querySelector('p')?.textContent || '';
      modalSlotText.textContent = 'Replace with approved Loom embed URL after sign-off.';
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      dom.getElementById('closeModalBtn').focus();
    }));
    dom.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !modal.classList.contains('hidden')) closeModal(); });
    renderCards();
  });
})();
