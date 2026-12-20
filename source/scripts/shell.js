(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNavMenu = document.getElementById('mobileNavMenu');

    if (mobileMenuBtn && mobileNavMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
        mobileNavMenu.classList.toggle('hidden', isExpanded);
      });

      mobileNavMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
          mobileNavMenu.classList.add('hidden');
        });
      });
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    };

    const backToTopBtn = document.getElementById('backToTopBtn');
    const floatingBackToTopBtn = document.getElementById('floatingBackToTopBtn');
    const siteHeader = document.getElementById('siteHeader');

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', scrollToTop);
    }

    if (floatingBackToTopBtn) {
      floatingBackToTopBtn.addEventListener('click', scrollToTop);
      if (siteHeader && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              floatingBackToTopBtn.classList.toggle('is-visible', !entry.isIntersecting);
            });
          },
          { threshold: 0 }
        );
        observer.observe(siteHeader);
      } else {
        window.addEventListener('scroll', () => {
          floatingBackToTopBtn.classList.toggle('is-visible', window.scrollY > 220);
        }, { passive: true });
      }
    }

    const modalEl = document.getElementById('portfolio-modal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    let lastFocused = null;

    window.PortfolioModal = {
      open({ title, subtitle = '', html = '' }) {
        if (!modalEl) return;
        const titleEl = document.getElementById('modal-heading');
        const subEl = document.getElementById('modal-subheading');
        const bodyEl = document.getElementById('modal-content');
        lastFocused = document.activeElement;
        if (titleEl) titleEl.textContent = title;
        if (subEl) subEl.textContent = subtitle;
        if (bodyEl) bodyEl.innerHTML = html;
        modalEl.classList.add('open');
        if (modalCloseBtn) modalCloseBtn.focus();
      },
      close() {
        if (!modalEl) return;
        modalEl.classList.remove('open');
        if (lastFocused && typeof lastFocused.focus === 'function') {
          lastFocused.focus();
        }
      }
    };

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', () => window.PortfolioModal.close());
    }
    if (modalEl) {
      modalEl.addEventListener('click', (event) => {
        if (event.target === modalEl) window.PortfolioModal.close();
      });
    }
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modalEl && modalEl.classList.contains('open')) {
        window.PortfolioModal.close();
      }
    });
  });
})();
