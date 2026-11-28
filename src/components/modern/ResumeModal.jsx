import { useEffect } from 'react';
import './ResumeModal.css';

const ResumeModal = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="resume-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal__header">
          <div>
            <span className="resume-modal__kicker">Resume · Faizi</span>
            <h3 id="resume-modal-title" className="resume-modal__name">
              Faizi — Growth Manager, AI &amp; Full-Stack Builder
            </h3>
            <p className="resume-modal__sub">
              21 · India (Remote) · Telegram: @faiziweb3 · X: @faizionweb3
            </p>
          </div>
          <button
            type="button"
            className="resume-modal__close"
            onClick={onClose}
            aria-label="Close resume preview"
          >
            ✕
          </button>
        </div>

        <div className="resume-modal__body">
          <div className="resume-modal__stats">
            <div>
              <strong>1,000+</strong>
              <span>Users scaled solo (Authidex)</span>
            </div>
            <div>
              <strong>2 Weeks</strong>
              <span>Launch to 1k traction</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Past products shipped</span>
            </div>
          </div>

          <section className="resume-modal__sec">
            <h4>Past Ventures &amp; Experience (Archived / Sunset)</h4>
            <div className="resume-modal__item">
              <div className="resume-modal__item-top">
                <strong>Authidex — Founder</strong>
                <span>2025 · Sunset</span>
              </div>
              <p>
                Built and launched a Web3 creator-vetting and X campaign platform completely solo: product, React
                frontend, backend APIs, social channels, content, and growth. Scaled from 0 to 1,000 users in 2 weeks
                before sunsetting.
              </p>
            </div>

            <div className="resume-modal__item">
              <div className="resume-modal__item-top">
                <strong>Xcrowhub — Founder</strong>
                <span>2025 · Sunset</span>
              </div>
              <p>
                Built a protected crypto P2P deal platform with escrow mechanics, Telegram integrations, and user trust
                flows to reduce peer-to-peer deal risk prior to sunset.
              </p>
            </div>

            <div className="resume-modal__item">
              <div className="resume-modal__item-top">
                <strong>Spherical Guild — Head Developer</strong>
                <span>2025 · Sunset</span>
              </div>
              <p>
                Led frontend architecture, Telegram Mini App submission workflows, and SOF creator ranking interfaces
                for Web3 brand campaigns before the platform closed.
              </p>
            </div>
          </section>

          <section className="resume-modal__sec">
            <h4>Core Stack &amp; Focus</h4>
            <div className="resume-modal__tags">
              {[
                'Telegram Bots & Mini Apps',
                'AI Automation',
                'React / Node.js',
                'Growth Strategy',
                'Community Ops',
                'Solidity / Web3',
                'Creator Campaigns',
                'Launch Execution',
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
