/**
 * script.js — Rohan Berad Portfolio
 * Handles: Loader, Custom cursor, Typewriter, Scroll reveals,
 *          Skill bars, Navbar active state, Contact form, Back-to-top
 */

/* ════════════════════════════════════════════════════
   1. PAGE LOADER
════════════════════════════════════════════════════ */
const loader     = document.getElementById('loader');
const loaderBar  = document.getElementById('loaderBar');
const loaderText = document.getElementById('loaderText');

const loadSteps = [
  { pct: 20, text: 'Loading assets…' },
  { pct: 50, text: 'Building UI…' },
  { pct: 80, text: 'Almost ready…' },
  { pct: 100, text: 'Welcome!' },
];

let stepIdx = 0;
const loaderInterval = setInterval(() => {
  if (stepIdx >= loadSteps.length) {
    clearInterval(loaderInterval);
    setTimeout(() => {
      loader.classList.add('hidden');
      // Trigger hero animations after load
      document.querySelectorAll('#hero .reveal-up, #hero .reveal-right').forEach(el => {
        el.classList.add('visible');
      });
    }, 300);
    return;
  }
  const step = loadSteps[stepIdx];
  loaderBar.style.width  = step.pct + '%';
  loaderText.textContent = step.text;
  stepIdx++;
}, 350);

/* ════════════════════════════════════════════════════
   2. CUSTOM CURSOR
════════════════════════════════════════════════════ */
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

// Smooth ring follow
function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Hover effect on interactive elements
document.querySelectorAll('a, button, .project-card, .skill-category, .cert-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
});

/* ════════════════════════════════════════════════════
   3. TYPEWRITER EFFECT
════════════════════════════════════════════════════ */
const roles = [
  'Full Stack Developer',
  'Frontend Enthusiast',
  'UI/UX Thinker',
  'Problem Solver',
  'Open to Work 🚀',
];

const typeEl   = document.getElementById('typewriter');
let roleIdx    = 0;
let charIdx    = 0;
let isDeleting = false;
let typeDelay  = 120;

function typeLoop() {
  const current = roles[roleIdx];

  if (isDeleting) {
    typeEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    typeDelay = 60;
  } else {
    typeEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    typeDelay = 120;
  }

  if (!isDeleting && charIdx === current.length) {
    isDeleting = true;
    typeDelay  = 1800; // pause before deleting
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx    = (roleIdx + 1) % roles.length;
    typeDelay  = 400;
  }

  setTimeout(typeLoop, typeDelay);
}
// Start after loader
setTimeout(typeLoop, 1800);

/* ════════════════════════════════════════════════════
   4. SCROLL REVEAL (IntersectionObserver)
════════════════════════════════════════════════════ */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* ════════════════════════════════════════════════════
   5. SKILL BAR ANIMATION
════════════════════════════════════════════════════ */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const width = entry.target.getAttribute('data-width');
      entry.target.style.width = width + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(el => skillObserver.observe(el));

/* ════════════════════════════════════════════════════
   6. NAVBAR — scroll state + active link
════════════════════════════════════════════════════ */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links .nav-link');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  // Scrolled state
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // Back to top
  backTop.classList.toggle('show', window.scrollY > 400);

  // Active section highlight
  const scrollPos = window.scrollY + 100;
  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + id);
      });
    }
  });
}
window.addEventListener('scroll', onScroll, { passive: true });

/* ════════════════════════════════════════════════════
   7. MOBILE HAMBURGER
════════════════════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close on link click (mobile)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

/* ════════════════════════════════════════════════════
   8. BACK TO TOP
════════════════════════════════════════════════════ */
const backTop = document.getElementById('backTop');
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ════════════════════════════════════════════════════
   9. CONTACT FORM
════════════════════════════════════════════════════ */
const contactForm = document.getElementById('contactForm');
const formNote    = document.getElementById('formNote');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('cName').value.trim();
  const email   = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value.trim();
  const msg     = document.getElementById('cMsg').value.trim();

  // Basic validation
  if (!name || !email || !subject || !msg) {
    formNote.style.color = '#f87171';
    formNote.textContent = '⚠️ Please fill in all fields.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formNote.style.color = '#f87171';
    formNote.textContent = '⚠️ Please enter a valid email address.';
    return;
  }

  // Simulate sending (replace with EmailJS / Formspree / backend API)
  const btn = contactForm.querySelector('.btn-primary');
  const original = btn.innerHTML;
  btn.innerHTML = '<span>Sending…</span> <span class="spinner"></span>';
  btn.style.opacity = '0.7';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.opacity = '1';
    btn.disabled = false;

    formNote.style.color = 'var(--green)';
    formNote.textContent = '✅ Message sent! I\'ll get back to you soon.';
    contactForm.reset();

    setTimeout(() => { formNote.textContent = ''; }, 5000);
  }, 1600);

  /*
  ─────────────────────────────────────────────────────
  CONNECT TO EMAIL SERVICE:
  Option A — Formspree (no backend needed):
    Set form action="https://formspree.io/f/YOUR_ID" method="POST"

  Option B — EmailJS:
    emailjs.send('service_id', 'template_id', { name, email, subject, msg });

  Option C — Your own backend:
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, msg })
    });
  ─────────────────────────────────────────────────────
  */
});

/* ════════════════════════════════════════════════════
   10. SMOOTH ANCHOR SCROLL (native enhancement)
════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ════════════════════════════════════════════════════
   11. TILT EFFECT on project cards (subtle)
════════════════════════════════════════════════════ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 12;
    card.style.transform = `translateY(-10px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
