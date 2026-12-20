(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const processStepData = {
      '1': { badge: 'STEP 1 OF 6', title: 'STEP 1: LISTEN & UNDERSTAND', intro: 'Start with the outcome, not assumptions.', approach: 'I start by understanding what success looks like, who needs to be involved and what is getting in the way. I ask questions before jumping into solutions.', actions: ['Stakeholder conversations', 'Clarifying business objectives and outcomes', 'Understanding requirements and expectations', 'Identifying constraints and existing challenges', 'Surfacing risks and potential blockers'], spriteTransform: 'translate(0%, 0%)', position: { top: '62%', left: '2.8%', right: 'auto' } },
      '2': { badge: 'STEP 2 OF 6', title: 'STEP 2: MAKE WORK VISIBLE', intro: 'Give everyone the same picture.', approach: 'I make priorities, progress and attention points visible so teams and stakeholders share the same understanding and can make better decisions.', actions: ['Scrum or Kanban boards', 'Backlog organisation and prioritisation', 'Workflow mapping', 'Tracking progress and work in progress', 'Making risks, dependencies and blockers visible'], spriteTransform: 'translate(-51.1%, 0%)', position: { top: '62%', left: '18%', right: 'auto' } },
      '3': { badge: 'STEP 3 OF 6', title: 'STEP 3: ALIGN THE TEAM', intro: 'Agree what matters and who owns it.', approach: 'I bring the right people together to establish shared priorities, clarify responsibilities and make decisions.', actions: ['Sprint planning and backlog refinement', 'Stakeholder alignment', 'Clarifying ownership and responsibilities', 'Facilitating decision-making', 'Resolving conflicting priorities'], spriteTransform: 'translate(0%, -33.7%)', position: { top: '62%', left: '32%', right: 'auto' } },
      '4': { badge: 'STEP 4 OF 6', title: 'STEP 4: BREAK IT DOWN', intro: 'Turn big goals into achievable next steps.', approach: 'I translate larger objectives into manageable pieces of work with clear completion criteria and dependency visibility.', actions: ['Breaking down epics and requirements', 'User stories and acceptance criteria', 'Backlog refinement', 'Sprint and Kanban planning', 'Identifying sequencing and dependencies'], spriteTransform: 'translate(-51.1%, -33.7%)', position: { top: '62%', left: 'auto', right: '14%' } },
      '5': { badge: 'STEP 5 OF 6', title: 'STEP 5: INSPECT & ADAPT', intro: 'Learn early. Adjust deliberately.', approach: 'I encourage regular inspection of progress and outcomes, then help teams adapt plans and improve how they work.', actions: ['Sprint reviews', 'Retrospectives', 'Progress and delivery reviews', 'Stakeholder and user feedback', 'Improvement opportunities', 'Priority and workflow adjustments'], spriteTransform: 'translate(0%, -67.35%)', position: { top: '62%', left: 'auto', right: '2.8%' } },
      '6': { badge: 'STEP 6 OF 6 • ONGOING', title: 'STEP 6: CONTINUOUS FACILITATION', intro: 'Support the team. Remove friction. Keep ownership where it belongs.', approach: 'I continue facilitating conversations, resolving blockers and keeping people aligned without taking ownership away from the people doing the work.', actions: ['Daily Scrum facilitation', 'Removing impediments', 'Monitoring risks and dependencies', 'Facilitating difficult conversations', 'Cross-functional coordination', 'Coaching and team ownership'], spriteTransform: 'translate(-51.1%, -67.35%)', position: { top: '14%', left: '50%', right: 'auto' } }
    };

    const wrapper = document.getElementById('processFlowWrapper');
    const hotspots = [...document.querySelectorAll('.ct-flow-hotspot')];
    const selectors = [...document.querySelectorAll('.ct-stage-selector')];
    const spriteLayer = document.getElementById('flowSpriteLayer');
    const spriteImg = document.getElementById('flowSpriteImg');
    const popover = document.getElementById('flowPopover');
    let activeStep = null;

    function closeStep() {
      activeStep = null;
      popover?.classList.add('hidden');
      spriteLayer?.classList.remove('is-visible');
      hotspots.concat(selectors).forEach((button) => {
        button.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-expanded', 'false');
        button.classList.remove('is-selected');
      });
    }

    function selectStep(step) {
      const data = processStepData[step];
      if (!data) return;
      if (activeStep === step) return closeStep();
      activeStep = step;
      hotspots.concat(selectors).forEach((button) => {
        const isMatch = button.dataset.step === step;
        button.setAttribute('aria-pressed', String(isMatch));
        button.setAttribute('aria-expanded', String(isMatch));
        button.classList.toggle('is-selected', isMatch);
      });
      if (spriteImg) spriteImg.style.transform = data.spriteTransform;
      spriteLayer?.classList.add('is-visible');
      document.getElementById('popoverStepBadge').textContent = data.badge;
      document.getElementById('popoverStepTitle').textContent = data.title;
      document.getElementById('popoverIntro').textContent = data.intro;
      document.getElementById('popoverApproach').textContent = data.approach;
      const actions = document.getElementById('popoverActions');
      actions.innerHTML = '';
      data.actions.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        actions.appendChild(li);
      });
      popover.style.top = data.position.top;
      popover.style.left = data.position.left;
      popover.style.right = data.position.right;
      popover.style.transform = step === '6' ? 'translateX(-50%)' : 'none';
      popover.classList.remove('hidden');
    }

    hotspots.concat(selectors).forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        selectStep(button.dataset.step);
      });
    });
    document.getElementById('closePopoverBtn')?.addEventListener('click', (event) => {
      event.stopPropagation();
      closeStep();
    });
    document.addEventListener('click', (event) => {
      if (activeStep && wrapper && !wrapper.contains(event.target)) closeStep();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && activeStep) {
        const previous = document.querySelector(`.ct-flow-hotspot[data-step="${activeStep}"]`);
        closeStep();
        previous?.focus();
      }
    });
  });
})();
