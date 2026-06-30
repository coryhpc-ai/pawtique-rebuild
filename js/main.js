/* ================================================================
   MAIN.JS — Pawtique
   Lightweight vanilla JS. No framework needed.
================================================================ */

'use strict';

// ── Hero slideshow
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length < 2) return;

  let current = 0;

  function advance() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }

  // Switch every 5 seconds; CSS handles the 1.4s crossfade
  setInterval(advance, 5000);
})();

// ── Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// ── Header scroll shadow
const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ── Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.setAttribute('aria-hidden', String(isOpen));
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!header.contains(e.target)) {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      navToggle.focus();
    }
  });
}

// ── FAQ accordion (keyboard accessible)
document.querySelectorAll('.faq-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    const answerId = toggle.getAttribute('aria-controls');
    const answer = document.getElementById(answerId);

    // Collapse all others in the same list
    toggle.closest('.faq-list')?.querySelectorAll('.faq-toggle').forEach(t => {
      if (t !== toggle) {
        t.setAttribute('aria-expanded', 'false');
        const id = t.getAttribute('aria-controls');
        const dd = document.getElementById(id);
        if (dd) dd.hidden = true;
      }
    });

    toggle.setAttribute('aria-expanded', String(!expanded));
    if (answer) answer.hidden = expanded;
  });
});

// ── Intersection Observer: fade-in sections on scroll
const fadeEls = document.querySelectorAll(
  '.service-card, .testimonial-card, .why-content, .why-media, .faq-item'
);

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach((el, i) => {
    el.style.setProperty('--delay', `${i * 40}ms`);
    el.classList.add('fade-up');
    io.observe(el);
  });
}
