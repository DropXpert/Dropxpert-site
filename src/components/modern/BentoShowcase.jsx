import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import './BentoShowcase.css';

const SmoothMetric = ({ target, suffix = '' }) => {
  const [val, setVal] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const startVal = currentRef.current;
    if (startVal === target) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (reduced) {
      currentRef.current = target;
      setVal(target);
      return undefined;
    }

    const duration = 420;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(startVal + (target - startVal) * eased);
      currentRef.current = next;
      setVal(next);
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return (
    <>
      {val.toLocaleString('en-US')}
      {suffix}
    </>
  );
};

const BOT_TABS = [
  {
    id: 'bot',
    label: 'Bot Flow',
    title: 'Automated Webhook & Command Engine',
    steps: [
      { code: '/verify', state: 'X Handle + Wallet Sig', latency: '42ms' },
      { code: 'SCREEN', state: 'Credibility & Bot Filter', latency: '118ms' },
      { code: 'DISPATCH', state: 'Campaign Pool Allocation', latency: '19ms' },
    ],
  },
  {
    id: 'miniapp',
    label: 'Mini App',
    title: 'Telegram WebApp Submission Pipeline',
    steps: [
      { code: 'INIT_DATA', state: 'HMAC Auth Validated', latency: '11ms' },
      { code: 'SUBMIT', state: 'Creator Proof Indexed', latency: '64ms' },
      { code: 'SOF_RANK', state: 'Leaderboard Score Synced', latency: '38ms' },
    ],
  },
  {
    id: 'ai',
    label: 'AI Ops',
    title: 'AI Growth & Community Automation',
    steps: [
      { code: 'INGEST', state: 'Signal & Engagement Feed', latency: '85ms' },
      { code: 'SCORE', state: 'Quality Classifier Pass', latency: '142ms' },
      { code: 'NOTIFY', state: 'Instant TG Alert Routed', latency: '24ms' },
    ],
  },
];

const GROWTH_POINTS = [
  { day: 'Day 01', users: 48, note: 'Cold launch on X & TG' },
  { day: 'Day 07', users: 430, note: 'Creator loops kicked in' },
  { day: 'Day 14', users: 1000, note: '1,000+ users, 100% solo' },
];

const CAPABILITY_CHIPS = [
  'React 19',
  'Node.js',
  'Telegram Bot API',
  'Telegram Mini Apps',
  'AI Automation',
  'Solidity & Web3',
  'Escrow UX',
  'X Growth Ops',
  'Creator Funnels',
  'Product Design',
];

const handleGlowMove = (e) => {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

const BentoShowcase = () => {
  const [activeBotTab, setActiveBotTab] = useState(BOT_TABS[0].id);
  const [activeMilestone, setActiveMilestone] = useState(2);

  const currentBot = BOT_TABS.find((t) => t.id === activeBotTab) || BOT_TABS[0];
  const currentMilestone = GROWTH_POINTS[activeMilestone] || GROWTH_POINTS[2];

  return (
    <div className="bento-grid">
      {/* Tile 1: Founder DNA */}
      <motion.article
        className="bento-card bento-card--span7"
        onPointerMove={handleGlowMove}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        data-cursor="card"
      >
        <div className="bento-card__top">
          <span className="bento-card__index">01 // OPERATOR LOOP</span>
          <span className="bento-card__tag">21 · India · Remote</span>
        </div>

        <h3 className="bento-card__title">
          Started in Web3 communities. Learned to engineer the entire loop solo.
        </h3>

        <p className="bento-card__copy">
          I began as a growth manager, community operator, and moderator across Web3 teams—seeing firsthand why
          products stall when engineering and distribution are disconnected. Instead of waiting for a co-founder or
          agency, I mastered full-stack execution: product, UI, APIs, Telegram systems, content, and acquisition.
        </p>

        <div className="bento-loop">
          {['01 Strategy', '02 Engineering', '03 Bot Systems', '04 Distribution'].map((phase) => (
            <span key={phase} className="bento-loop__pill">
              {phase}
            </span>
          ))}
        </div>
      </motion.article>

      {/* Tile 2: Interactive Telegram & AI Terminal */}
      <motion.article
        className="bento-card bento-card--span5"
        onPointerMove={handleGlowMove}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        data-cursor="card"
      >
        <div className="bento-card__top">
          <span className="bento-card__index">02 // SPECIALITY</span>
          <span className="bento-card__live">
            <i /> LIVE PIPELINE
          </span>
        </div>

        <h3 className="bento-card__title">Telegram Bots &amp; AI Systems</h3>

        <div className="bento-tabs" role="tablist" aria-label="Telegram architecture modes">
          {BOT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeBotTab === tab.id}
              className={`bento-tab${activeBotTab === tab.id ? ' is-active' : ''}`}
              onClick={() => setActiveBotTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bento-terminal">
          <div className="bento-terminal__head">{currentBot.title}</div>
          <div className="bento-terminal__rows">
            {currentBot.steps.map((step, idx) => (
              <motion.div
                key={`${currentBot.id}-${step.code}`}
                className="bento-terminal__row"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.06 }}
              >
                <span className="bento-terminal__code">{step.code}</span>
                <span className="bento-terminal__state">{step.state}</span>
                <span className="bento-terminal__ms">{step.latency}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.article>

      {/* Tile 3: Animated Growth Trajectory */}
      <motion.article
        className="bento-card bento-card--span5"
        onPointerMove={handleGlowMove}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        data-cursor="card"
      >
        <div className="bento-card__top">
          <span className="bento-card__index">03 // TRACTION</span>
          <span className="bento-card__tag">Authidex Solo Sprint</span>
        </div>

        <div className="bento-metric-row">
          <div className="bento-metric-big">
            <SmoothMetric target={currentMilestone.users} suffix={activeMilestone === 2 ? '+' : ''} />
          </div>
          <div className="bento-metric-meta">
            <strong>{currentMilestone.day}</strong>
            <span>{currentMilestone.note}</span>
          </div>
        </div>

        <div className="bento-chart-wrap" aria-hidden="true">
          <svg viewBox="0 0 320 110" className="bento-chart">
            <defs>
              <linearGradient id="growthStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="60%" stopColor="#67e8f9" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
              <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(103, 232, 249, 0.28)" />
                <stop offset="100%" stopColor="rgba(103, 232, 249, 0)" />
              </linearGradient>
            </defs>
            <path
              d="M 10 96 C 85 92, 130 68, 175 52 C 225 34, 265 20, 310 12 L 310 105 L 10 105 Z"
              fill="url(#growthFill)"
            />
            <motion.path
              d="M 10 96 C 85 92, 130 68, 175 52 C 225 34, 265 20, 310 12"
              fill="none"
              stroke="url(#growthStroke)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle cx="10" cy="96" r="4" fill="#818cf8" />
            <circle cx="175" cy="52" r="4.5" fill="#67e8f9" />
            <circle cx="310" cy="12" r="5" fill="#34d399" />
          </svg>
        </div>

        <div className="bento-milestones">
          {GROWTH_POINTS.map((point, idx) => (
            <button
              key={point.day}
              type="button"
              className={`bento-milestone${activeMilestone === idx ? ' is-active' : ''}`}
              onClick={() => setActiveMilestone(idx)}
            >
              {point.day}
            </button>
          ))}
        </div>
      </motion.article>

      {/* Tile 4: Full-Stack & Execution Matrix */}
      <motion.article
        className="bento-card bento-card--span7"
        onPointerMove={handleGlowMove}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        data-cursor="card"
      >
        <div className="bento-card__top">
          <span className="bento-card__index">04 // CAPABILITIES</span>
          <span className="bento-card__tag">Full-Stack + Growth</span>
        </div>

        <h3 className="bento-card__title">
          Zero hand-offs between product code, bot automation, and campaign launch.
        </h3>

        <p className="bento-card__copy">
          From React interfaces and backend databases to creator screening, escrow mechanics, and Telegram Mini Apps—I
          ship cohesive products built to convert real users, not vanity impressions.
        </p>

        <div className="bento-chips">
          {CAPABILITY_CHIPS.map((chip) => (
            <span key={chip} className="bento-chip">
              {chip}
            </span>
          ))}
        </div>
      </motion.article>
    </div>
  );
};

export default BentoShowcase;
