import { motion } from 'motion/react';
import './CapabilitiesGrid.css';

const CAPABILITIES = [
  {
    title: 'Telegram Bots & Mini Apps',
    summary:
      'Custom Telegram bots, webhook backends, and embedded Mini Apps built for high-volume creator submissions, verification flows, and community automation.',
    tags: ['Bot API', 'Mini Apps', 'Webhooks', 'Auth Flows'],
  },
  {
    title: 'Full-Stack Web Engineering',
    summary:
      'Production React interfaces backed by Node.js APIs and databases. Built to ship fast without external agencies or hand-off bottlenecks.',
    tags: ['React', 'Node.js', 'REST APIs', 'Deployment'],
  },
  {
    title: 'AI Automation & Tooling',
    summary:
      'Practical AI workflows and data pipelines that automate creator screening, campaign reporting, and repetitive community operations.',
    tags: ['AI APIs', 'Workflows', 'Automation', 'Data Pipelines'],
  },
  {
    title: 'Zero-to-One Product & Growth',
    summary:
      'Started as a Web3 community & growth operator before learning to code. I connect product UX directly with X growth, content, and launch execution.',
    tags: ['Launch Strategy', 'X Growth', 'Community Ops', 'Product UX'],
  },
];

const CapabilitiesGrid = () => {
  return (
    <div className="cap-grid">
      {CAPABILITIES.map((cap, index) => (
        <motion.article
          key={cap.title}
          className="cap-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.42, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cap-card__head">
            <span className="cap-card__num">0{index + 1}</span>
            <h3 className="cap-card__title">{cap.title}</h3>
          </div>
          <p className="cap-card__copy">{cap.summary}</p>
          <div className="cap-card__tags">
            {cap.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  );
};

export default CapabilitiesGrid;
