(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('portfolio-contact');
    const select = document.getElementById('contact-reason');
    const textarea = document.getElementById('message-details');
    const status = document.getElementById('form-status');

    const placeholders = {
      'Senior Scrum Master Role': 'Tell me about the team, delivery context, location and role timeline.',
      'Technical Project Manager Role': 'Describe the programme, stakeholders, technical context and intended start date.',
      'Delivery Recovery / Consulting': 'Outline what feels stuck, the delivery risks and the outcome you need.',
      'General Enquiry': 'Share a few details about your question or delivery challenge.'
    };

    function syncPlaceholder() {
      if (textarea && select) textarea.placeholder = placeholders[select.value] || placeholders['General Enquiry'];
    }

    select?.addEventListener('change', syncPlaceholder);
    syncPlaceholder();

    const topic = new URLSearchParams(window.location.search).get('topic');
    if (topic && textarea) textarea.value = topic;

    form?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      const original = button?.innerHTML;
      if (button) {
        button.disabled = true;
        button.innerHTML = '<span>Sending...</span>';
      }
      if (status) {
        status.textContent = 'Sending your message...';
        status.className = 'form-status-message';
      }

      const data = new FormData(form);
      data.set('name', [form.querySelector('[name="name"]')?.value, form.querySelector('[name="surname"]')?.value].filter(Boolean).join(' ').trim());
      data.set('_subject', `Portfolio Enquiry: ${data.get('reason') || 'General'}`);
      data.set('_template', 'table');
      data.set('_captcha', 'false');

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Unable to confirm delivery');
        if (status) {
          status.textContent = 'Thank you—your enquiry has been sent.';
          status.className = 'form-status-message success';
        }
        form.reset();
        syncPlaceholder();
      } catch (error) {
        if (status) {
          status.textContent = `Delivery could not be confirmed. Email colleen@digiberry.io directly.`;
          status.className = 'form-status-message error';
        }
      } finally {
        if (button) {
          button.disabled = false;
          button.innerHTML = original;
        }
      }
    });
  });
})();
