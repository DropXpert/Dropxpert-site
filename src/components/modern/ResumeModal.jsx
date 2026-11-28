import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            className="resume-modal"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal__header">
              <div>
                <span className="resume-modal__kicker">CURRICULUM VITAE · 2026</span>
                <h3 id="resume-modal-title" className="resume-modal__name">
                  Faizi — Growth Manager, AI &amp; Web3 Builder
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
                  <span>Users grown solo</span>
                </div>
                <div>
                  <strong>2 Weeks</strong>
                  <span>Launch to 1k traction</span>
                </div>
                <div>
                  <strong>3</strong>
                  <span>Products shipped</span>
                </div>
              </div>

              <section className="resume-modal__sec">
                <h4>Experience &amp; Products</h4>
                <div className="resume-modal__item">
                  <div className="resume-modal__item-top">
                    <strong>Authidex — Founder</strong>
                    <span>2025 — Present</span>
                  </div>
                  <p>
                    Built and launched a creator-vetting and X-native Web3 campaign platform end-to-end solo:
                    product, React frontend, backend APIs, social strategy, and growth. Scaled 0 → 1,000 users in 2 weeks.
                  </p>
                </div>

                <div className="resume-modal__item">
                  <div className="resume-modal__item-top">
                    <strong>Xcrowhub — Founder</strong>
                    <span>2025 — Present</span>
                  </div>
                  <p>
                    Founded a protected crypto P2P deal platform with escrow mechanics, Telegram integrations, and
                    user trust flows to reduce peer-to-peer deal risk.
                  </p>
                </div>

                <div className="resume-modal__item">
                  <div className="resume-modal__item-top">
                    <strong>Spherical Guild — Head Developer</strong>
                    <span>2025 — Present</span>
                  </div>
                  <p>
                    Leading frontend architecture, Telegram Mini App submission workflows, SOF creator ranking
                    interfaces, and production releases for Web3 brand campaigns.
                  </p>
                </div>
              </section>

              <section className="resume-modal__sec">
                <h4>Core Stack &amp; Focus</h4>
                <div className="resume-modal__tags">
                  {[
                    'Growth Strategy',
                    'Community Ops',
                    'AI Automation',
                    'Telegram Bots & Mini Apps',
                    'React / Node.js',
                    'Solidity / Web3',
                    'Creator Campaigns',
                    'Launch Execution',
                  ].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default ResumeModal;
