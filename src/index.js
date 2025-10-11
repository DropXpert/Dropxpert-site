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

// Cute mouse cursor follower (paw emoji only; works on mouse and touch)
(function initCursorFollower() {
  const pet = document.createElement('div');
  pet.className = 'cursor-pet';
  pet.textContent = '🐾';
  document.body.appendChild(pet);

  let x = window.innerWidth / 2, y = window.innerHeight / 2;
  let px = x, py = y;
  const lerp = (a, b, n) => (1 - n) * a + n * b;
  let active = false;
  const show = () => { pet.classList.add('show'); active = true; };
  const hide = () => { pet.classList.remove('show'); active = false; };

  const onMove = (nx, ny) => {
    x = nx; y = ny; show();
  };

  // Pointer events (mouse + touch where supported)
  window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY), { passive: true });
  window.addEventListener('pointerdown', () => show(), { passive: true });
  window.addEventListener('pointerup', () => setTimeout(hide, 200), { passive: true });
  window.addEventListener('pointercancel', () => hide(), { passive: true });

  // Fallbacks
  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));

  function raf() {
    px = lerp(px, x - 12, 0.14);
    py = lerp(py, y - 12, 0.14);
    pet.style.left = px + 'px';
    pet.style.top = py + 'px';
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
})();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
