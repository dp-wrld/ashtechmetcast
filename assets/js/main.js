/**
 * Ashtech Metcast — Interactive Navigation, Parts Filter & RFQ Handler
 */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('yearNow');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll shadow & mobile menu
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('is-scrolled', window.scrollY > 12);
    }
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('is-open');
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Industrial Parts Catalog Filter & Search
  const filterTabs = document.querySelectorAll('.filter-tab');
  const partSearch = document.getElementById('partSearch');
  const partCards = document.querySelectorAll('.part-card');
  const catalogEmpty = document.getElementById('catalogEmpty');

  let activeCategory = 'all';

  function filterCatalog() {
    const query = (partSearch?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    partCards.forEach((card) => {
      const category = card.getAttribute('data-category') || '';
      const text = card.textContent.toLowerCase();
      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      const matchesQuery = !query || text.includes(query);
      const show = matchesCategory && matchesQuery;

      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (catalogEmpty) {
      catalogEmpty.hidden = visibleCount > 0;
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      activeCategory = tab.getAttribute('data-filter') || 'all';
      filterCatalog();
    });
  });

  if (partSearch) {
    partSearch.addEventListener('input', filterCatalog);
  }

  // Quick Quote Modal
  const quoteModal = document.getElementById('quoteModal');
  const modalPartLabel = document.getElementById('modalPartLabel');
  const modalPartInput = document.getElementById('modalPartInput');
  const modalFormStatus = document.getElementById('modalFormStatus');

  function openQuoteModal(partName) {
    if (!quoteModal) return;
    const label = partName || 'General Inquiry';
    if (modalPartLabel) modalPartLabel.textContent = label;
    if (modalPartInput) modalPartInput.value = label;
    if (modalFormStatus) {
      modalFormStatus.textContent = '';
      modalFormStatus.className = 'form-status';
    }
    quoteModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeQuoteModal() {
    if (!quoteModal) return;
    quoteModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-quote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openQuoteModal(btn.getAttribute('data-open-quote'));
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeQuoteModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && quoteModal && !quoteModal.hidden) {
      closeQuoteModal();
    }
  });

  // Form Submission Helper (Client-side validation + confirmation)
  function wireForm(formId, statusId, requiredIds, onSuccessReset) {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    if (!form || !status) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const missing = requiredIds.some((id) => {
        const el = document.getElementById(id);
        return !el || !el.value.trim();
      });

      if (missing) {
        status.textContent = 'Please fill in all required fields marked with *.';
        status.className = 'form-status is-error';
        return;
      }

      status.textContent =
        'Thank you! Your inquiry for Ashtech Metcast has been recorded. Our engineering team (+91 81400 72069 / +91 85111 11648) will respond within 24 hours.';
      status.className = 'form-status is-success';
      if (onSuccessReset) form.reset();
    });
  }

  wireForm('contactForm', 'contactFormStatus', ['cName', 'cPhone', 'cEmail', 'cNotes'], true);
  wireForm('modalQuoteForm', 'modalFormStatus', ['mName', 'mPhone', 'mEmail'], true);
});
