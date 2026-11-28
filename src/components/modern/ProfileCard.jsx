import { useRef, useState } from 'react';
import './ProfileCard.css';

const ProfileCard = ({ image, imageAlt = 'Faizi', onOpenResume }) => {
  const cardRef = useRef(null);
  const [flipped, setFlipped] = useState(false);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--rx', `${(-ny * 7).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(nx * 8).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const handleSurfaceClick = (e) => {
    if (e.target?.closest?.('a, button')) return;
    setFlipped((prev) => !prev);
  };

  return (
    <div
      className="studio-card-wrap"
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={`studio-card${flipped ? ' is-flipped' : ''}`} onClick={handleSurfaceClick}>
        <div className="studio-card__face studio-card__face--front">
          <div className="studio-card__media">
            <img src={image} alt={imageAlt} />
          </div>

          <div className="studio-card__caption">
            <div className="studio-card__who">
              <strong>Faizi</strong>
              <span>@faizionweb3 · India</span>
            </div>
            <button
              type="button"
              className="studio-card__toggle"
              onClick={() => setFlipped(true)}
              aria-label="Toggle Faizi profile card details"
              aria-pressed={flipped}
            >
              Notes ↻
            </button>
          </div>
        </div>

        <div className="studio-card__face studio-card__face--back">
          <div className="studio-card__back-top">
            <span className="studio-card__label">About</span>
            <button
              type="button"
              className="studio-card__toggle"
              onClick={() => setFlipped(false)}
              aria-label="Show profile card front"
            >
              Photo ↺
            </button>
          </div>

          <div className="studio-card__back-copy">
            <h3>Builder &amp; Operator</h3>
            <p>
              21, based in India. I ship full-stack web apps, Telegram bots, Mini Apps, and AI workflows—handling
              everything from code to distribution.
            </p>
            <dl className="studio-card__facts">
              <div>
                <dt>Focus</dt>
                <dd>Telegram Bots, AI, Web3</dd>
              </div>
              <div>
                <dt>Peak Sprint</dt>
                <dd>0 → 1,000 users in 2 wks</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>Open to roles &amp; builds</dd>
              </div>
            </dl>
          </div>

          <div className="studio-card__actions">
            <a href="#contact" className="studio-card__btn studio-card__btn--primary">
              Get in touch
            </a>
            {onOpenResume ? (
              <button type="button" className="studio-card__btn studio-card__btn--ghost" onClick={onOpenResume}>
                Resume
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
