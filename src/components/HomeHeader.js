import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadFull } from 'tsparticles';
import { tsParticles } from 'tsparticles-engine';

const HomeHeader = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const phrases = useRef([
    'Web3 automation & AI',
    'Automation tools for growth',
    'Community & social management',
    'Cloud-native, production-ready'
  ]);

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
          setPhraseIndex((index) => (index + 1) % phrases.current.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, deleting, phraseIndex]);

  useEffect(() => {
    let isMounted = true;

    const initParticles = async () => {
      try {
        await loadFull(tsParticles);
        if (!isMounted) {
          return;
        }

        const existingInstance = tsParticles.dom().find((item) => item.id === 'tsparticles-home');
        if (existingInstance) {
          existingInstance.play();
          return;
        }

        await tsParticles.load('tsparticles-home', {
          background: { color: 'transparent' },
          fpsLimit: 60,
          particles: {
            number: { value: 30, density: { enable: true, area: 900 } },
            color: { value: ['#5FB3CF', '#A38FDB', '#7BC4A0'] },
            links: { enable: true, color: '#A38FDB', opacity: 0.1, width: 1 },
            move: { enable: true, speed: 0.5, outModes: { default: 'out' } },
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
        // Particles are decorative; ignore initialization failures.
      }
    };

    initParticles();

    return () => {
      isMounted = false;
      tsParticles.dom().forEach((instance) => {
        if (instance.id === 'tsparticles-home') {
          instance.destroy();
        }
      });
    };
  }, []);

  return (
    <header className="web3-header py-5 position-relative">
      <div id="tsparticles-home" className="particles-bg" aria-hidden="true" />
      <div className="container px-5 position-relative">
        <div className="row gx-5 align-items-center justify-content-center">
          <div className="col-12 text-center">
            <div className="my-5 hero-content revealable" data-animate="fade-up">
              <h1 className="display-5 fw-bolder mb-3">Faizi - DropXpert</h1>
              <p className="lead fw-normal mb-4">
                Web3 specialist building AI and automation tools, managing communities, and helping projects grow professionally.
              </p>
              <div className="typed-line mb-4">
                <span className="typed-text">{typedText}</span>
                <span className="typed-cursor">|</span>
              </div>
              <div className="d-grid gap-3 d-sm-flex justify-content-sm-center">
                <a className="btn btn-web3-primary btn-lg px-4 me-sm-3" href="#projects">View Projects</a>
                <Link className="btn btn-web3-secondary btn-lg px-4" to="/xbot">
                  Explore X Bot
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HomeHeader;
