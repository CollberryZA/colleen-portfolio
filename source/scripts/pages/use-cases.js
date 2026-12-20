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
      overview: 'Sanitised delivery scenario representing payment API integration and release-readiness coordination across multi-currency payment workflows and compliance checkpoints.',
      challenge: 'Aligning engineering, product, operations and compliance stakeholders around integration dependencies and release gates without creating late-stage bottlenecks.',
      responsibilities: ['Scrum Master facilitation', 'Delivery coordination', 'Business analysis', 'Stakeholder alignment', 'Dependency management', 'Release readiness'],
      approach: ['Backlog refinement', 'Sprint planning', 'Daily Scrum', 'Sprint reviews', 'Retrospectives', 'Stakeholder communication', 'Delivery reporting'],
      decisionsAndDependencies: 'Sequenced API integration milestones around external gateway readiness and compliance sign-off criteria prior to release.',
      outcomesAndLessons: 'Supports structured readiness reviews and clearer stakeholder alignment. Verified client metrics are not published.',
      skills: ['Scrum', 'Jira', 'Confluence', 'Business Analysis', 'Release Management', 'Stakeholder Management', 'Dependency Management', 'Delivery Governance'],
      evidence: [
        { category: 'Jira Sprint Board', title: 'Sprint 3 Payment API Board', description: 'Sanitised Jira sprint view showing workflow stages and delivery readiness.', image: '/assets/pages/use-cases/uc01-jira-sprint-3-board.jpg' },
        { category: 'Confluence Checklist', title: 'Release Readiness & Compliance Checklist', description: 'Sanitised release-readiness and compliance checklist.', image: '/assets/pages/use-cases/uc01-release-readiness-checklist.jpg' },
        { category: 'RAID Gap Tracker', title: 'Payment API RAID & Gap Tracker', description: 'Sanitised RAID log and cross-team gap tracker.', image: '/assets/pages/use-cases/uc01-raid-gap-tracker.jpg' },
        { category: 'Cohort Delivery Dashboard', title: 'Cohort Delivery Dashboard', description: 'Sanitised delivery visibility dashboard for the cohort programme.', image: '/assets/pages/use-cases/uc01-cohort-delivery-dashboard.jpg' }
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
      evidence: []
    },
    {
      id: 'uc-03',
      ref: 'UC-03',
      category: 'Platform & Data Continuity',
      title: 'Controlled Cutover & Data Protection Readiness',
      summary: 'Coordinating operational readiness, data protection and controlled delivery transitions.',
      date: '2026',
      overview: 'Prototype delivery scenario covering staged cutover planning, operational readiness and data-continuity checks.',
      challenge: 'Balancing live operational continuity with staged migration, verification and rollback planning.',
      responsibilities: ['Delivery coordination', 'Stakeholder alignment', 'Backlog management', 'Risk and impediment management', 'Release readiness'],
      approach: ['Backlog refinement', 'Cross-team coordination', 'Jira workflow management', 'Stakeholder communication', 'Delivery reporting'],
      decisionsAndDependencies: 'Gated cutover windows behind verified backups, UAT sign-off and documented rollback triggers.',
      outcomesAndLessons: 'Highlights disciplined pre-cutover checks and clear stakeholder communication.',
      skills: ['Jira', 'Confluence', 'Release Management', 'Stakeholder Management', 'Dependency Management', 'Delivery Governance'],
      evidence: []
    }
  ];

  dom.addEventListener('DOMContentLoaded', () => {
    const collapsed = dom.getElementById('collapsedCasesView');
    const expanded = dom.getElementById('expandedCaseView');
    let lastTrigger = null;

    function renderCards() {
      collapsed.innerHTML = USE_CASES.map((item) => `
        <button type="button" class="ct-case-card-btn" data-case-id="${item.id}" aria-label="Open ${item.ref} ${item.title}">
          <div class="flex items-start sm:items-center justify-between gap-4">
            <div class="space-y-1.5 min-w-0">
              <div class="flex flex-wrap items-center gap-2.5 text-[12px]"><span class="font-bold text-[#CB3576]">${item.ref}</span><span class="text-[#D2C9B0]">•</span><span class="font-semibold text-[#6B707B]">${item.category}</span><span class="text-[#D2C9B0]">•</span><span class="text-[#6B707B] font-medium">${item.date}</span></div>
              <h2 class="text-[20px] sm:text-[23px] font-bold text-[#36383E] m-0 leading-snug">${item.title}</h2>
              <p class="text-[14.5px] text-[#6B707B] m-0 max-w-3xl">${item.summary}</p>
            </div><span class="ct-expand-arrow" aria-hidden="true">→</span>
          </div>
        </button>`).join('');
      collapsed.querySelectorAll('[data-case-id]').forEach((button) => button.addEventListener('click', () => openCase(button.dataset.caseId, button)));
    }

    function openCase(id, trigger) {
      const item = USE_CASES.find((entry) => entry.id === id);
      if (!item) return;
      lastTrigger = trigger;
      const evidence = item.evidence.length
        ? item.evidence.map((ev) => `<article class="ct-evidence-card"><button type="button" class="ct-evidence-thumb has-image evidence-image" data-image="${ev.image}" data-title="${ev.title}" aria-label="Open ${ev.title}"><img src="${ev.image}" alt="${ev.title}" /></button><div class="p-5 space-y-2.5"><span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[#6B707B]">${ev.category}</span><h4 class="text-[16px] font-bold text-[#36383E] m-0">${ev.title}</h4><p class="text-[13.5px] text-[#4F535E] m-0">${ev.description}</p></div></article>`).join('')
        : `<article class="ct-evidence-card"><div class="ct-evidence-thumb"><span class="text-[11px] font-bold uppercase tracking-[0.12em] text-[#CB3576]">Evidence Slot Ready</span></div><div class="p-5"><h4 class="text-[16px] font-bold text-[#36383E] m-0">Sanitised evidence pending approval</h4></div></article>`;
      expanded.innerHTML = `<div class="ct-detail-surface"><div class="flex flex-wrap items-center justify-between gap-4 pb-5 mb-7 border-b border-[#E2E4E9]"><button type="button" id="backToUseCasesBtn" class="inline-flex items-center gap-2 text-[14px] font-semibold text-[#CB3576] bg-transparent border-0 cursor-pointer p-0">← Back to Use Cases</button><span class="text-[12.5px] text-[#6B707B]">${item.ref} • ${item.category} • ${item.date}</span></div><div class="mb-8"><span class="ct-eyebrow">${item.ref} — ${item.category}</span><h2 class="text-[26px] sm:text-[34px] font-extrabold text-[#36383E] m-0 mb-2">${item.title}</h2><p class="text-[15.5px] text-[#4F535E] max-w-3xl m-0">${item.summary}</p></div><div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"><div class="lg:col-span-7 space-y-5">${detail('A. Project Overview', item.overview)}${detail('B. The Challenge', item.challenge)}${listDetail('C. My Role & Responsibilities', item.responsibilities)}${listDetail('D. Approach & Delivery', item.approach)}${detail('E. Key Decisions & Dependencies', item.decisionsAndDependencies)}${detail('F. Outcomes & Lessons Learned', item.outcomesAndLessons)}${skillsDetail(item.skills)}</div><aside class="lg:col-span-5 space-y-5" aria-label="Project Evidence"><div class="bg-white rounded-[16px] border border-[#D2C9B0] p-5"><span class="ct-eyebrow !mb-1">PROJECT EVIDENCE</span><h3 class="text-[18px] font-bold text-[#36383E] m-0">Sanitised Artefacts</h3></div>${evidence}</aside></div></div>`;
      collapsed.classList.add('hidden');
      expanded.classList.remove('hidden');
      dom.getElementById('useCasesTop').scrollIntoView({ behavior: 'smooth', block: 'start' });
      dom.getElementById('backToUseCasesBtn').focus();
      dom.getElementById('backToUseCasesBtn').addEventListener('click', closeCase);
      expanded.querySelectorAll('.evidence-image').forEach((button) => button.addEventListener('click', () => openEvidence(button.dataset.image, button.dataset.title)));
    }

    function closeCase() {
      expanded.classList.add('hidden');
      expanded.innerHTML = '';
      collapsed.classList.remove('hidden');
      dom.getElementById('useCasesTop').scrollIntoView({ behavior: 'smooth', block: 'start' });
      lastTrigger?.focus();
    }

    function detail(title, text) { return `<div class="ct-detail-block"><h3 class="text-[12px] font-bold uppercase tracking-[0.12em] text-[#CB3576] mb-2">${title}</h3><p class="text-[14.5px] text-[#4F535E] m-0">${text}</p></div>`; }
    function listDetail(title, items) { return `<div class="ct-detail-block"><h3 class="text-[12px] font-bold uppercase tracking-[0.12em] text-[#CB3576] mb-2">${title}</h3><ul class="list-disc pl-5 space-y-1 text-[14.5px] text-[#4F535E] m-0">${items.map((item) => `<li>${item}</li>`).join('')}</ul></div>`; }
    function skillsDetail(skills) { return `<div class="ct-detail-block"><h3 class="text-[12px] font-bold uppercase tracking-[0.12em] text-[#CB3576] mb-3">G. Skills & Technologies</h3><div class="flex flex-wrap gap-2">${skills.map((skill) => `<span class="ct-pill">${skill}</span>`).join('')}</div></div>`; }

    const modal = dom.getElementById('walkthroughModal');
    const modalTitle = dom.getElementById('modalTitle');
    const modalDescription = dom.getElementById('modalDescription');
    const modalSlotText = dom.getElementById('modalSlotText');
    let modalTrigger = null;

    function openEvidence(image, title) {
      modalTrigger = dom.activeElement;
      dom.getElementById('modalEyebrow').textContent = 'PROJECT EVIDENCE';
      modalTitle.textContent = title;
      modalDescription.textContent = 'Sanitised portfolio evidence.';
      modalSlotText.innerHTML = `<img class="ct-modal-preview-img" src="${image}" alt="${title}" />`;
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
