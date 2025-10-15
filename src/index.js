import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min'; // Import Bootstrap JavaScript

import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Lightweight scroll-reveal animations using IntersectionObserver
(function initScrollReveal() {
  if (window.__scrollRevealInitialized) {
    return;
  }
  window.__scrollRevealInitialized = true;

  const reveal = (el) => {
    const anim = el.getAttribute('data-animate') || 'fade-up';
    el.classList.add('revealed');
    el.style.setProperty('--reveal-anim', anim);
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        reveal(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const attach = () => {
    document.querySelectorAll('.revealable:not(.revealed)').forEach((el) => observer.observe(el));
  };

  // Observe initial and future elements
  attach();
  const mo = new MutationObserver(() => attach());
  mo.observe(document.body, { childList: true, subtree: true });
})();

// Pointer follower: a smooth glowing dot that chases the cursor
(function initPointerDot() {
  if (window.__pointerDotInitialized) {
    return;
  }
  window.__pointerDotInitialized = true;

  const existingDot = document.querySelector('.cursor-dot');
  const dot = existingDot || document.createElement('div');

  if (!existingDot) {
    dot.className = 'cursor-dot';
    document.body.appendChild(dot);
  }

  let x = window.innerWidth / 2, y = window.innerHeight / 2;
  let dx = x, dy = y; // dot position with lag

  const lerp = (a, b, n) => (1 - n) * a + n * b;
  const css = getComputedStyle(document.documentElement);

  // Tunables from CSS variables with sensible defaults
  const lag = Math.min(0.9, Math.max(0.05, parseFloat(css.getPropertyValue('--cursor-dot-lag')) || 0.15));
  const hideDelay = Math.max(0, parseInt(css.getPropertyValue('--cursor-hide-delay')) || 200);

  const show = () => dot.classList.add('show');
  const hide = () => dot.classList.remove('show');
  const onMove = (nx, ny) => { x = nx; y = ny; show(); };

  window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY), { passive: true });
  window.addEventListener('pointerdown', show, { passive: true });
  window.addEventListener('pointerup', () => {
    window.setTimeout(hide, hideDelay);
  }, { passive: true });
  window.addEventListener('pointercancel', hide, { passive: true });

  function raf() {
    // Smoothly chase the pointer with lag
    dx = lerp(dx, x, lag);
    dy = lerp(dy, y, lag);

    dot.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
})();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
