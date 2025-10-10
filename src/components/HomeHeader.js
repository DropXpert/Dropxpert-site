import React, { useEffect, useRef, useState } from 'react';

const HomeHeader = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const phrases = useRef([
    'Full‑stack engineering',
    'AI automations',
    'Web3 tooling',
    'Cloud‑native apps'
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
          setPhraseIndex((i) => (i + 1) % phrases.current.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [typedText, deleting, phraseIndex]);

  // Optional: particles also on homepage
  useEffect(() => {
    const initParticles = async () => {
      try {
        if (window.tsParticles && !document.getElementById('tsparticles-home')) {
          await window.tsParticles.load({
            id: 'tsparticles-home',
            options: {
              background: { color: 'transparent' },
              fpsLimit: 60,
              particles: {
                number: { value: 45, density: { enable: true, area: 800 } },
                color: { value: ['#80DFFF', '#BF80FF', '#80FFBF'] },
                links: { enable: true, color: '#BF80FF', opacity: 0.18, width: 1 },
                move: { enable: true, speed: 0.7, outModes: { default: 'out' } },
                opacity: { value: 0.5 },
                size: { value: { min: 1, max: 3 } },
                shape: { type: 'circle' }
              },
              interactivity: {
                events: { onHover: { enable: true, mode: 'repulse' }, resize: true },
                modes: { repulse: { distance: 100, duration: 0.4 } }
              },
              detectRetina: true
            }
          });
        }
      } catch (e) {}
    };
    initParticles();
  }, []);

  return (
    <header className="web3-header py-5 position-relative">
      <div id="tsparticles-home" className="particles-bg" aria-hidden="true" />
      <div className="container px-5 position-relative">
        <div className="row gx-5 align-items-center justify-content-center">
          <div className="col-12 text-center">
            <div className="my-5 hero-content revealable" data-animate="fade-up">
              <h1 className="display-5 fw-bolder mb-3">DropXpert — Building slick, fast, modern apps</h1>
              <p className="lead fw-normal mb-4">I craft products that blend AI, automation and Web3. Here are some things I’m working on.</p>
              <div className="typed-line mb-4">
                <span className="typed-text">{typedText}</span>
                <span className="typed-cursor">|</span>
              </div>
              <div className="d-grid gap-3 d-sm-flex justify-content-sm-center">
                <a className="btn btn-web3-primary btn-lg px-4 me-sm-3" href="#projects">View Projects</a>
                <a className="btn btn-web3-secondary btn-lg px-4" href="/xbot">Explore X Bot</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HomeHeader;
