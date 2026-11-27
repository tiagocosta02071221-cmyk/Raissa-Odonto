/**
 * Dra. Raissa Relvas — Site Institucional v3
 * Header scroll · Mobile menu · Scroll Reveal · Procedure filter
 * FAQ accordion · Copy button · Active nav tracking · Year
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initScrollReveal();
  initProcedureFilters();
  initFaqAccordion();
  initCopyButtons();
  initActiveNavTracking();
  updateCopyrightYear();
});

/* ---- Sticky header ------------------------------------------------------- */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---- Mobile menu --------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  const set = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      set(false); toggle.focus();
    }
  });
}

/* ---- Scroll Reveal ------------------------------------------------------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('is-visible'), delay);
      o.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => obs.observe(el));
}

/* ---- Procedure filter ---------------------------------------------------- */
function initProcedureFilters() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.procedure-card');
  if (!btns.length || !cards.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      btns.forEach(b => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });
}

/* ---- FAQ accordion ------------------------------------------------------- */
function initFaqAccordion() {
  document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') === 'true';

      // Close all
      document.querySelectorAll('.faq-trigger').forEach(t => {
        t.setAttribute('aria-expanded', 'false');
        if (t.nextElementSibling) t.nextElementSibling.hidden = true;
      });

      // Toggle clicked
      if (!open) {
        trigger.setAttribute('aria-expanded', 'true');
        if (trigger.nextElementSibling) trigger.nextElementSibling.hidden = false;
      }
    });
  });
}

/* ---- Copy-to-clipboard --------------------------------------------------- */
function initCopyButtons() {
  if (!navigator.clipboard) return;
  document.querySelectorAll('.copy-btn[data-copy]').forEach(btn => {
    const orig = btn.textContent;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = '✓ Copiado!';
        setTimeout(() => btn.textContent = orig, 2200);
      } catch { /* silent */ }
    });
  });
}

/* ---- Active nav tracking ------------------------------------------------- */
function initActiveNavTracking() {
  const sections = document.querySelectorAll('main section[id]');
  const links    = document.querySelectorAll('.nav-desktop .nav-link');
  if (!sections.length || !links.length || !('IntersectionObserver' in window)) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach(s => obs.observe(s));
}

/* ---- Copyright year ------------------------------------------------------ */
function updateCopyrightYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = String(new Date().getFullYear());
}
