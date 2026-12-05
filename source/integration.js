(function () {
  const PLACEHOLDERS = {
    'General Enquiry':
      "Share what's on your mind—whether it's a quick question, collaboration idea, or feedback.",
    'Request 15min Intro timeslot':
      "Drop your timezone, a couple of windows that suit you, and what you'd like to cover in 15 minutes.",
    'Role Engagement':
      "Tell me a bit about the team, product domain, and timeline—and feel free to share a link to the role spec."
  };

  const DEFAULT_PLACEHOLDER =
    "Share a brief note on what brings you here—whether you're exploring a delivery leadership role, booking a quick intro chat, or starting a general conversation.";

  function syncPlaceholder() {
    const select = document.getElementById('contact-reason');
    const textarea = document.getElementById('message-details');
    if (!select || !textarea) return;

    textarea.placeholder = PLACEHOLDERS[select.value] || DEFAULT_PLACEHOLDER;
  }

  function getStatusContainer(form) {
    let statusEl = form.querySelector('.form-status-message');
    if (!statusEl) {
      statusEl = document.createElement('div');
      statusEl.className = 'form-status-message';
      statusEl.setAttribute('role', 'status');
      statusEl.setAttribute('aria-live', 'polite');
      statusEl.style.marginTop = '12px';
      statusEl.style.fontSize = '0.95rem';
      form.appendChild(statusEl);
    }
    return statusEl;
  }

  function setStatus(form, message, isError) {
    const statusEl = getStatusContainer(form);
    statusEl.textContent = message;
    statusEl.style.color = isError ? '#c21e26' : '#1f5132';
  }

  window.handleEnquirySubmit = async function handleEnquirySubmit(event) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

    const firstName = (form.querySelector('#first-name')?.value || '').trim();
    const lastName = (form.querySelector('#last-name')?.value || '').trim();
    const fullName = [firstName, lastName].filter(Boolean).join(' ');

    const formData = new FormData(form);
    if (fullName) {
      formData.set('name', fullName);
    }
    formData.set('_subject', `Portfolio Enquiry: ${formData.get('reason') || 'General'} — ${fullName || 'Visitor'}`);
    formData.set('_template', 'table');
    formData.set('_captcha', 'false');

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    setStatus(form, 'Sending your message...', false);

    try {
      const response = await fetch(form.action, {
        method: form.method || 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      });

      const rawText = await response.text();
      let data = null;
      try {
        data = JSON.parse(rawText);
      } catch (_) {
        data = null;
      }

      const isSuccess =
        response.ok &&
        (data?.success === true ||
          String(data?.success).toLowerCase() === 'true' ||
          /sent|submitted|success/i.test(rawText));

      if (!isSuccess) {
        throw new Error(data?.message || 'Unable to confirm delivery.');
      }

      setStatus(
        form,
        'Thank you—your enquiry has been sent. Check your inbox shortly for a confirmation and next steps.',
        false
      );
      form.reset();
      syncPlaceholder();
    } catch (err) {
      setStatus(
        form,
        `Delivery could not be confirmed (${err.message || 'network issue'}). You can also email colleen@digiberry.io directly.`,
        true
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('contact-reason');
    if (select) {
      select.addEventListener('change', syncPlaceholder);
    }
    syncPlaceholder();
  });
})();
