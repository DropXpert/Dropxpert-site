import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import './HolographicProfileCard.css';

const HolographicProfileCard = ({
  image,
  imageAlt = 'Faizi',
  onOpenResume,
}) => {
  const cardRef = useRef(null);
  const [flipped, setFlipped] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, 1], [11, -11]);
  const rotateY = useTransform(smoothX, [0, 1], [-12, 12]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const handleCardSurfaceClick = (e) => {
    if (e.target?.closest?.('a, button')) return;
    setFlipped((prev) => !prev);
  };

  return (
    <div className="holo-stage" data-cursor="card" data-cursor-label={flipped ? 'FRONT' : 'FLIP'}>
      <div className="holo-stage__orbit holo-stage__orbit--a" aria-hidden="true" />
      <div className="holo-stage__orbit holo-stage__orbit--b" aria-hidden="true" />

      <motion.div
        ref={cardRef}
        className="holo-card-perspective"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          className={`holo-card${flipped ? ' is-flipped' : ''}`}
          onClick={handleCardSurfaceClick}
        >
          {/* Front Face */}
          <div className="holo-card__face holo-card__face--front">
            <motion.div
              className="holo-card__glare"
              style={{
                background: useTransform(
                  [glareX, glareY],
                  ([gx, gy]) =>
                    `radial-gradient(320px circle at ${gx} ${gy}, rgba(103, 232, 249, 0.24), rgba(167, 139, 250, 0.1) 42%, transparent 72%)`
                ),
              }}
              aria-hidden="true"
            />
            <div className="holo-card__foil" aria-hidden="true" />

            <div className="holo-card__topbar">
              <span className="holo-card__badge">
                <i className="holo-card__dot" />
                ONLINE · IN
              </span>
              <span className="holo-card__serial">ID // 001</span>
            </div>

            <div className="holo-card__avatar-frame">
              <div className="holo-card__avatar-glow" aria-hidden="true" />
              <img src={image} alt={imageAlt} className="holo-card__avatar" />
              <div className="holo-card__scan" aria-hidden="true" />
            </div>

            <div className="holo-card__meta">
              <div className="holo-card__identity">
                <strong>Faizi</strong>
                <span>@faizionweb3</span>
              </div>
              <span className="holo-card__pill">21 · Solo Builder</span>
            </div>

            <div className="holo-card__footer-hud">
              <span>Authidex · Xcrowhub · SG</span>
              <button
                type="button"
                className="holo-card__flip-btn"
                onClick={() => setFlipped(true)}
                aria-label="Toggle Faizi profile card details"
                aria-pressed={flipped}
              >
                Flip ↻
              </button>
            </div>
          </div>

          {/* Back Face */}
          <div className="holo-card__face holo-card__face--back">
            <div className="holo-card__back-grid" aria-hidden="true" />
            <div className="holo-card__topbar">
              <span className="holo-card__badge">PROFILE TELEMETRY</span>
              <button
                type="button"
                className="holo-card__flip-btn"
                onClick={() => setFlipped(false)}
                aria-label="Show profile card front"
              >
                Front ↺
              </button>
            </div>

            <div className="holo-card__back-body">
              <h3 className="holo-card__back-title">End-to-End Execution</h3>
              <p className="holo-card__back-desc">
                One operator from architecture to distribution: full-stack web apps, Telegram bots &amp; Mini Apps,
                AI automation, and zero-to-one growth.
              </p>

              <div className="holo-card__telemetry-list">
                <div>
                  <span>Traction</span>
                  <strong>0 → 1,000 in 2 wks</strong>
                </div>
                <div>
                  <span>Speciality</span>
                  <strong>TG Bots &amp; Web3</strong>
                </div>
                <div>
                  <span>Base</span>
                  <strong>India · Remote</strong>
                </div>
              </div>
            </div>

            <div className="holo-card__back-actions" onClick={(e) => e.stopPropagation()}>
              <a className="holo-card__action holo-card__action--primary" href="#contact">
                Let&apos;s talk →
              </a>
              {onOpenResume ? (
                <button
                  type="button"
                  className="holo-card__action holo-card__action--ghost"
                  onClick={onOpenResume}
                >
                  Resume
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HolographicProfileCard;
