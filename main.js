// ===== FURNITURE E-COMMERCE — MAIN.JS =====

document.addEventListener('DOMContentLoaded', () => {
  initStickyNavbar();
  initScrollAnimations();
  initMobileMenu();
  initCounters();
  initAccordion();
  initRTLToggle();
  initFormToast();
  initCountdown();
  initDropdownMobile();
  initDashboardSidebar();
});

// ===== STICKY NAVBAR =====
function initStickyNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ===== SCROLL ANIMATIONS (IntersectionObserver) =====
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in, .slide-up, .slide-left, .slide-right, .stagger-children');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.querySelector('.mobile-overlay');
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    if (overlay) overlay.classList.toggle('active');
    menuBtn.innerHTML = navLinks.classList.contains('open')
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  if (overlay) {
    overlay.addEventListener('click', () => {
      navLinks.classList.remove('open');
      overlay.classList.remove('active');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  }
}

// ===== MOBILE DROPDOWN TOGGLE =====
function initDropdownMobile() {
  const dropdowns = document.querySelectorAll('.nav-links .dropdown > a');
  dropdowns.forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });
}

// ===== NUMBER COUNTERS =====
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'));
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);
    el.textContent = value.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// ===== ACCORDION / FAQ =====
function initAccordion() {
  const headers = document.querySelectorAll('.accordion-header');
  headers.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.accordion-body');
      const isOpen = item.classList.contains('active');

      // Close all
      document.querySelectorAll('.accordion-item').forEach(ai => {
        ai.classList.remove('active');
        ai.querySelector('.accordion-body').style.maxHeight = null;
      });

      // Open clicked (if was closed)
      if (!isOpen) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

// ===== RTL / LTR TOGGLE =====
function initRTLToggle() {
  const btn = document.getElementById('rtl-toggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
    document.documentElement.setAttribute('dir', isRTL ? 'ltr' : 'rtl');
  });
}

// ===== TOAST NOTIFICATION SYSTEM =====
function getToastContainer() {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  return container;
}

function showToast(message, type = 'success') {
  const container = getToastContainer();
  const toast = document.createElement('div');

  const icons = {
    success: '<i class="fa-solid fa-circle-check"></i>',
    error: '<i class="fa-solid fa-circle-exclamation"></i>',
    info: '<i class="fa-solid fa-circle-info"></i>'
  };

  toast.className = `toast toast-${type}`;
  toast.innerHTML = `${icons[type] || icons.info} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3500);
}

// Make globally accessible
window.showToast = showToast;

// ===== FORM TOAST (mock submit) =====
function initFormToast() {
  const forms = document.querySelectorAll('[data-toast-form]');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = form.getAttribute('data-toast-success') || 'Submitted successfully!';
      showToast(msg, 'success');
      form.reset();
    });
  });
}

// ===== COUNTDOWN TIMER =====
function initCountdown() {
  const el = document.getElementById('countdown-timer');
  if (!el) return;

  // Set target to 30 days from now
  const target = new Date();
  target.setDate(target.getDate() + 30);

  function tick() {
    const now = new Date();
    const diff = target - now;

    if (diff <= 0) {
      el.innerHTML = '<p class="text-2xl font-bold text-accent">🎉 We are Live!</p>';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const daysEl = el.querySelector('#cd-days');
    const hoursEl = el.querySelector('#cd-hours');
    const minutesEl = el.querySelector('#cd-minutes');
    const secondsEl = el.querySelector('#cd-seconds');

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
}

// ===== DASHBOARD SIDEBAR TOGGLE =====
function initDashboardSidebar() {
  const btn = document.getElementById('sidebar-toggle');
  const sidebar = document.querySelector('.dashboard-sidebar');
  if (!btn || !sidebar) return;

  btn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
}
