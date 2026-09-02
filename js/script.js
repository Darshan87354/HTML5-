/* ==============================================
   DARSHAN PORTFOLIO — JAVASCRIPT
   Theme | Mobile Nav | Form | Animations | UX
   ============================================== */

'use strict';

/* ==============================================
   1. THEME MANAGER
   Light/dark theme with localStorage persistence
   Respects prefers-color-scheme when no preference saved
   ============================================== */

const ThemeManager = (() => {
  const STORAGE_KEY = 'portfolio-theme';
  const DARK        = 'dark';
  const LIGHT       = 'light';

  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? DARK : LIGHT;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    updateToggleIcon(theme);
    updateToggleAriaLabel(theme);
  }

  function updateToggleIcon(theme) {
    // Each page has exactly two .theme-toggle-icon spans: moon + sun
    const icons = document.querySelectorAll('.theme-toggle-icon');
    if (icons.length < 2) return;

    if (theme === DARK) {
      // Dark is active → show sun (switch back to light)
      icons[0].classList.remove('visible');
      icons[0].classList.add('hidden');
      icons[1].classList.remove('hidden');
      icons[1].classList.add('visible');
    } else {
      // Light is active → show moon (switch to dark)
      icons[0].classList.add('visible');
      icons[0].classList.remove('hidden');
      icons[1].classList.add('hidden');
      icons[1].classList.remove('visible');
    }
  }

  function updateToggleAriaLabel(theme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.setAttribute(
      'aria-label',
      theme === DARK ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || LIGHT;
    const next    = current === LIGHT ? DARK : LIGHT;
    applyTheme(next);
    announceToScreenReader(next === DARK ? 'Dark theme activated' : 'Light theme activated');
  }

  function announceToScreenReader(message) {
    let region = document.querySelector('[data-live-region]');
    if (!region) {
      region = document.createElement('div');
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'true');
      region.setAttribute('data-live-region', '');
      region.className = 'sr-only';
      document.body.appendChild(region);
    }
    // Toggle text to ensure screen reader re-announces
    region.textContent = '';
    requestAnimationFrame(() => { region.textContent = message; });
  }

  function init() {
    // Restore saved theme or fall back to system preference
    const saved  = localStorage.getItem(STORAGE_KEY);
    const theme  = saved || getSystemTheme();
    applyTheme(theme);

    const btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', toggleTheme);

    // Auto-update when system preference changes (only if user hasn't overridden)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(STORAGE_KEY)) {
        applyTheme(e.matches ? DARK : LIGHT);
      }
    });
  }

  return { init, toggleTheme, applyTheme };
})();

/* ==============================================
   2. MOBILE NAVIGATION
   Hamburger toggle with a11y and keyboard support
   ============================================== */

function initMobileNav() {
  const menuBtn = document.querySelector('.menu-toggle');
  const nav     = document.getElementById('primary-nav');
  if (!menuBtn || !nav) return;

  function openNav() {
    menuBtn.setAttribute('aria-expanded', 'true');
    nav.classList.add('nav-open');
    // Focus first nav link for keyboard users
    const firstLink = nav.querySelector('.nav-link');
    if (firstLink) firstLink.focus();
  }

  function closeNav() {
    menuBtn.setAttribute('aria-expanded', 'false');
    nav.classList.remove('nav-open');
  }

  function toggleNav() {
    if (menuBtn.getAttribute('aria-expanded') === 'true') {
      closeNav();
    } else {
      openNav();
    }
  }

  menuBtn.addEventListener('click', toggleNav);

  // Close when a link is clicked
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // Close when clicking outside the nav/button
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
      closeNav();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('nav-open')) {
      closeNav();
      menuBtn.focus();
    }
  });

  // Close nav if window resizes above tablet breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) closeNav();
  });
}

/* ==============================================
   3. HEADER SCROLL EFFECT
   Adds .scrolled class for glassmorphism
   ============================================== */

function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ==============================================
   4. ACTIVE NAV LINK
   Highlights current page in navigation
   ============================================== */

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    const isActive = href === currentPage ||
      (currentPage === '' && href === 'index.html') ||
      (currentPage === 'index.html' && href === 'index.html');

    if (isActive) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

/* ==============================================
   5. SCROLL-TO-TOP BUTTON
   ============================================== */

function initScrollToTop() {
  const btn = document.getElementById('scroll-to-top');
  if (!btn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  };

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();
}

/* ==============================================
   6. INTERSECTION OBSERVER — SCROLL ANIMATIONS
   Adds .is-visible to .fade-in-section elements
   Respects prefers-reduced-motion
   ============================================== */

function initScrollAnimations() {
  // Skip animations if user prefers reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.fade-in-section').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Stop observing once visible (no re-trigger)
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));
}

/* ==============================================
   7. SKILL BARS ANIMATION
   Animates progress bars when they enter viewport
   ============================================== */

function initSkillBars() {
  const bars = document.querySelectorAll('.skill-progress');
  if (!bars.length) return;

  // Capture original widths from inline style then reset to 0
  bars.forEach(bar => {
    bar.dataset.width = bar.style.width || '0%';
    bar.style.width = '0%';
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    bars.forEach(bar => { bar.style.width = bar.dataset.width; });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          requestAnimationFrame(() => {
            bar.style.width = bar.dataset.width;
          });
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach(bar => observer.observe(bar));
}

/* ==============================================
   8. CONTACT FORM — VALIDATION & SUBMISSION
   ============================================== */

function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  // Real-time validation on blur
  form.querySelectorAll('input[required], textarea[required]').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  });

  // Submit handler
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearFormErrors(form);

    if (!validateAllFields(form)) return;

    // Disable submit during processing
    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    // Simulate async submission (replace with real fetch in production)
    await new Promise(resolve => setTimeout(resolve, 1000));

    showFormStatus('success', '✓ Message sent! I\'ll get back to you within 24-48 hours.');
    form.reset();
    form.querySelectorAll('input, textarea').forEach(f => f.setAttribute('aria-invalid', 'false'));

    submitBtn.disabled = false;
    submitBtn.textContent = originalText;

    // Scroll to status message
    const status = document.getElementById('form-status');
    if (status) status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function validateField(field) {
  const errorEl = document.getElementById(field.id + '-error');
  let errorMsg  = '';

  if (!field.value.trim()) {
    const labelEl = field.closest('.form-group')?.querySelector('label');
    const name    = labelEl ? labelEl.textContent.replace('*', '').trim() : 'This field';
    errorMsg = `${name} is required.`;
  } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
    errorMsg = 'Please enter a valid email address.';
  }

  if (errorEl) errorEl.textContent = errorMsg;
  field.setAttribute('aria-invalid', errorMsg ? 'true' : 'false');
  return !errorMsg;
}

function validateAllFields(form) {
  let valid = true;
  form.querySelectorAll('input[required], textarea[required]').forEach(field => {
    if (!validateField(field)) valid = false;
  });
  return valid;
}

function clearFormErrors(form) {
  form.querySelectorAll('.error-message').forEach(el => { el.textContent = ''; });
  form.querySelectorAll('[aria-invalid]').forEach(el => el.setAttribute('aria-invalid', 'false'));
}

function showFormStatus(type, message) {
  const status = document.getElementById('form-status');
  if (!status) return;

  status.textContent  = message;
  status.className    = `form-status ${type}`;
  status.setAttribute('role', 'status');

  // Auto-clear after 6 seconds
  setTimeout(() => {
    status.textContent = '';
    status.className   = 'form-status';
  }, 6000);
}

/* ==============================================
   9. KEYBOARD NAVIGATION HELPERS
   Arrow-key navigation for card grids
   ============================================== */

function initKeyboardNavigation() {
  const cards = Array.from(
    document.querySelectorAll('.project-card, .skill-card, .project-item')
  );

  cards.forEach((card, i) => {
    if (!card.hasAttribute('tabindex')) card.setAttribute('tabindex', '0');

    card.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && i < cards.length - 1) {
        e.preventDefault();
        cards[i + 1].focus();
      } else if (e.key === 'ArrowUp' && i > 0) {
        e.preventDefault();
        cards[i - 1].focus();
      }
    });
  });
}

/* ==============================================
   10. SMOOTH SCROLL — ANCHOR LINKS
   ============================================== */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href   = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Move focus for accessibility
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
}

/* ==============================================
   11. LAZY LOADING IMAGES
   ============================================== */

function initLazyLoading() {
  document.querySelectorAll('img:not([loading])').forEach(img => {
    img.setAttribute('loading', 'lazy');
  });
}

/* ==============================================
   12. ANNOUNCE PAGE TO SCREEN READERS
   ============================================== */

function announcePageChange() {
  const heading = document.querySelector('main h1, main h2');
  if (!heading) return;

  let region = document.querySelector('[data-page-announce]');
  if (!region) {
    region = document.createElement('div');
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('data-page-announce', '');
    region.className = 'sr-only';
    document.body.appendChild(region);
  }
  region.textContent = `Page: ${heading.textContent.trim()}`;
}

/* ==============================================
   13. FOCUS MANAGEMENT
   Only show focus rings when using keyboard
   ============================================== */

function initFocusManagement() {
  let usingKeyboard = false;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      usingKeyboard = true;
      document.body.classList.add('keyboard-nav');
    }
  });

  document.addEventListener('mousedown', () => {
    usingKeyboard = false;
    document.body.classList.remove('keyboard-nav');
  });

  document.addEventListener('touchstart', () => {
    usingKeyboard = false;
    document.body.classList.remove('keyboard-nav');
  }, { passive: true });
}

/* ==============================================
   14. INITIALISE EVERYTHING
   ============================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Theme must be first to avoid flash of wrong theme
  ThemeManager.init();

  initMobileNav();
  initHeaderScroll();
  setActiveNavLink();
  initScrollToTop();
  initScrollAnimations();
  initSkillBars();
  initContactForm();
  initKeyboardNavigation();
  initSmoothScroll();
  initLazyLoading();
  announcePageChange();
  initFocusManagement();
});

/* ==============================================
   15. VISIBILITY CHANGE — reset mobile menu
   ============================================== */

document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;

  const menuBtn = document.querySelector('.menu-toggle');
  const nav     = document.getElementById('primary-nav');
  if (menuBtn && nav) {
    menuBtn.setAttribute('aria-expanded', 'false');
    nav.classList.remove('nav-open');
  }
});
