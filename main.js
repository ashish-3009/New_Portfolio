'use strict';
/* ============================================================
   main.js — Ashish Choudhary Portfolio
   ============================================================ */

/* ── THEME ── */
const html = document.documentElement;
const themeBtn = document.getElementById('themeBtn');

function setTheme(t) {
  html.className = t;
  localStorage.setItem('portfolio-theme', t);
}
(function () {
  const saved = localStorage.getItem('portfolio-theme');
  if (saved) { setTheme(saved); return; }
  setTheme(window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
})();
themeBtn.onclick = () => setTheme(html.className === 'dark' ? 'light' : 'dark');

/* ── YEAR ── */
document.getElementById('yr').textContent = new Date().getFullYear();

/* ── CUSTOM CURSOR ── */
const cursor = document.getElementById('cursor');
const dot = document.getElementById('cursorDot');
let mx = -200, my = -200, cx = -200, cy = -200;
const raf = () => {
  cx += (mx - cx) * 0.12;
  cy += (my - cy) * 0.12;
  cursor.style.left = cx + 'px';
  cursor.style.top  = cy + 'px';
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';
  requestAnimationFrame(raf);
};
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
document.addEventListener('mouseenter', () => { cursor.style.opacity='1'; dot.style.opacity='1'; });
document.addEventListener('mouseleave', () => { cursor.style.opacity='0'; dot.style.opacity='0'; });
const hoverEls = 'a,button,.work__card,.skill-chip,.cert-pill';
document.querySelectorAll(hoverEls).forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});
requestAnimationFrame(raf);

/* ── NAV SCROLL STATE + SCROLL INDICATOR ── */
const nav = document.getElementById('nav');
const scrollIndicator = document.querySelector('.hero__scroll');
window.addEventListener('scroll', () => {
  nav.classList.toggle('solid', window.scrollY > 10);
  if (scrollIndicator) {
    scrollIndicator.classList.toggle('hidden', window.scrollY > 80);
  }
}, { passive: true });

/* ── ACTIVE NAV ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));


/* ── MOBILE DRAWER ── */
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
const scrim  = document.getElementById('scrim');

function openDrawer() {
  drawer.classList.add('open');
  scrim.classList.add('show');
  burger.classList.add('open');
  burger.setAttribute('aria-expanded', 'true');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  drawer.classList.remove('open');
  scrim.classList.remove('show');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
burger.addEventListener('click', () => drawer.classList.contains('open') ? closeDrawer() : openDrawer());
scrim.addEventListener('click', closeDrawer);
document.querySelectorAll('.drawer__link').forEach(l => l.addEventListener('click', closeDrawer));
document.addEventListener('keydown', e => e.key === 'Escape' && closeDrawer());

/* ── TYPEWRITER ── */
const roles = ['Java Engineer', 'Android Developer', 'React Developer', 'CS Undergrad @ SIT'];
const typeEl = document.getElementById('typeTarget');
let ri = 0, ci = 0, del = false;
function typeStep() {
  const word = roles[ri];
  if (!del) {
    ci++;
    typeEl.textContent = word.slice(0, ci);
    if (ci === word.length) { del = true; setTimeout(typeStep, 2200); return; }
    setTimeout(typeStep, 85);
  } else {
    ci--;
    typeEl.textContent = word.slice(0, ci);
    if (ci === 0) { del = false; ri = (ri + 1) % roles.length; setTimeout(typeStep, 380); return; }
    setTimeout(typeStep, 42);
  }
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setTimeout(typeStep, 900);
} else {
  typeEl.textContent = roles[0];
}

/* ── AOS — scroll-reveal ── */
function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const delay = parseInt(e.target.dataset.aosDelay || 0);
      setTimeout(() => e.target.classList.add('in-view'), delay);
      io.unobserve(e.target);
    });
  }, { threshold: 0.1 });

  els.forEach(el => {
    const d = el.dataset.aosDelay;
    if (d) el.style.setProperty('--aos-delay', d + 'ms');
    io.observe(el);
  });
}
initAOS();

/* ── SKILL BARS ── */
function animateBars() {
  const bars = document.querySelectorAll('.skill-item__fill');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('animate');
      io.unobserve(e.target);
    });
  }, { threshold: 0.3 });
  bars.forEach(b => io.observe(b));
}
animateBars();

/* ── PROJECT FILTER ── */
const filterBtns = document.querySelectorAll('.work__filter');
const cards = document.querySelectorAll('.work__card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach(c => {
      const show = f === 'all' || c.dataset.category === f;
      c.classList.toggle('hidden', !show);
    });
  });
});

/* ── CARD SPOTLIGHT ── */
document.querySelectorAll('.work__card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%';
    const y = ((e.clientY - r.top)  / r.height * 100).toFixed(1) + '%';
    card.style.setProperty('--mx', x);
    card.style.setProperty('--my', y);
  });
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── CONTACT FORM ── */
const form = document.getElementById('contactForm');
const ok   = document.getElementById('formOk');

function fVal(id) { return document.getElementById(id).value.trim(); }
function fEl(id)  { return document.getElementById(id); }
function fErr(field, msg) {
  fEl(field).classList.add('err');
  fEl(field + (field === 'fname' ? 'Err' : field === 'femail' ? 'Err' : 'Err')).textContent = msg;
}
function fClear(field) {
  fEl(field).classList.remove('err');
  const errId = field === 'fname' ? 'fnameErr' : field === 'femail' ? 'femailErr' : 'fmsgErr';
  fEl(errId).textContent = '';
}

['fname','femail','fmsg'].forEach(id => fEl(id).addEventListener('input', () => fClear(id)));

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  fClear('fname'); fClear('femail'); fClear('fmsg');

  const name = fVal('fname'), email = fVal('femail'), msg = fVal('fmsg');
  if (!name)   { fEl('fnameErr').textContent = 'Please enter your name.'; fEl('fname').classList.add('err'); valid = false; }
  if (!email)  { fEl('femailErr').textContent = 'Please enter your email.'; fEl('femail').classList.add('err'); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fEl('femailErr').textContent = 'Please enter a valid email.'; fEl('femail').classList.add('err'); valid = false; }
  if (!msg)    { fEl('fmsgErr').textContent = 'Please enter a message.'; fEl('fmsg').classList.add('err'); valid = false; }
  if (!valid) return;

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true; btn.textContent = 'Sending…';

  setTimeout(() => {
    form.reset();
    ok.hidden = false;
    btn.disabled = false;
    btn.innerHTML = 'Send message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    setTimeout(() => ok.hidden = true, 6000);
  }, 1000);
});
