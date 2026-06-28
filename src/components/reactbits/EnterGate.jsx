import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './EnterGate.css';

const PANELS = 6;

/**
 * EnterGate — a full-screen "Click to Enter" intro. On click it plays a heavy
 * GSAP reveal: the centered content lifts away, a flash fires, and the screen
 * splits into panels that slide up to expose the real site underneath.
 */
const EnterGate = ({ onEnter, name = 'FAIZI', subtitle = 'Founder · Developer · Web3 Builder' }) => {
  const rootRef = useRef(null);
  const contentRef = useRef(null);
  const panelsRef = useRef([]);
  const flashRef = useRef(null);
  const doneRef = useRef(false);

  // Entrance animation on mount.
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !contentRef.current) return;
    gsap.fromTo(
      contentRef.current.children,
      { y: 26, opacity: 0, filter: 'blur(8px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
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

    tl.to(contentRef.current, { y: -50, opacity: 0, filter: 'blur(6px)', duration: 0.45, ease: 'power3.in' });

    if (flashRef.current) {
      tl.to(flashRef.current, { opacity: 0.85, duration: 0.1, ease: 'power2.out' }, '-=0.15')
        .to(flashRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in' });
    }

    tl.to(
      panelsRef.current,
      {
        yPercent: -100,
        duration: 0.85,
        ease: 'power4.inOut',
        stagger: { each: 0.07, from: 'center' },
      },
      '-=0.45'
    );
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
      <div className="enter-gate__panels" aria-hidden="true">
        {Array.from({ length: PANELS }).map((_, i) => (
          <span
            key={i}
            className="enter-gate__panel"
            ref={(el) => {
              panelsRef.current[i] = el;
            }}
          />
        ))}
      </div>

      <div className="enter-gate__grid" aria-hidden="true" />

      <div className="enter-gate__content" ref={contentRef}>
        <span className="enter-gate__kicker">PORTFOLIO // 2026</span>
        <h1 className="enter-gate__name">
          {name}
          <span className="enter-gate__caret" aria-hidden="true" />
        </h1>
        <p className="enter-gate__subtitle">{subtitle}</p>

        <button className="enter-gate__btn" type="button" aria-label="Enter">
          <span className="enter-gate__btn-ring" aria-hidden="true" />
          <span className="enter-gate__btn-label">Click to Enter</span>
        </button>

        <span className="enter-gate__hint">press anywhere</span>
      </div>

      <span className="enter-gate__flash" ref={flashRef} aria-hidden="true" />
    </div>
  );
};

export default EnterGate;
