import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import EvilEye from './EvilEye';
import './EnterGate.css';

/**
 * EnterGate — a full-screen "Click to Enter" intro. The background is the
 * reactbits "Evil Eye" WebGL shader. On click it plays a heavy GSAP reveal
 * that zooms into the eye (scale up + fade + blur) to expose the real site.
 */
const EnterGate = ({ onEnter, name = 'FAIZI', subtitle = 'Web3 Developer' }) => {
  const rootRef = useRef(null);
  const contentRef = useRef(null);
  const eyeRef = useRef(null);
  const flashRef = useRef(null);
  const doneRef = useRef(false);

  // Entrance animation on mount.
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !contentRef.current) return;
    gsap.fromTo(
      contentRef.current.children,
      { y: 26, opacity: 0, filter: 'blur(8px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  const handleEnter = () => {
    if (doneRef.current) return;
    doneRef.current = true;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      onEnter?.();
      return;
    }

    const tl = gsap.timeline({ onComplete: () => onEnter?.() });

    tl.to(contentRef.current, { y: -40, opacity: 0, filter: 'blur(8px)', duration: 0.4, ease: 'power3.in' });

    if (flashRef.current) {
      tl.to(flashRef.current, { opacity: 0.9, duration: 0.1, ease: 'power2.out' }, '-=0.12')
        .to(flashRef.current, { opacity: 0, duration: 0.4, ease: 'power2.in' });
    }

    // Zoom into the eye, then fade the whole gate out.
    tl.to(eyeRef.current, { scale: 2.6, duration: 1.0, ease: 'power3.inOut' }, '-=0.5')
      .to(rootRef.current, { opacity: 0, duration: 0.5, ease: 'power2.in' }, '-=0.5');
  };

  return (
    <div
      className="enter-gate"
      ref={rootRef}
      onClick={handleEnter}
      role="button"
      tabIndex={0}
      aria-label="Click to enter site"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleEnter();
      }}
    >
      <div className="enter-gate__eye" ref={eyeRef} aria-hidden="true">
        <EvilEye eyeColor="#FF6F37" intensity={1.6} glowIntensity={0.4} scale={0.85} />
      </div>

      <div className="enter-gate__grid" aria-hidden="true" />

      <div className="enter-gate__content" ref={contentRef}>
        <span className="enter-gate__kicker">PORTFOLIO // 2026</span>
        <h1 className="enter-gate__name enter-gate__glitch" data-text={name}>
          {name}
          <span className="enter-gate__caret" aria-hidden="true" />
        </h1>
        <p className="enter-gate__subtitle enter-gate__glitch enter-gate__glitch--sub" data-text={subtitle}>
          {subtitle}
        </p>

        <button className="enter-gate__btn btn" type="button" aria-label="Enter">
          <strong>CLICK TO ENTER</strong>
          <div className="container-stars">
            <div className="stars" />
          </div>
          <div className="glow">
            <div className="circle" />
            <div className="circle" />
          </div>
        </button>

        <span className="enter-gate__hint">press anywhere</span>
      </div>

      <span className="enter-gate__flash" ref={flashRef} aria-hidden="true" />
    </div>
  );
};

export default EnterGate;
