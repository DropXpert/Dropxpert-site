import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './IntroCurtain.css';

const IntroCurtain = ({ onComplete }) => {
  const rootRef = useRef(null);
  const topHalfRef = useRef(null);
  const bottomHalfRef = useRef(null);
  const centerRef = useRef(null);
  const barRef = useRef(null);
  const [pct, setPct] = useState(0);
  const dismissedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (reduced) {
      onCompleteRef.current?.();
      return undefined;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        if (!dismissedRef.current) {
          dismissedRef.current = true;
          onCompleteRef.current?.();
        }
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 0.72,
      ease: 'power2.inOut',
      onUpdate: () => setPct(Math.round(counter.val)),
    });

    if (barRef.current) {
      tl.to(barRef.current, { scaleX: 1, duration: 0.72, ease: 'power3.inOut' }, 0);
    }

    tl.to(centerRef.current, {
      opacity: 0,
      y: -14,
      filter: 'blur(8px)',
      duration: 0.24,
      ease: 'power2.in',
    });

    tl.to(
      topHalfRef.current,
      { yPercent: -102, duration: 0.56, ease: 'expo.inOut' },
      '-=0.06'
    ).to(
      bottomHalfRef.current,
      { yPercent: 102, duration: 0.56, ease: 'expo.inOut' },
      '<'
    );

    return () => {
      tl.kill();
    };
  }, []);

  const skip = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.out',
      onComplete: () => onCompleteRef.current?.(),
    });
  };

  return (
    <div
      ref={rootRef}
      className="intro-curtain"
      role="status"
      aria-label="Loading portfolio"
      onClick={skip}
    >
      <div className="intro-curtain__half intro-curtain__half--top" ref={topHalfRef} />
      <div className="intro-curtain__half intro-curtain__half--bottom" ref={bottomHalfRef} />

      <div className="intro-curtain__core" ref={centerRef}>
        <div className="intro-curtain__meta">
          <span>FAIZI.SYS</span>
          <span>{String(pct).padStart(3, '0')}%</span>
        </div>
        <div className="intro-curtain__brand">FAIZI</div>
        <div className="intro-curtain__track">
          <span className="intro-curtain__fill" ref={barRef} />
        </div>
        <span className="intro-curtain__hint">Click anywhere to skip</span>
      </div>
    </div>
  );
};

export default IntroCurtain;
