// ============================================
// REMY — interactions
// ============================================

// ============================================
// SCROLL REVEAL
// ============================================
class ScrollReveal {
  constructor() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('revealed');
      obs.observe(el);
    });
  }
}

// ============================================
// STAGGER CHILDREN REVEAL
// ============================================
class StaggerReveal {
  constructor() {
    const reveal = (el) => {
      const children = el.querySelectorAll('[data-stagger]');
      children.forEach((ch, i) => {
        ch.style.transitionDelay = `${i * 100 + 80}ms`;
        ch.classList.add('revealed');
      });
      el.classList.add('revealed');
    };
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) reveal(e.target); });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-stagger-parent]').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) reveal(el);
      obs.observe(el);
    });
  }
}

// ============================================
// NAV — scroll effect, smooth scroll, active link
// ============================================
function initNav() {
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
        ticking = false;
      });
      ticking = true;
    }
  });

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href.length < 2) return;
      const t = document.querySelector(href);
      if (t) {
        e.preventDefault();
        t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Active link highlighting on scroll
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if (sections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(s => spy.observe(s));
  }
}

// ============================================
// INIT
// ============================================
function __remyInit() {
  new ScrollReveal();
  new StaggerReveal();
  initNav();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', __remyInit);
} else {
  __remyInit();
}
