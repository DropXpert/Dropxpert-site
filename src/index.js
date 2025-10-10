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

// Cute mouse cursor follower (paw emoji only)
(function initCursorFollower() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
  const pet = document.createElement('div');
  pet.className = 'cursor-pet';
  pet.textContent = '🐾';
  document.body.appendChild(pet);

  let mouseX = 0, mouseY = 0;
  let petX = 0, petY = 0;

  const lerp = (a, b, n) => (1 - n) * a + n * b;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
  });

  function raf() {
    petX = lerp(petX, mouseX - 12, 0.14);
    petY = lerp(petY, mouseY - 12, 0.14);
    pet.style.left = petX + 'px';
    pet.style.top = petY + 'px';
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
})();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
