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

// Pointer follower: a single line that chases the cursor/finger
(function initPointerLine() {
  const line = document.createElement('div');
  line.className = 'cursor-line';
  document.body.appendChild(line);

  let x = window.innerWidth / 2, y = window.innerHeight / 2;
  let lx = x, ly = y; // lagging endpoint
  let la = 0; // smoothed angle

  const lerp = (a, b, n) => (1 - n) * a + n * b;
  const css = getComputedStyle(document.documentElement);
  const lag = Math.min(0.9, Math.max(0.05, parseFloat(css.getPropertyValue('--cursor-line-lag')) || 0.18));
  const angleLag = Math.min(0.9, Math.max(0.05, parseFloat(css.getPropertyValue('--cursor-angle-lag')) || 0.25));

  const show = () => line.classList.add('show');
  const hide = () => line.classList.remove('show');
  const onMove = (nx, ny) => { x = nx; y = ny; show(); };

  window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY), { passive: true });
  window.addEventListener('pointerdown', show, { passive: true });
  window.addEventListener('pointerup', () => setTimeout(hide, 180), { passive: true });
  window.addEventListener('pointercancel', hide, { passive: true });

  let lastLen = 0;
  function raf() {
    // Smoothly chase the pointer with configurable lag
    lx = lerp(lx, x, lag);
    ly = lerp(ly, y, lag);

    const dx = x - lx;
    const dy = y - ly;
    const targetLen = Math.max(2, Math.hypot(dx, dy));
    const length = lerp(lastLen, targetLen, 0.35); // smooth length for flex feel
    lastLen = length;

    const ang = Math.atan2(dy, dx) * (180 / Math.PI);
    la = lerp(la, ang, angleLag);

    line.style.width = length + 'px';
    line.style.transform = `translate(${lx}px, ${ly}px) rotate(${la}deg)`;
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
})();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
