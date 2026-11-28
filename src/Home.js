import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { usePageMeta } from './seo';
import './Faizi.css';

import QuantumBackdrop from './components/modern/QuantumBackdrop';
import IntroCurtain from './components/modern/IntroCurtain';
import AmbientCursor from './components/modern/AmbientCursor';
import MagneticButton from './components/modern/MagneticButton';
import HolographicProfileCard from './components/modern/HolographicProfileCard';
import BentoShowcase from './components/modern/BentoShowcase';
import ProjectShowcase from './components/modern/ProjectShowcase';
import SocialHub from './components/modern/SocialHub';
import ResumeModal from './components/modern/ResumeModal';

import LiquidNav from './components/reactbits/LiquidNav';
import BlurText from './components/reactbits/BlurText';
import ClickSpark from './components/reactbits/ClickSpark';
import CountUp from './components/reactbits/CountUp';
import RotatingText from './components/reactbits/RotatingText';
import ScrollVelocity from './components/reactbits/ScrollVelocity';

import profileImage from './pfp.png';
import authidexLogo from './mainlogo.png';
import xcrowhubLogo from './xcrowhub.png';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'Capabilities', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const PROJECT_HREFS = ['#projects', '#authidex', '#xcrowhub', '#sphericalguild'];

const ROLES = [
  'Web3 Founder',
  'Telegram Bot Engineer',
  'AI Automation Lead',
  'Solo Product Builder',
];

const SOCIAL_LINKS = [
  { label: 'Telegram', handle: '@faiziweb3', href: 'https://t.me/faiziweb3', icon: 'telegram' },
  { label: 'X', handle: '@faizionweb3', href: 'https://x.com/faizionweb3', icon: 'x' },
  { label: 'GitHub', handle: 'dropxpert', href: 'https://github.com/dropxpert', icon: 'github' },
  { label: 'LinkedIn', handle: 'faizidx', href: 'https://www.linkedin.com/in/faizidx/', icon: 'linkedin' },
];

const SKILLS_ROW_ONE = 'REACT 19  ·  TELEGRAM BOTS  ·  MINI APPS  ·  AI AUTOMATION  ·  WEB3  ·  GROWTH OPS  ·';
const SKILLS_ROW_TWO = 'NODE.JS  ·  ESCROW UX  ·  SOLIDITY  ·  X CAMPAIGNS  ·  FULL-STACK  ·  SOLO EXECUTION  ·';

const PROJECT_SECTIONS = [
  {
    id: 'authidex',
    name: 'Authidex',
    url: 'authidex.com',
    href: 'https://authidex.com',
    role: 'Founder',
    accent: 'cyan',
    logo: authidexLogo,
    tagline: 'Screen X creators before campaign spend',
    description:
      'Authidex helps Web3 brands vet X (Twitter) creators before allocating campaign budget. Instead of paying for reach blindly, teams verify creator credibility, audience quality, and campaign fit upfront, then run product-action campaigns tied to real usage.',
    features: [
      'Creator screening & credibility checks',
      'Action-driven Web3 growth campaigns',
      'Built for X-native token & app teams',
      'Scaled 0 → 1,000 users in 2 weeks solo',
    ],
    contribution:
      'Founded and built everything solo: product, frontend, backend, social channels, content strategy, and growth.',
  },
  {
    id: 'xcrowhub',
    name: 'Xcrowhub',
    url: 'xcrowhub.com',
    href: 'https://xcrowhub.com',
    role: 'Founder',
    accent: 'emerald',
    logo: xcrowhubLogo,
    tagline: 'Protected deals for crypto P2P',
    description:
      'Xcrowhub is a crypto peer-to-peer deal platform with built-in escrow protection. When two parties trade directly, collateral stays locked until both sides confirm delivery—eliminating counterparty risk in informal P2P trades.',
    features: [
      'Escrow-protected crypto P2P deals',
      'Collateral locked until mutual sign-off',
      'Low-friction Telegram & web deal flow',
      'End-to-end product architecture',
    ],
    contribution:
      'Founded Xcrowhub and own the full product direction, UX, and trust mechanics for safe P2P settlement.',
  },
  {
    id: 'sphericalguild',
    name: 'Spherical Guild',
    url: 'sphericalguild.space',
    href: 'https://sphericalguild.space',
    role: 'Head Developer',
    accent: 'violet',
    tagline: 'Creator infrastructure for coordinated Web3 growth',
    description:
      'Spherical Guild connects Web3 protocols with high-signal creators through structured performance campaigns. Projects set objectives and reward pools; creators submit directly inside a Telegram Mini App; submissions are ranked and paid transparently.',
    features: [
      'Campaign launches & reward pools',
      'Native Telegram Mini App submissions',
      'Performance-based creator ranking',
      'Spherical Opportunity Framework (SOF)',
    ],
    contribution:
      'Head Dev leading frontend architecture, Telegram Mini App engineering, and production ecosystem releases.',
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
  const [isMobile, setIsMobile] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [istTime, setIstTime] = useState(() => getIndiaTime());
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
      if (reduced) return false;
      return window.sessionStorage?.getItem('faizi_intro_v2') !== '1';
    } catch {
      return false;
    }
  });

  usePageMeta({
    title: 'Faizi | Founder · Developer · Web3 & AI Builder',
    description:
      'Web3 founder & full-stack dev specializing in Telegram bots and AI automation. Founder of Authidex & Xcrowhub, Head Dev at Spherical Guild. Scaled Authidex 0→1,000 users in 2 weeks, solo.',
    canonical: '/',
    structuredData: {
      '@type': 'Person',
      name: 'Faizi',
      jobTitle: 'Founder, Full-Stack Developer, Telegram Bot & AI Specialist',
      sameAs: [
        'https://t.me/faiziweb3',
        'https://x.com/faizionweb3',
        'https://github.com/dropxpert',
        'https://www.linkedin.com/in/faizidx/',
        'https://authidex.com',
        'https://xcrowhub.com',
        'https://sphericalguild.space',
      ],
    },
  });

  useEffect(() => {
    const timer = setInterval(() => setIstTime(getIndiaTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const mobileQuery = window.matchMedia?.('(max-width: 768px)');
    if (!mobileQuery) return undefined;
    const updateMobile = () => setIsMobile(mobileQuery.matches);
    updateMobile();
    mobileQuery.addEventListener?.('change', updateMobile);
    return () => mobileQuery.removeEventListener?.('change', updateMobile);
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
    const sectionIds = ['#hero', '#about', '#projects', ...PROJECT_SECTIONS.map((p) => `#${p.id}`), '#contact'];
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

  const handleIntroDone = useCallback(() => {
    try {
      window.sessionStorage?.setItem('faizi_intro_v2', '1');
    } catch {
      // Ignore storage errors in restricted environments.
    }
    setShowIntro(false);
  }, []);

  return (
    <ClickSpark
      sparkColor="rgba(103, 232, 249, 0.9)"
      sparkSize={9}
      sparkRadius={22}
      sparkCount={10}
      duration={420}
    >
      {showIntro ? <IntroCurtain onComplete={handleIntroDone} /> : null}
      <AmbientCursor />

      <div className="faizi-site">
        <div className="faizi-scroll-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${scrollProgress})` }} />
        </div>

        <QuantumBackdrop scrollProgress={scrollProgress} />

        <header className="faizi-nav-wrap">
          <LiquidNav
            logo={profileImage}
            logoAlt="Faizi"
            items={NAV_ITEMS}
            activeHref={PROJECT_HREFS.includes(activeSection) ? '#projects' : activeSection}
            onOpenResume={() => setResumeOpen(true)}
          />
        </header>

        <main className="faizi-main">
          {/* HERO */}
          <section id="hero" className="faizi-section faizi-section--hero">
            <div className="faizi-hero">
              <div className="faizi-hero__copy">
                <motion.div
                  className="faizi-status-pill"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="faizi-status-dot" aria-hidden="true" />
                  <span>BUILDING WEB3 · TELEGRAM SYSTEMS · AI AUTOMATION</span>
                </motion.div>

                <h1 className="faizi-hero__title">
                  <BlurText text="Faizi" delay={55} animateBy="letters" direction="top" />{' '}
                  <span className="faizi-hero__serif">ships end to end.</span>
                </h1>

                <div className="faizi-hero__role-line">
                  <span className="faizi-hero__role-prefix">Currently operating as</span>
                  <RotatingText
                    texts={ROLES}
                    mainClassName="faizi-rotating-pill"
                    splitBy="words"
                    animatePresenceInitial
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    staggerDuration={0}
                    rotationInterval={2600}
                  />
                </div>

                <p className="faizi-hero__tagline">
                  21-year-old founder and full-stack builder from India. I engineer React web apps, Telegram bots &amp;
                  Mini Apps, AI workflows, and growth engines—taking{' '}
                  <strong>Authidex from 0 to 1,000 users in 2 weeks</strong>, completely solo.
                </p>

                <div className="faizi-hero__actions">
                  <MagneticButton href="#projects" variant="primary" cursorLabel="VIEW">
                    <span>Explore Work</span>
                    <span aria-hidden="true">↗</span>
                  </MagneticButton>
                  <MagneticButton
                    href="https://x.com/faizionweb3"
                    variant="ghost"
                    external
                    cursorLabel="X"
                  >
                    <span>@faizionweb3</span>
                  </MagneticButton>
                  <MagneticButton
                    variant="accent"
                    onClick={() => setResumeOpen(true)}
                    cursorLabel="READ"
                  >
                    <span>Quick CV</span>
                  </MagneticButton>
                </div>

                <dl className="faizi-hero__stats">
                  <div className="faizi-hero__stat">
                    <dt>
                      <CountUp to={1000} separator="," className="faizi-hero__stat-num" />
                      <span>+</span>
                    </dt>
                    <dd>users scaled solo</dd>
                  </div>
                  <div className="faizi-hero__stat">
                    <dt>
                      <CountUp to={14} className="faizi-hero__stat-num" />
                      <span>d</span>
                    </dt>
                    <dd>zero to 1k sprint</dd>
                  </div>
                  <div className="faizi-hero__stat">
                    <dt>
                      <CountUp to={3} className="faizi-hero__stat-num" />
                    </dt>
                    <dd>ecosystems live</dd>
                  </div>
                </dl>
              </div>

              <motion.div
                className="faizi-hero__visual"
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <HolographicProfileCard
                  image={profileImage}
                  imageAlt="Faizi"
                  onOpenResume={() => setResumeOpen(true)}
                />
              </motion.div>
            </div>
          </section>

          {/* VELOCITY MARQUEE */}
          <div className="faizi-marquee" aria-hidden="true">
            <ScrollVelocity
              texts={[SKILLS_ROW_ONE, SKILLS_ROW_TWO]}
              velocity={isMobile ? 22 : 34}
              numCopies={4}
              className="faizi-marquee__text"
            />
          </div>

          {/* CAPABILITIES BENTO */}
          <section id="about" className="faizi-section">
            <div className="faizi-section-head">
              <span className="faizi-section-label">01 // CAPABILITIES &amp; EXECUTION</span>
              <h2 className="faizi-section-title">
                <BlurText text="One operator." delay={25} stepDuration={0.22} threshold={0.05} animateBy="words" direction="top" />{' '}
                <span className="faizi-serif-accent">Full product lifecycle.</span>
              </h2>
              <p className="faizi-section-desc">
                From designing the interface and backend to writing Telegram automation and driving the first thousand
                users through the door.
              </p>
            </div>

            <BentoShowcase />
          </section>

          {/* PROJECTS SHOWCASE */}
          <section id="projects" className="faizi-section">
            <div className="faizi-section-head">
              <span className="faizi-section-label">02 // SELECTED PRODUCTS</span>
              <h2 className="faizi-section-title">
                <BlurText text="Built &amp; shipped" delay={25} stepDuration={0.22} threshold={0.05} animateBy="words" direction="top" />{' '}
                <span className="faizi-serif-accent">in production.</span>
              </h2>
              <p className="faizi-section-desc">
                Interactive previews of the platforms I founded and lead across creator screening, crypto P2P escrow,
                and Telegram Mini Apps.
              </p>
            </div>

            <ProjectShowcase projects={PROJECT_SECTIONS} />
          </section>

          {/* CONTACT */}
          <section id="contact" className="faizi-section faizi-contact">
            <div className="faizi-contact-panel">
              <span className="faizi-section-label">03 // DIRECT SIGNAL</span>
              <h2 className="faizi-contact__title">
                Let&apos;s build something <span className="faizi-serif-accent">unignorable.</span>
              </h2>
              <p className="faizi-contact__desc">
                Open to high-leverage Web3 builds, Telegram Mini App systems, AI growth automation, and founder
                collaborations.
              </p>

              <SocialHub links={SOCIAL_LINKS} />
            </div>
          </section>
        </main>

        <footer className="faizi-footer">
          <div className="faizi-footer__inner">
            <span>© {new Date().getFullYear()} Faizi · faizidx.in</span>
            <span className="faizi-footer__clock">INDIA · {istTime} IST</span>
            <a href="#hero" className="faizi-footer__top" data-cursor="link">
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </ClickSpark>
  );
};

export default Home;
