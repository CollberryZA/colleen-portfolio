const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav?.classList.toggle('open', !open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  toggle?.setAttribute('aria-expanded', 'false');
  nav?.classList.remove('open');
}));

const backToTop = document.querySelector('.back-to-top');
const updateBackToTop = () => { const hero=document.querySelector('.hero-section, .hero') || document.querySelector('.page-hero'); const header=document.querySelector('.cp-site-header'); const show=(header?.getBoundingClientRect().bottom ?? 0)<0 && (hero ? hero.getBoundingClientRect().bottom<0 : window.scrollY>innerHeight); backToTop?.classList.toggle('visible',show); if(backToTop){backToTop.tabIndex=show?0:-1;backToTop.setAttribute('aria-hidden',String(!show));} };
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));

const dialog = document.querySelector('#image-dialog');
const dialogImage = dialog?.querySelector('img');
const dialogTitle = dialog?.querySelector('p');
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  if (!dialog || !dialogImage || !dialogTitle) return;
  dialogImage.src = button.dataset.image;
  dialogImage.alt = button.dataset.title || 'Certificate';
  dialogTitle.textContent = button.dataset.title || '';
  dialog.showModal();
}));
dialog?.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

const contactForm = document.querySelector('#portfolio-contact');
const topic = new URLSearchParams(window.location.search).get('topic');
if (contactForm && topic) {
  const message = contactForm.querySelector('[name="message"]');
  if (message) message.value = `I would like to discuss the ${topic} work sample.`;
}
contactForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const status = contactForm.querySelector('#form-status');
  const button = contactForm.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(contactForm).entries());
  button.disabled = true;
  button.textContent = 'Sending…';
  status.textContent = 'Sending your enquiry…';
  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !(result.success === true || result.success === 'true')) throw new Error(result.message || 'Unable to send');
    contactForm.reset();
    status.textContent = 'Thank you. Your message has been sent to Colleen.';
  } catch (error) {
    status.textContent = 'The form could not send right now. Please email colleen@digiberry.io directly.';
  } finally {
    button.disabled = false;
    button.textContent = 'Send Enquiry';
  }
});
