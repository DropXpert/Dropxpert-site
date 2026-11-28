import { useState } from 'react';
import { motion } from 'motion/react';
import MagneticButton from './MagneticButton';
import './ProjectShowcase.css';

const AuthidexPreview = () => {
  const [mode, setMode] = useState('verified');
  const metrics =
    mode === 'verified'
      ? [
          { label: 'Audience Authenticity', val: 96, color: '#67e8f9' },
          { label: 'Product Action Fit', val: 92, color: '#818cf8' },
          { label: 'Bot Noise Filter', val: 99, color: '#34d399' },
        ]
      : [
          { label: 'Audience Authenticity', val: 31, color: '#f87171' },
          { label: 'Product Action Fit', val: 24, color: '#fb923c' },
          { label: 'Bot Noise Filter', val: 18, color: '#fbbf24' },
        ];

  return (
    <div className="proj-sim">
      <div className="proj-sim__bar">
        <span className="proj-sim__label">CREATOR SCREENING ENGINE</span>
        <div className="proj-sim__toggle">
          <button
            type="button"
            className={mode === 'verified' ? 'is-active' : ''}
            onClick={() => setMode('verified')}
          >
            Vetted Creator
          </button>
          <button
            type="button"
            className={mode === 'flagged' ? 'is-active' : ''}
            onClick={() => setMode('flagged')}
          >
            Inflated Reach
          </button>
        </div>
      </div>

      <div className="proj-sim__card">
        <div className="proj-sim__profile">
          <span className="proj-sim__handle">
            {mode === 'verified' ? '@alpha_builder' : '@farm_signal_bot'}
          </span>
          <span className={`proj-sim__verdict ${mode === 'verified' ? 'is-pass' : 'is-warn'}`}>
            {mode === 'verified' ? 'APPROVED FOR CAMPAIGN' : 'BUDGET BLOCKED'}
          </span>
        </div>

        <div className="proj-sim__meters">
          {metrics.map((m) => (
            <div key={m.label} className="proj-sim__meter">
              <div className="proj-sim__meter-head">
                <span>{m.label}</span>
                <strong>{m.val}%</strong>
              </div>
              <div className="proj-sim__track">
                <motion.span
                  className="proj-sim__fill"
                  animate={{ width: `${m.val}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ background: m.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const XcrowhubPreview = ({ logo }) => {
  const [step, setStep] = useState(1);
  const stages = [
    { id: 0, label: '01. Lock Collateral', desc: 'Buyer deposits USDT into escrow vault' },
    { id: 1, label: '02. Mutual Verify', desc: 'Both parties confirm deal delivery conditions' },
    { id: 2, label: '03. Atomic Release', desc: 'Protected settlement completed with zero scam risk' },
  ];

  return (
    <div className="proj-sim">
      <div className="proj-sim__bar">
        <span className="proj-sim__label">P2P ESCROW STATE MACHINE</span>
        <span className="proj-sim__status-pill">PROTECTED DEAL</span>
      </div>

      <div className="proj-sim__escrow-stages">
        {stages.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            className={`proj-sim__stage${step === idx ? ' is-active' : ''}${idx < step ? ' is-done' : ''}`}
            onClick={() => setStep(idx)}
          >
            <div className="proj-sim__stage-top">
              <strong>{st.label}</strong>
              <span>{idx <= step ? 'ACTIVE' : 'PENDING'}</span>
            </div>
            <p>{st.desc}</p>
          </button>
        ))}
      </div>

      <div className="proj-sim__escrow-foot">
        {logo ? <img src={logo} alt="" className="proj-sim__mini-logo" /> : null}
        <span>Funds remain locked until mutual deal sign-off</span>
      </div>
    </div>
  );
};

const SphericalPreview = () => {
  const [selectedRank, setSelectedRank] = useState(0);
  const creators = [
    { rank: '#01', name: 'kaito.eth', score: '98.4 pts', payout: 'Tier S · Verified' },
    { rank: '#02', name: 'aura_builds', score: '94.1 pts', payout: 'Tier A · Verified' },
    { rank: '#03', name: 'onchain_dev', score: '89.7 pts', payout: 'Tier A · Verified' },
  ];

  return (
    <div className="proj-sim">
      <div className="proj-sim__bar">
        <span className="proj-sim__label">TELEGRAM MINI APP · SOF RANKING</span>
        <span className="proj-sim__status-pill proj-sim__status-pill--violet">LIVE POOL</span>
      </div>

      <div className="proj-sim__rows">
        {creators.map((c, idx) => (
          <button
            key={c.rank}
            type="button"
            className={`proj-sim__leader${selectedRank === idx ? ' is-active' : ''}`}
            onClick={() => setSelectedRank(idx)}
          >
            <span className="proj-sim__rank">{c.rank}</span>
            <span className="proj-sim__cname">{c.name}</span>
            <span className="proj-sim__cmeta">{c.score}</span>
            <span className="proj-sim__cpay">{c.payout}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const renderPreview = (project) => {
  if (project.id === 'authidex') return <AuthidexPreview />;
  if (project.id === 'xcrowhub') return <XcrowhubPreview logo={project.logo} />;
  return <SphericalPreview />;
};

const ProjectShowcase = ({ projects = [] }) => {
  const handlePointerMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="proj-stack">
      {projects.map((project, index) => (
        <motion.section
          key={project.id}
          id={project.id}
          className={`proj-panel proj-panel--${project.accent || 'cyan'}`}
          onPointerMove={handlePointerMove}
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="proj-panel__ambient" aria-hidden="true" />

          <div className="proj-panel__content">
            <div className="proj-panel__meta">
              <span className="proj-panel__num">0{index + 1}</span>
              <span className="proj-panel__role">{project.role}</span>
              <span className="proj-panel__domain">{project.url}</span>
            </div>

            <div className="proj-panel__title-row">
              {project.logo ? (
                <img className="proj-panel__logo" src={project.logo} alt={`${project.name} logo`} />
              ) : (
                <div className="proj-panel__logo proj-panel__logo--glyph">{project.name.charAt(0)}</div>
              )}
              <div>
                <h3 className="proj-panel__name">{project.name}</h3>
                <p className="proj-panel__tagline">{project.tagline}</p>
              </div>
            </div>

            <p className="proj-panel__desc">{project.description}</p>

            <ul className="proj-panel__features">
              {project.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>

            <p className="proj-panel__role-copy">
              <strong>My role:</strong> {project.contribution}
            </p>

            <div className="proj-panel__cta-row">
              <MagneticButton href={project.href} variant="ghost" external cursorLabel="VISIT">
                <span>Visit {project.url}</span>
                <span aria-hidden="true">↗</span>
              </MagneticButton>
            </div>
          </div>

          <div className="proj-panel__visual" data-cursor="card">
            {renderPreview(project)}
          </div>
        </motion.section>
      ))}
    </div>
  );
};

export default ProjectShowcase;
