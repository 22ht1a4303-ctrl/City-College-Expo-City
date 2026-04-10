/**
 * DEVI SRI PRASAD — PORTFOLIO JAVASCRIPT
 * Features: sticky nav, mobile menu, dark/light mode,
 * scroll-reveal, skill bar animation, form validation
 */

/* =============================================
   1. DARK / LIGHT MODE TOGGLE
   ============================================= */
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Load saved preference or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
body.className = savedTheme;

themeToggle.addEventListener('click', () => {
  const isDark = body.classList.contains('dark');
  body.classList.replace(isDark ? 'dark' : 'light', isDark ? 'light' : 'dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

/* =============================================
   2. STICKY NAV — background on scroll
   ============================================= */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  updateActiveLink();
}, { passive: true });

/* =============================================
   3. MOBILE HAMBURGER MENU
   ============================================= */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// Close on click outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  }
});

/* =============================================
   4. ACTIVE NAV LINK HIGHLIGHT
   ============================================= */
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = navLinks.querySelector(`a[href="#${id}"]`);

    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.querySelectorAll('a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* =============================================
   5. SCROLL REVEAL ANIMATION
   ============================================= */
const revealElements = document.querySelectorAll('.reveal');

// Stagger delay within groups
revealElements.forEach((el, idx) => {
  const siblings = el.parentElement.querySelectorAll('.reveal');
  if (siblings.length > 1) {
    const position = Array.from(siblings).indexOf(el);
    el.style.transitionDelay = `${position * 0.12}s`;
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // animate once
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* =============================================
   6. SKILL BAR ANIMATION
   ============================================= */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const pct = fill.getAttribute('data-pct');
      // Small delay so reveal animation plays first
      setTimeout(() => { fill.style.width = `${pct}%`; }, 300);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });

skillFills.forEach(fill => skillObserver.observe(fill));

/* =============================================
   7. CONTACT FORM VALIDATION
   ============================================= */
const form = document.getElementById('contactForm');

/**
 * Validate a single field and display error message
 * @param {string} id - Input element ID
 * @param {string} errorId - Error span ID
 * @param {Function} check - Returns error string or empty string
 * @returns {boolean} isValid
 */
function validateField(id, errorId, check) {
  const input = document.getElementById(id);
  const error = document.getElementById(errorId);
  const msg = check(input.value.trim());

  if (msg) {
    input.classList.add('error');
    error.textContent = msg;
    return false;
  } else {
    input.classList.remove('error');
    error.textContent = '';
    return true;
  }
}

// Validators
const isRequired = (label) => (val) => val ? '' : `${label} is required.`;
const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? '' : 'Please enter a valid email address.';
const minLength = (n, label) => (val) => val.length >= n ? '' : `${label} must be at least ${n} characters.`;

// Real-time validation on blur
document.getElementById('name').addEventListener('blur', () =>
  validateField('name', 'nameError', isRequired('Name')));

document.getElementById('email').addEventListener('blur', () => {
  const req = isRequired('Email')(document.getElementById('email').value.trim());
  if (req) {
    document.getElementById('email').classList.add('error');
    document.getElementById('emailError').textContent = req;
  } else {
    validateField('email', 'emailError', isEmail);
  }
});

document.getElementById('subject').addEventListener('blur', () =>
  validateField('subject', 'subjectError', isRequired('Subject')));

document.getElementById('message').addEventListener('blur', () =>
  validateField('message', 'messageError', minLength(20, 'Message')));

// Submit handler
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const validations = [
    validateField('name', 'nameError', isRequired('Name')),
    validateField('email', 'emailError', (val) => {
      const req = isRequired('Email')(val);
      return req || isEmail(val);
    }),
    validateField('subject', 'subjectError', isRequired('Subject')),
    validateField('message', 'messageError', minLength(20, 'Message')),
  ];

  const allValid = validations.every(Boolean);

  if (!allValid) {
    // Focus first error field
    const firstError = form.querySelector('input.error, textarea.error');
    if (firstError) firstError.focus();
    return;
  }

  // Simulate submission (replace with fetch/EmailJS for real sending)
  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');

  btn.disabled = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    success.textContent = "Thanks for reaching out, " + document.getElementById('name').value.split(' ')[0] + "! I'll get back to you soon.";
    success.classList.add('show');
    form.reset();
    form.querySelectorAll('input, textarea').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('.form-error').forEach(el => el.textContent = '');

    // Reset button after delay
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = 'Send Message →';
    }, 4000);
  }, 1400);
});

/* =============================================
   8. SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* =============================================
   9. CURSOR GLOW EFFECT (desktop only)
   ============================================= */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(124,109,250,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    top: 0; left: 0;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });

  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });
}

/* =============================================
   10. INIT — trigger active link on load
   ============================================= */
updateActiveLink();
