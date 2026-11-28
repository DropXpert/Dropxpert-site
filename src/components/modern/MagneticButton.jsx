import { useRef, useState } from 'react';
import './MagneticButton.css';

const MagneticButton = ({
  children,
  href,
  onClick,
  variant = 'primary',
  external = false,
  className = '',
  cursorLabel = '',
  type = 'button',
}) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [spot, setSpot] = useState({ x: '50%', y: '50%' });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dx = (x - rect.width / 2) * 0.22;
    const dy = (y - rect.height / 2) * 0.28;
    setOffset({ x: dx, y: dy });
    setSpot({ x: `${x}px`, y: `${y}px` });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const sharedProps = {
    ref,
    className: `mag-btn mag-btn--${variant} ${className}`.trim(),
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    style: {
      transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      '--spot-x': spot.x,
      '--spot-y': spot.y,
    },
    'data-cursor': 'link',
    ...(cursorLabel ? { 'data-cursor-label': cursorLabel } : {}),
  };

  const inner = (
    <>
      <span className="mag-btn__shine" aria-hidden="true" />
      <span className="mag-btn__border" aria-hidden="true" />
      <span className="mag-btn__inner">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        {...sharedProps}
        href={href}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button {...sharedProps} type={type} onClick={onClick}>
      {inner}
    </button>
  );
};

export default MagneticButton;
