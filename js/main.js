/**
 * Dra. Raissa Relvas — v4 Premium Final
 * Interatividade completa: header · menu · reveal escalonado · filtro
 * FAQ · copy · nav ativa · parallax leve no hero · marquee pause
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initScrollReveal();
  initProcedureFilters();
  initFaq();
  initCopyButtons();
  initActiveNav();
  initHeroParallax();
  initMarqueePause();
  updateYear();
});

/* ---- Header -------------------------------------------------------------- */
function initHeader() {
  const h = document.getElementById('site-header');
  if (!h) return;
  const update = () => h.classList.toggle('is-scrolled', window.scrollY > 24);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---- Mobile menu --------------------------------------------------------- */
function initMobileMenu() {
  const btn    = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  const set = open => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.classList.toggle('is-open', open);
  };

  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) { set(false); btn.focus(); }
  });
}

/* ---- Scroll Reveal (escalonado por grupo) -------------------------------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }

  // Auto-stagger siblings inside the same parent
  document.querySelectorAll('.procedures-grid, .differentials-grid, .diff-list, .about-facts, .trust-grid').forEach(parent => {
    parent.querySelectorAll('.reveal').forEach((el, i) => {
      if (!el.dataset.delay) el.dataset.delay = String(i * 70);
    });
  });

  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('is-visible'), delay);
      o.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

  els.forEach(el => obs.observe(el));
}

/* ---- Procedure filter ---------------------------------------------------- */
function initProcedureFilters() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.procedure-card');
  if (!btns.length || !cards.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      btns.forEach(b => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
      cards.forEach(card => {
        const show = f === 'all' || card.dataset.category === f;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });
}

/* ---- FAQ ----------------------------------------------------------------- */
function initFaq() {
  document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-trigger').forEach(t => {
        t.setAttribute('aria-expanded', 'false');
        if (t.nextElementSibling) t.nextElementSibling.hidden = true;
      });
      if (!open) {
        trigger.setAttribute('aria-expanded', 'true');
        if (trigger.nextElementSibling) trigger.nextElementSibling.hidden = false;
      }
    });
  });
}

/* ---- Copy button --------------------------------------------------------- */
function initCopyButtons() {
  if (!navigator.clipboard) return;
  document.querySelectorAll('.copy-btn[data-copy]').forEach(btn => {
    const orig = btn.textContent;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = '✓ Copiado!';
        setTimeout(() => (btn.textContent = orig), 2200);
      } catch { /* silent */ }
    });
  });
}

/* ---- Active nav ---------------------------------------------------------- */
function initActiveNav() {
  const sections = document.querySelectorAll('main section[id]');
  const links    = document.querySelectorAll('.nav-desktop .nav-link');
  if (!sections.length || !links.length || !('IntersectionObserver' in window)) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach(s => obs.observe(s));
}

/* ---- Hero subtle parallax on scroll ------------------------------------- */
function initHeroParallax() {
  const visual = document.querySelector('.hero-visual');
  if (!visual || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const update = () => {
    const scrollY = window.scrollY;
    if (scrollY > window.innerHeight) return;
    visual.style.transform = `translateY(${scrollY * 0.08}px)`;
  };

  window.addEventListener('scroll', update, { passive: true });
}

/* ---- Pause marquee on hover ---------------------------------------------- */
function initMarqueePause() {
  const track = document.querySelector('.hero-marquee-track');
  if (!track) return;
  const marquee = track.parentElement;
  marquee.addEventListener('mouseenter', () => (track.style.animationPlayState = 'paused'));
  marquee.addEventListener('mouseleave', () => (track.style.animationPlayState = 'running'));
}

/* ---- Year ---------------------------------------------------------------- */
function updateYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = String(new Date().getFullYear());
}
