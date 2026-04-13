/* ==========================================
   js/main.js — Core UI Logic
   ========================================== */

/* ---- LOADER ---- */
(function initLoader() {
  const pct = document.getElementById('loader-pct');
  let p = 0;
  const t = setInterval(() => {
    p += Math.random() * 18;
    if (p >= 100) { p = 100; clearInterval(t); }
    pct.textContent = Math.floor(p) + '%';
    if (p === 100) {
      setTimeout(() => document.getElementById('loader').classList.add('hide'), 400);
    }
  }, 120);
})();

/* ---- CUSTOM CURSOR ---- */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .project-card, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2)';
    cursor.style.background = 'var(--green)';
    cursorRing.style.transform = 'translate(-50%,-50%) scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.background = 'var(--cyan)';
    cursorRing.style.transform = 'translate(-50%,-50%) scale(1)';
  });
});

/* ---- SCROLL PROGRESS BAR ---- */
window.addEventListener('scroll', () => {
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  document.getElementById('scroll-progress').style.width = scrolled + '%';
});

/* ---- NAVBAR SCROLL STYLE ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ---- HAMBURGER MENU ---- */
const ham       = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    ham.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

/* ---- ACTIVE NAV LINK ON SCROLL ---- */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

/* ---- TYPEWRITER EFFECT ---- */
const roles   = ['Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Code Artist', 'Open Source Dev'];
const typedEl = document.getElementById('typed-text');
let ri = 0, ci = 0, deleting = false;

function typewrite() {
  const word = roles[ri];
  if (!deleting) {
    typedEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(typewrite, 1800); return; }
  } else {
    typedEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(typewrite, deleting ? 50 : 90);
}
setTimeout(typewrite, 2400);

/* ---- SCROLL REVEAL (Intersection Observer) ---- */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ---- COUNT UP NUMBERS ---- */
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el     = e.target;
    const target = +el.dataset.count;
    let current  = 0;
    const step   = target / 40;
    const timer  = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current);
    }, 40);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(c => countObs.observe(c));

/* ---- SKILL BAR ANIMATION ---- */
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.style.width = e.target.dataset.width + '%';
    barObs.unobserve(e.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll('.skill-fill').forEach(b => barObs.observe(b));



/* ---- 3D TILT ON PROJECT CARDS ---- */
const projCards = document.querySelectorAll('.project-card');
projCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ---- CONTACT FORM ---- */
document.getElementById('submit-btn').addEventListener('click', () => {
  const name  = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();
  const msg   = document.getElementById('form-msg').value.trim();

  if (!name || !email || !msg) { alert('กรุณากรอกข้อมูลให้ครบทุกช่อง'); return; }

  const btn = document.getElementById('submit-btn');
  btn.textContent  = 'Sending...';
  btn.style.opacity = '0.7';

  setTimeout(() => {
    btn.style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
    document.getElementById('form-name').value  = '';
    document.getElementById('form-email').value = '';
    document.getElementById('form-msg').value   = '';
  }, 1200);
});

/* ---- PARALLAX HERO ---- */
window.addEventListener('scroll', () => {
  const heroInner = document.querySelector('#home .hero-inner');
  if (heroInner) heroInner.style.transform = `translateY(${window.scrollY * 0.15}px)`;
});



/* ---- LIGHTBOX LOGIC ---- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.proj-img-wrap').forEach(wrap => {
  wrap.addEventListener('click', () => {
    const img = wrap.querySelector('img');
    const title = wrap.parentElement.querySelector('.proj-title').textContent;
    
    lightboxImg.src = img.src;
    lightboxCaption.textContent = title;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop scrolling
  });
});

lightboxClose.addEventListener('click', () => {
  lightbox.classList.remove('open');
  document.body.style.overflow = 'auto';
});

// Close on background click
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('open');
    document.body.style.overflow = 'auto';
  }
});

