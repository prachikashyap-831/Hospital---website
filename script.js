/* =============================================
   SEWA MEDICAL HALL – script.js
   ============================================= */

// ── 1. NAVBAR SCROLL BEHAVIOUR ──
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll() {
  // Sticky navbar style
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Scroll-to-top button
  const scrollBtn = document.getElementById('scrollTop');
  if (window.scrollY > 400) {
    scrollBtn.classList.add('visible');
  } else {
    scrollBtn.classList.remove('visible');
  }

  // Active nav link
  let current = '';
  document.querySelectorAll('section[id]').forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });

  // Reveal sections
  document.querySelectorAll('.reveal').forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      setTimeout(() => el.classList.add('visible'), i * 60);
    }
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
// Run once on load
window.addEventListener('load', onScroll);

// ── 2. HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ── 3. SCROLL TO TOP ──
document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 4. SMOOTH SCROLL for all hash links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── 5. RIPPLE EFFECT ──
document.querySelectorAll('.ripple').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const circle = document.createElement('span');
    const diameter = Math.max(this.clientWidth, this.clientHeight);
    const radius = diameter / 2;
    circle.style.cssText = `
      width: ${diameter}px; height: ${diameter}px;
      left: ${e.clientX - this.getBoundingClientRect().left - radius}px;
      top: ${e.clientY - this.getBoundingClientRect().top - radius}px;
      position: absolute;
      background: rgba(255,255,255,0.3);
      border-radius: 50%;
      pointer-events: none;
      transform: scale(0);
      animation: rippleAnim 0.6s linear;
    `;
    // Inject keyframes if not done
    if (!document.getElementById('ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.textContent = `@keyframes rippleAnim {
        to { transform: scale(4); opacity: 0; }
      }`;
      document.head.appendChild(style);
    }
    this.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });
});

// ── 6. CONTACT FORM SUBMIT ──
function submitForm() {
  const name    = document.getElementById('fname').value.trim();
  const phone   = document.getElementById('fphone').value.trim();
  const message = document.getElementById('fmessage').value.trim();
  const btn     = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');

  if (!name || !phone || !message) {
    shake(btn);
    return;
  }

  // Simulate submission
  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Send Message 📨';
    btn.disabled = false;
    success.classList.add('show');
    document.getElementById('fname').value    = '';
    document.getElementById('fphone').value   = '';
    document.getElementById('fmessage').value = '';
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1200);
}

function shake(el) {
  el.style.animation = 'none';
  void el.offsetWidth; // reflow
  const shakeStyle = document.getElementById('shake-style');
  if (!shakeStyle) {
    const s = document.createElement('style');
    s.id = 'shake-style';
    s.textContent = `@keyframes shake {
      0%,100%{transform:translateX(0)}
      20%{transform:translateX(-8px)}
      40%{transform:translateX(8px)}
      60%{transform:translateX(-5px)}
      80%{transform:translateX(5px)}
    }`;
    document.head.appendChild(s);
  }
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
}

// ── 7. COUNTER ANIMATION for hero stats ──
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target + (el.dataset.suffix || ''); clearInterval(timer); return; }
    el.textContent = Math.floor(start) + (el.dataset.suffix || '');
  }, 16);
}

// Trigger counters when hero is visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const raw = el.textContent;
        const num = parseInt(raw);
        const suffix = raw.replace(/[0-9]/g, '');
        el.dataset.suffix = suffix;
        animateCounter(el, num);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);

// ── 8. PARALLAX on hero orbs ──
document.addEventListener('mousemove', (e) => {
  const orbs = document.querySelectorAll('.hero-orb');
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 12;
    orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
  });
});

// ── 9. SERVICE CARD TILT ──
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -6;
    const rotY = ((x - cx) / cx) * 6;
    card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── 10. FEATURE ITEMS STAGGER ──
const featureObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.feature-item').forEach((item, i) => {
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, i * 100);
      });
      featureObserver.disconnect();
    }
  });
}, { threshold: 0.2 });

const featGrid = document.querySelector('.features-grid');
if (featGrid) featureObserver.observe(featGrid);

// Set initial state for feature items (handled by reveal class, but double check)
document.querySelectorAll('.feature-item').forEach(item => {
  if (!item.classList.contains('visible')) {
    // reveal class handles it
  }
});