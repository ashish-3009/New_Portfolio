'use strict';
/* ============================================================
   enhancements.js — All 15 visual/interaction upgrades
   ============================================================ */

/* ── 6. HERO NAME LETTER-BY-LETTER ANIMATION ── */
function splitHeroName() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.hero__name-line').forEach((line, lineIdx) => {
    const text = line.textContent;
    line.textContent = '';
    let delay = lineIdx * 120;
    text.split('').forEach(ch => {
      if (ch === ' ') {
        line.appendChild(document.createElement('span')).className = 'hero__name-space';
      } else {
        const span = document.createElement('span');
        span.className = 'hero__name-letter';
        span.textContent = ch;
        span.style.setProperty('--letter-delay', delay + 'ms');
        line.appendChild(span);
      }
      delay += 38;
    });
  });
}
splitHeroName();

/* ── 7. PROJECTS HORIZONTAL DRAG SCROLL ── */
(function initDragScroll() {
  const grid = document.getElementById('workGrid');
  if (!grid) return;
  grid.classList.add('work__grid--horizontal');

  let isDown = false, startX, scrollLeft;
  grid.addEventListener('mousedown', e => {
    isDown = true; grid.classList.add('grabbing');
    startX = e.pageX - grid.offsetLeft;
    scrollLeft = grid.scrollLeft;
  });
  grid.addEventListener('mouseleave', () => { isDown = false; grid.classList.remove('grabbing'); });
  grid.addEventListener('mouseup',    () => { isDown = false; grid.classList.remove('grabbing'); });
  grid.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - grid.offsetLeft;
    grid.scrollLeft = scrollLeft - (x - startX) * 1.4;
  });
  // Touch
  let touchX;
  grid.addEventListener('touchstart', e => { touchX = e.touches[0].pageX; scrollLeft = grid.scrollLeft; }, { passive: true });
  grid.addEventListener('touchmove', e => {
    const diff = touchX - e.touches[0].pageX;
    grid.scrollLeft = scrollLeft + diff;
  }, { passive: true });
})();

/* ── 8. MAGNETIC BUTTONS ── */
(function initMagnetic() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.btn--primary, .btn--ghost').forEach(btn => {
    btn.classList.add('btn--magnetic');
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width  / 2) * 0.28;
      const dy = (e.clientY - r.top  - r.height / 2) * 0.28;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
})();

/* ── 10. SCROLL PROGRESS BAR ── */
(function initProgressBar() {
  const bar = document.querySelector('.progress-bar');
  if (!bar) return;
  function updateBar() {
    const scrolled = window.scrollY;
    const total = document.body.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', updateBar, { passive: true });
  updateBar();
})();

/* ── 12. NAV SLIDING INDICATOR ── */
(function initNavIndicator() {
  const linksEl = document.querySelector('.nav__links');
  if (!linksEl) return;
  const indicator = document.createElement('div');
  indicator.className = 'nav__indicator';
  linksEl.appendChild(indicator);

  function moveIndicator(link) {
    if (!link) { indicator.style.width = '0'; return; }
    const lRect = linksEl.getBoundingClientRect();
    const aRect = link.getBoundingClientRect();
    indicator.style.left  = (aRect.left - lRect.left) + 'px';
    indicator.style.width = aRect.width + 'px';
  }

  // Watch active link changes via MutationObserver
  const mo = new MutationObserver(() => {
    moveIndicator(linksEl.querySelector('.nav__link.active'));
  });
  mo.observe(linksEl, { attributes: true, subtree: true, attributeFilter: ['class'] });

  // Init
  moveIndicator(linksEl.querySelector('.nav__link.active'));
})();

/* ── 14. THEME CIRCULAR WIPE ── */
(function initThemeWipe() {
  const wipe = document.querySelector('.theme-wipe');
  const btn  = document.getElementById('themeBtn');
  if (!wipe || !btn) return;

  // Intercept theme toggle — wipe first, then switch
  const originalHandler = btn.onclick;
  btn.onclick = null;

  btn.addEventListener('click', () => {
    const html = document.documentElement;
    const isGoingLight = html.className === 'dark';
    const btnRect = btn.getBoundingClientRect();
    const x = ((btnRect.left + btnRect.width / 2) / window.innerWidth * 100).toFixed(1) + '%';
    const y = ((btnRect.top  + btnRect.height / 2) / window.innerHeight * 100).toFixed(1) + '%';

    wipe.style.setProperty('--wipe-x', x);
    wipe.style.setProperty('--wipe-y', y);
    wipe.style.setProperty('--wipe-color', isGoingLight ? '#FAFAFA' : '#080C14');

    wipe.classList.add('expanding');

    setTimeout(() => {
      // Apply theme mid-wipe
      if (originalHandler) originalHandler();
    }, 200);

    setTimeout(() => {
      wipe.classList.remove('expanding');
    }, 600);
  });
})();

/* ── SECTION COUNTER ANIMATION ── */
(function initCounters() {
  const tags = document.querySelectorAll('.section-tag');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const numEl = e.target.querySelector('.count-num');
      if (!numEl) return;
      const target = parseInt(numEl.dataset.target || numEl.textContent, 10);
      let current = 0;
      const step = () => {
        current++;
        numEl.textContent = String(current).padStart(2, '0');
        if (current < target) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  tags.forEach(t => io.observe(t));
})();
