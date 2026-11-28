import { useEffect, useRef, useState } from 'react';
import './AmbientCursor.css';

const AmbientCursor = () => {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState('default');

  useEffect(() => {
    const fine = window.matchMedia?.('(pointer: fine)')?.matches ?? false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (!fine || reduced) return undefined;

    setEnabled(true);

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    const glow = { x: pos.x, y: pos.y };
    let visible = false;
    let rafId = 0;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        if (ringRef.current) ringRef.current.style.opacity = '1';
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (glowRef.current) glowRef.current.style.opacity = '1';
      }

      const target = e.target?.closest?.('[data-cursor], a, button');
      if (target) {
        const custom = target.getAttribute('data-cursor') || '';
        const text = target.getAttribute('data-cursor-label') || '';
        setMode(custom || 'interactive');
        setLabel(text);
      } else {
        setMode('default');
        setLabel('');
      }
    };

    const onLeave = () => {
      visible = false;
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (glowRef.current) glowRef.current.style.opacity = '0';
    };

    const onDown = () => setMode((prev) => (prev === 'pressed' ? prev : 'pressed'));
    const onUp = () => setMode('default');

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      glow.x += (pos.x - glow.x) * 0.08;
      glow.y += (pos.y - glow.y) * 0.08;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glow.x}px, ${glow.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="ambient-cursor" aria-hidden="true">
      <div className="ambient-cursor__glow" ref={glowRef} />
      <div
        className={`ambient-cursor__ring is-${mode}${label ? ' has-label' : ''}`}
        ref={ringRef}
      >
        {label ? <span>{label}</span> : null}
      </div>
      <div className={`ambient-cursor__dot is-${mode}`} ref={dotRef} />
    </div>
  );
};

export default AmbientCursor;
