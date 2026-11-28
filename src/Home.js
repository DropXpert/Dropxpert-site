import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { usePageMeta } from './seo';
import './Faizi.css';

import LiquidNav from './components/reactbits/LiquidNav';
import CountUp from './components/reactbits/CountUp';
import ProfileCard from './components/modern/ProfileCard';
import CapabilitiesGrid from './components/modern/CapabilitiesGrid';
import ProjectList from './components/modern/ProjectList';
import ContactSection from './components/modern/ContactSection';
import ResumeModal from './components/modern/ResumeModal';

import profileImage from './pfp.png';
import authidexLogo from './mainlogo.png';
import xcrowhubLogo from './xcrowhub.png';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'Capabilities', href: '#about' },
  { label: 'Past Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

const PROJECT_HREFS = ['#work', '#authidex', '#xcrowhub', '#sphericalguild'];

const SOCIAL_LINKS = [
  { label: 'Telegram', handle: '@faiziweb3', href: 'https://t.me/faiziweb3', icon: 'telegram' },
  { label: 'X', handle: '@faizionweb3', href: 'https://x.com/faizionweb3', icon: 'x' },
  { label: 'GitHub', handle: 'dropxpert', href: 'https://github.com/dropxpert', icon: 'github' },
  { label: 'LinkedIn', handle: 'faizidx', href: 'https://www.linkedin.com/in/faizidx/', icon: 'linkedin' },
];

const STATS = [
  { value: 1000, suffix: '+', separator: ',', label: 'Users scaled solo on Authidex' },
  { value: 2, suffix: ' wks', separator: '', label: 'From launch to first 1,000 users' },
  { value: 3, suffix: '', separator: '', label: 'Products built before sunsetting' },
  { value: 100, suffix: '%', separator: '', label: 'Solo engineering & execution' },
];

const PAST_PROJECTS = [
  {
    id: 'authidex',
    name: 'Authidex',
    url: 'authidex.com',
    role: 'Founder',
    period: '2025',
    status: 'Sunset · Archived',
    logo: authidexLogo,
    tagline: 'Screen X creators before spending campaign budget',
    description:
      'Authidex helped Web3 teams vet X (Twitter) creators before allocating marketing spend—filtering audience credibility and campaign fit upfront, then running product-action campaigns tied to real usage rather than empty impressions.',
    features: [
      'Creator credibility & audience quality screening',
      'Action-based campaign tracking for Web3 launches',
      'Built product, frontend, backend, and content solo',
      'Scaled 0 → 1,000 users in 2 weeks before sunsetting',
    ],
    contribution:
      'Founded and built the entire stack and distribution loop solo—product, React frontend, backend APIs, social channels, and user acquisition.',
  },
  {
    id: 'xcrowhub',
    name: 'Xcrowhub',
    url: 'xcrowhub.com',
    role: 'Founder',
    period: '2025',
    status: 'Sunset · Archived',
    logo: xcrowhubLogo,
    tagline: 'Escrow-protected deal flow for crypto P2P trades',
    description:
      'Xcrowhub was built as a peer-to-peer crypto deal platform with escrow protection. Funds stayed locked until both parties confirmed completion, reducing counterparty scam risk in direct P2P trades.',
    features: [
      'Escrow-backed P2P crypto deal workflow',
      'Dual-confirmation settlement mechanics',
      'Telegram-assisted status & deal coordination',
      'End-to-end UX and product direction',
    ],
    contribution:
      'Founded Xcrowhub and designed the product flow, trust mechanics, and Telegram integration before the platform closed.',
  },
  {
    id: 'sphericalguild',
    name: 'Spherical Guild',
    url: 'sphericalguild.space',
    role: 'Head Developer',
    period: '2025',
    status: 'Sunset · Archived',
    tagline: 'Creator infrastructure for structured Web3 campaigns',
    description:
      'Spherical Guild connected Web3 projects with creators through structured reward pools and measurable submissions. Creators submitted deliverables inside a Telegram Mini App and earned payouts based on ranked performance.',
    features: [
      'Telegram Mini App creator submission workflow',
      'Performance-ranked leaderboards & payouts',
      'Spherical Opportunity Framework (SOF) access layer',
      'Production frontend & campaign tooling',
    ],
    contribution:
      'Led frontend architecture, Telegram Mini App engineering, and production ecosystem releases during active operations.',
  },
];

function getIndiaTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

const Home = () => {
  const [activeSection, setActiveSection] = useState('#hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [istTime, setIstTime] = useState(() => getIndiaTime());

  usePageMeta({
    title: 'Faizi | Full-Stack Developer · Telegram Bots & AI Builder',
    description:
      'Full-stack developer & Web3 builder specializing in Telegram bots and AI automation. Previously founded Authidex (0→1,000 users in 2 weeks, solo) & Xcrowhub, and served as Head Dev at Spherical Guild.',
    canonical: '/',
    structuredData: {
      '@type': 'Person',
      name: 'Faizi',
      jobTitle: 'Full-Stack Developer, Telegram Bot & AI Builder',
      sameAs: [
        'https://t.me/faiziweb3',
        'https://x.com/faizionweb3',
        'https://github.com/dropxpert',
        'https://www.linkedin.com/in/faizidx/',
      ],
    },
  });

  useEffect(() => {
    const timer = setInterval(() => setIstTime(getIndiaTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setScrollProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
        frame = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['#hero', '#about', '#work', ...PAST_PROJECTS.map((p) => `#${p.id}`), '#contact'];
    const sections = sectionIds.map((id) => document.querySelector(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="faizi-site">
      <div className="faizi-backdrop" aria-hidden="true" />

      <div className="faizi-scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      <header className="faizi-nav-wrap">
        <LiquidNav
          logo={profileImage}
          logoAlt="Faizi"
          items={NAV_ITEMS}
          activeHref={PROJECT_HREFS.includes(activeSection) ? '#work' : activeSection}
          onOpenResume={() => setResumeOpen(true)}
        />
      </header>

      <main className="faizi-main">
        {/* HERO */}
        <section id="hero" className="faizi-section faizi-section--hero">
          <div className="faizi-hero">
            <motion.div
              className="faizi-hero__copy"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="faizi-status">
                <span className="faizi-status__dot" aria-hidden="true" />
                <span>Open to roles &amp; builds · India (Remote)</span>
              </div>

              <h1 className="faizi-hero__title">Faizi</h1>
              <h2 className="faizi-hero__subtitle">Full-Stack Developer, Telegram Bots &amp; AI Builder</h2>

              <p className="faizi-hero__tagline">
                21-year-old builder from India focused on Telegram bots, Mini Apps, AI automation, and end-to-end web
                products. Previously founded <strong>Authidex</strong> (scaled <strong>0 → 1,000 users in 2 weeks</strong>,
                solo) and <strong>Xcrowhub</strong>, and served as Head Developer at <strong>Spherical Guild</strong>{' '}
                before those platforms sunsetted.
              </p>

              <div className="faizi-hero__actions">
                <a href="#work" className="faizi-btn faizi-btn--primary">
                  View Past Work
                </a>
                <a href="#contact" className="faizi-btn faizi-btn--ghost">
                  Get in touch
                </a>
                <button type="button" className="faizi-btn faizi-btn--subtle" onClick={() => setResumeOpen(true)}>
                  Resume / CV
                </button>
              </div>
            </motion.div>

            <motion.div
              className="faizi-hero__visual"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProfileCard image={profileImage} imageAlt="Faizi" onOpenResume={() => setResumeOpen(true)} />
            </motion.div>
          </div>

          <div className="faizi-stats-bar">
            {STATS.map((stat) => (
              <div key={stat.label} className="faizi-stat-item">
                <strong className="faizi-stat-item__val">
                  <CountUp to={stat.value} separator={stat.separator} duration={1.4} />
                  {stat.suffix}
                </strong>
                <span className="faizi-stat-item__lbl">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CAPABILITIES */}
        <section id="about" className="faizi-section">
          <div className="faizi-section-head">
            <span className="faizi-section-label">Capabilities</span>
            <h2 className="faizi-section-title">What I build</h2>
            <p className="faizi-section-desc">
              Engineering, bot systems, AI workflows, and product distribution—handled by one person from initial idea
              to live users.
            </p>
          </div>

          <CapabilitiesGrid />
        </section>

        {/* PAST WORK */}
        <section id="work" className="faizi-section">
          <div className="faizi-section-head">
            <span className="faizi-section-label">Archive · 2025</span>
            <h2 className="faizi-section-title">Past products &amp; roles</h2>
            <p className="faizi-section-desc">
              These products have now sunsetted and are no longer active, but remain the core systems I founded, built,
              and scaled.
            </p>
          </div>

          <ProjectList projects={PAST_PROJECTS} />
        </section>

        {/* CONTACT */}
        <section id="contact" className="faizi-section faizi-section--contact">
          <ContactSection links={SOCIAL_LINKS} />
        </section>
      </main>

      <footer className="faizi-footer">
        <div className="faizi-footer__inner">
          <span>© {new Date().getFullYear()} Faizi · faizidx.in</span>
          <span className="faizi-footer__clock">India · {istTime} IST</span>
          <a href="#hero" className="faizi-footer__top">
            Back to top ↑
          </a>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
};

export default Home;
