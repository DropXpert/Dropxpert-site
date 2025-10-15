import React, { useEffect, useRef, useState } from 'react';
import { loadFull } from 'tsparticles';
import { tsParticles } from 'tsparticles-engine';

const Header = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const phrases = useRef([
    'AI-powered engagement',
    'Targeted lead generation',
    'Automated audience growth',
    'Smart, context-aware replies'
  ]);

  // Typed text effect (no external lib)
  useEffect(() => {
    const current = phrases.current[phraseIndex % phrases.current.length];
    const speed = deleting ? 40 : 70;
    const timer = setTimeout(() => {
      if (!deleting) {
        setTypedText(current.slice(0, typedText.length + 1));
        if (typedText.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1000);
        }
      } else {
        setTypedText(current.slice(0, typedText.length - 1));
        if (typedText.length === 0) {
          setDeleting(false);
          setPhraseIndex((i) => (i + 1) % phrases.current.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [typedText, deleting, phraseIndex]);

  // tsParticles background via bundled dependency
  useEffect(() => {
    let isMounted = true;

    const initParticles = async () => {
      try {
        await loadFull(tsParticles);
        if (!isMounted) {
          return;
        }

        const existingInstance = tsParticles.dom().find((item) => item.id === 'tsparticles');
        if (existingInstance) {
          existingInstance.play();
          return;
        }

        await tsParticles.load('tsparticles', {
          background: { color: 'transparent' },
          fpsLimit: 60,
          particles: {
            number: { value: 35, density: { enable: true, area: 900 } },
            color: { value: ['#5FB3CF', '#A38FDB', '#7BC4A0'] },
            links: { enable: true, color: '#5FB3CF', opacity: 0.12, width: 1 },
            move: { enable: true, speed: 0.6, outModes: { default: 'out' } },
            opacity: { value: 0.5 },
            size: { value: { min: 1, max: 3 } },
            shape: { type: 'circle' }
          },
          interactivity: {
            events: { onHover: { enable: true, mode: 'repulse' }, resize: true },
            modes: { repulse: { distance: 100, duration: 0.4 } }
          },
          detectRetina: true
        });
      } catch (error) {
        // Decorative effect only; safe to ignore initialization failures.
      }
    };

    initParticles();

    return () => {
      isMounted = false;
      tsParticles.dom().forEach((instance) => {
        if (instance.id === 'tsparticles') {
          instance.destroy();
        }
      });
    };
  }, []);

  return (
    <header className="web3-header py-5 position-relative">
      {/* Particles container (absolute background) */}
      <div id="tsparticles" className="particles-bg" aria-hidden="true" />

      <div className="container px-5 position-relative">
        <div className="row gx-5 align-items-center justify-content-center">
          <div className="col-12 text-center">
            <div className="my-5 hero-content revealable" data-animate="fade-up">
              <h1 className="display-5 fw-bolder mb-3">Automate Your Twitter Workflow with X Bot DropXpert</h1>
              <p className="lead fw-normal mb-4">Supercharge your Twitter presence with AI-powered engagement, targeted lead generation, and automated audience growth. Stop the manual grind and start building meaningful connections.</p>

              <div className="typed-line mb-4">
                <span className="typed-text">{typedText}</span>
                <span className="typed-cursor">|</span>
              </div>

              <div className="d-grid gap-3 d-sm-flex justify-content-sm-center">
                <a className="btn btn-web3-primary btn-lg px-4 me-sm-3" href="#features">Explore Features</a>
                <a className="btn btn-web3-secondary btn-lg px-4" href="https://chromewebstore.google.com/detail/x-bot-dropxpert/pedcbglgoilbgkndbmooahkpiplfgcad" target="_blank" rel="noreferrer">Chrome Web Store</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
