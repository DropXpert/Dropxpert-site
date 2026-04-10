import React, { useEffect, useRef, useState } from 'react';
import { usePageMeta } from './seo';
import './SignalInterface.css';
import authidexLogo from './mainlogo.png';

const backgroundVideoFile = 'bg.mp4';
const backgroundImageFiles = ['./bg.gif', './bg.webp', './bg.png', './bg.jpg', './bg.jpeg'];
const avatarVideoFile = 'pfp.mp4';
const avatarImageFiles = ['./pfp.png', './pfp.jpg', './pfp.jpeg', './pfp.webp'];

const resolveBackgroundVideo = () => {
  try {
    const videoContext = require.context('./', false, /^\.\/bg\.mp4$/);
    return videoContext.keys().includes(`./${backgroundVideoFile}`)
      ? videoContext(`./${backgroundVideoFile}`)
      : null;
  } catch {
    return null;
  }
};

const resolveBackgroundImage = () => {
  try {
    const imageContext = require.context('./', false, /^\.\/bg\.(gif|webp|png|jpg|jpeg)$/);
    const imagePath = backgroundImageFiles.find((path) => imageContext.keys().includes(path));
    return imagePath ? imageContext(imagePath) : null;
  } catch {
    return null;
  }
};

const resolveAvatarVideo = () => {
  try {
    const videoContext = require.context('./', false, /^\.\/pfp\.mp4$/);
    return videoContext.keys().includes(`./${avatarVideoFile}`)
      ? videoContext(`./${avatarVideoFile}`)
      : null;
  } catch {
    return null;
  }
};

const resolveAvatarImage = () => {
  try {
    const imageContext = require.context('./', false, /^\.\/pfp\.(png|jpg|jpeg|webp)$/);
    const imagePath = avatarImageFiles.find((path) => imageContext.keys().includes(path));
    return imagePath ? imageContext(imagePath) : null;
  } catch {
    return null;
  }
};

const backgroundVideoSrc = resolveBackgroundVideo();
const backgroundImageSrc = resolveBackgroundImage();
const avatarVideoSrc = resolveAvatarVideo();
const avatarImageSrc = resolveAvatarImage();

const sparkles = [
  { x: 7, y: 11, size: 2, delay: 0, duration: 4.8 },
  { x: 13, y: 24, size: 3, delay: 1.1, duration: 5.2 },
  { x: 21, y: 15, size: 2, delay: 2.5, duration: 4.2 },
  { x: 30, y: 9, size: 2, delay: 0.6, duration: 6.1 },
  { x: 40, y: 18, size: 3, delay: 1.8, duration: 5.5 },
  { x: 48, y: 12, size: 2, delay: 0.3, duration: 4.9 },
  { x: 57, y: 8, size: 2, delay: 2.2, duration: 6.4 },
  { x: 67, y: 19, size: 3, delay: 0.8, duration: 5.1 },
  { x: 78, y: 13, size: 2, delay: 1.6, duration: 4.5 },
  { x: 89, y: 21, size: 2, delay: 2.7, duration: 5.6 },
  { x: 10, y: 42, size: 2, delay: 0.4, duration: 5.7 },
  { x: 23, y: 35, size: 3, delay: 1.3, duration: 6.6 },
  { x: 34, y: 46, size: 2, delay: 2.4, duration: 4.7 },
  { x: 47, y: 38, size: 2, delay: 0.9, duration: 5.4 },
  { x: 61, y: 44, size: 3, delay: 1.7, duration: 6.1 },
  { x: 73, y: 36, size: 2, delay: 2.8, duration: 4.6 },
  { x: 86, y: 43, size: 2, delay: 0.5, duration: 5.3 },
];

const SoundOnIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M5 9.5h3.2L12.8 5v14l-4.6-4.5H5v-5Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M16 9c1.7 1.6 1.7 4.4 0 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M18.8 6.5c3.1 3 3.1 8 0 11"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const SoundOffIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M5 9.5h3.2L12.8 5v14l-4.6-4.5H5v-5Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M16.2 8.2 20 12m0 0-3.8 3.8M20 12h-5.1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M21.8 4.2c.3-.1.6.2.5.5l-3 14.2c-.1.5-.7.7-1.1.5l-4.3-3.1-2.3 2.3c-.2.2-.4.3-.7.3l.3-4.2L18 8.3c.2-.2 0-.6-.3-.4l-8.4 5.2-3.7-1.2c-.5-.2-.5-.9 0-1.1L21.8 4.2Z"
      fill="currentColor"
    />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M18.9 2h3.3l-7.1 8.2L23.5 22h-6.6l-5.2-6.9L5.7 22H2.4l7.6-8.8L.5 2h6.7l4.7 6.3L18.9 2Zm-1.1 18h1.8L6.2 3.9H4.3L17.8 20Z"
      fill="currentColor"
    />
  </svg>
);

const GitHubIcon = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 .5C5.65.5.5 5.7.5 12.12c0 5.14 3.3 9.5 7.9 11.04.58.11.79-.25.79-.57 0-.28-.01-1.03-.02-2.02-3.22.71-3.9-1.57-3.9-1.57-.53-1.35-1.29-1.71-1.29-1.71-1.06-.73.08-.71.08-.71 1.17.08 1.79 1.21 1.79 1.21 1.04 1.8 2.73 1.28 3.39.98.11-.77.4-1.28.72-1.58-2.57-.29-5.27-1.3-5.27-5.78 0-1.28.45-2.32 1.19-3.14-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.2A10.94 10.94 0 0 1 12 6.46c.97 0 1.95.13 2.87.39 2.2-1.51 3.17-1.2 3.17-1.2.64 1.59.24 2.77.12 3.06.74.82 1.19 1.86 1.19 3.14 0 4.5-2.7 5.49-5.28 5.77.41.36.78 1.08.78 2.18 0 1.58-.01 2.85-.01 3.24 0 .32.2.69.8.57 4.59-1.54 7.89-5.9 7.89-11.03C23.5 5.7 18.35.5 12 .5Z"
      fill="currentColor"
    />
  </svg>
);

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 21c5 0 9-4 9-9s-4-9-9-9-9 4-9 9 4 9 9 9Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M3.5 9h17M3.5 15h17M12 3c2.6 2.4 4 5.4 4 9s-1.4 6.6-4 9m0-18c-2.6 2.4-4 5.4-4 9s1.4 6.6 4 9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 20s5.2-5.4 5.2-10A5.2 5.2 0 0 0 12 4.8 5.2 5.2 0 0 0 6.8 10c0 4.6 5.2 10 5.2 10Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="10" r="1.8" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

const NeonPortrait = () => (
  <svg className="ghost-avatar-art" viewBox="0 0 220 220" aria-hidden="true">
    <defs>
      <linearGradient id="ghostStroke" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f6fdff" />
        <stop offset="52%" stopColor="#8defff" />
        <stop offset="100%" stopColor="#6aa8ff" />
      </linearGradient>
      <filter id="ghostGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <g filter="url(#ghostGlow)" strokeLinecap="round" strokeLinejoin="round">
      <circle
        cx="110"
        cy="110"
        r="92"
        fill="rgba(8, 16, 27, 0.7)"
        stroke="rgba(141, 239, 255, 0.18)"
        strokeWidth="2"
      />
      <path
        d="M58 92c8-36 39-58 74-58 29 0 53 15 66 42-13-7-27-10-42-9-15 1-29 6-43 15-16 10-34 13-55 10z"
        fill="rgba(4, 10, 22, 0.9)"
        stroke="url(#ghostStroke)"
        strokeWidth="4"
      />
      <path
        d="M86 85c3-23 23-40 48-40 25 0 43 16 46 40 2 18-2 40-11 56-9 19-23 31-41 31s-33-12-42-31c-8-16-13-38-11-56z"
        fill="rgba(6, 13, 24, 0.92)"
        stroke="url(#ghostStroke)"
        strokeWidth="4"
      />
      <path
        d="M94 84c4 15 20 25 39 25 22 0 39-12 47-31"
        fill="none"
        stroke="url(#ghostStroke)"
        strokeWidth="3.6"
      />
      <path
        d="M98 118c8-10 16-15 25-15"
        fill="none"
        stroke="url(#ghostStroke)"
        strokeWidth="3.1"
      />
      <path
        d="M123 103c10 0 18 5 27 15"
        fill="none"
        stroke="url(#ghostStroke)"
        strokeWidth="3.1"
      />
      <path
        d="M107 143c7 5 17 7 24 7 8 0 15-2 22-7"
        fill="none"
        stroke="url(#ghostStroke)"
        strokeWidth="3"
      />
      <path
        d="M101 175c5 13 11 22 19 27"
        fill="none"
        stroke="url(#ghostStroke)"
        strokeWidth="3.3"
      />
      <path
        d="M157 174c-3 14-9 23-18 28"
        fill="none"
        stroke="url(#ghostStroke)"
        strokeWidth="3.3"
      />
      <path
        d="M66 206c14-23 38-35 72-35 35 0 60 12 75 35"
        fill="rgba(7, 14, 24, 0.88)"
        stroke="url(#ghostStroke)"
        strokeWidth="4"
      />
    </g>
  </svg>
);

const AvatarMedia = ({
  imageClassName = 'ghost-avatar-media',
  videoClassName = 'ghost-avatar-media ghost-avatar-video',
  alt = 'Faizi profile',
  fallback = null,
}) => {
  if (avatarVideoSrc) {
    return (
      <video className={videoClassName} autoPlay loop muted playsInline>
        <source src={avatarVideoSrc} type="video/mp4" />
      </video>
    );
  }

  if (avatarImageSrc) {
    return <img className={imageClassName} src={avatarImageSrc} alt={alt} />;
  }

  return fallback;
};

const Home = () => {
  const [isEntered, setIsEntered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [trailFlakes, setTrailFlakes] = useState([]);
  const videoRef = useRef(null);
  const flakeIdRef = useRef(0);
  const lastSpawnRef = useRef(0);
  const timeoutIdsRef = useRef([]);

  usePageMeta({
    title: 'Faizi | Elite Profile',
    description:
      'Elite personal profile for Faizi, a business entrepreneur, developer, and social media manager. Current project: authidex.com.',
    canonical: '/',
    structuredData: {
      '@type': 'Person',
      name: 'Faizi',
      jobTitle: 'Business Entrepreneur, Developer, Social Media Manager',
      sameAs: ['https://t.me/faiziweb3', 'https://x.com/faizi_in'],
    },
  });

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const hasShowcaseAvatar = Boolean(avatarImageSrc) && !avatarVideoSrc;

  useEffect(() => {
    if (!isEntered || typeof window === 'undefined') {
      return undefined;
    }

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isCoarsePointer || prefersReducedMotion) {
      return undefined;
    }

    const spawnTrail = (x, y) => {
      const flakes = Array.from({ length: 2 }, (_, index) => {
        const id = flakeIdRef.current;
        flakeIdRef.current += 1;

        return {
          id,
          left: x + (index === 0 ? -5 : 7) + (Math.random() * 7 - 3.5),
          top: y + Math.random() * 8 - 4,
          size: 3 + Math.random() * 4,
          drift: `${Math.random() * 28 - 14}px`,
          duration: 0.95 + Math.random() * 0.7,
          rotation: `${Math.random() * 220 - 110}deg`,
        };
      });

      setTrailFlakes((current) => [...current, ...flakes].slice(-42));

      flakes.forEach((flake) => {
        const timeoutId = window.setTimeout(() => {
          setTrailFlakes((current) => current.filter((item) => item.id !== flake.id));
        }, flake.duration * 1000);

        timeoutIdsRef.current.push(timeoutId);
      });
    };

    const handlePointerMove = (event) => {
      const now = window.performance.now();
      if (now - lastSpawnRef.current > 40) {
        lastSpawnRef.current = now;
        spawnTrail(event.clientX, event.clientY);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      timeoutIdsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
      timeoutIdsRef.current = [];
    };
  }, [isEntered]);

  return (
    <div className={`ghost-page ${isEntered ? 'is-entered' : ''}`}>
      <div className="ghost-media" aria-hidden="true">
        {backgroundImageSrc ? (
          <img className="ghost-video" src={backgroundImageSrc} alt="" />
        ) : backgroundVideoSrc ? (
          <video
            className="ghost-video"
            ref={videoRef}
            autoPlay
            loop
            playsInline
            muted={isMuted}
            poster="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1600&q=80"
          >
            <source src={backgroundVideoSrc} type="video/mp4" />
          </video>
        ) : (
          <div className="ghost-video ghost-video--fallback" />
        )}
        <div className="ghost-overlay" />
        <div className="ghost-noise" />
      </div>

      <div className="ghost-sparkles" aria-hidden="true">
        {sparkles.map((sparkle, index) => (
          <span
            key={`${sparkle.x}-${sparkle.y}-${index}`}
            className="ghost-sparkle"
            style={{
              '--sparkle-x': `${sparkle.x}%`,
              '--sparkle-y': `${sparkle.y}%`,
              '--sparkle-size': `${sparkle.size}px`,
              '--sparkle-delay': `${sparkle.delay}s`,
              '--sparkle-duration': `${sparkle.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="ghost-cursor-snow" aria-hidden="true">
        {trailFlakes.map((flake) => (
          <span
            key={flake.id}
            className="ghost-cursor-flake"
            style={{
              '--flake-left': `${flake.left}px`,
              '--flake-top': `${flake.top}px`,
              '--flake-size': `${flake.size}px`,
              '--flake-drift': flake.drift,
              '--flake-duration': `${flake.duration}s`,
              '--flake-rotation': flake.rotation,
            }}
          />
        ))}
      </div>

      <div className={`ghost-splash ${isEntered ? 'is-hidden' : ''}`}>
        <button className="ghost-entry-button" type="button" onClick={() => setIsEntered(true)}>
          <span className="ghost-entry-button__stars" aria-hidden="true">
            <span className="ghost-entry-button__starfield" />
          </span>
          <span className="ghost-entry-button__label">Click to enter</span>
          <span className="ghost-entry-button__glow" aria-hidden="true">
            <span className="ghost-entry-button__circle" />
            <span className="ghost-entry-button__circle" />
          </span>
        </button>
      </div>

      {backgroundVideoSrc && !backgroundImageSrc ? (
        <button
          className="ghost-sound"
          type="button"
          aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
          onClick={() => setIsMuted((current) => !current)}
        >
          {isMuted ? <SoundOffIcon /> : <SoundOnIcon />}
        </button>
      ) : null}

      <main className={`ghost-stage ${isEntered ? 'is-active' : ''}`}>
        <div className="ghost-cluster">
          <div className="ghost-hero">
            <div className="ghost-avatar-shell">
              <div className="ghost-avatar-ring">
                <div
                  className={`ghost-avatar-core ${hasShowcaseAvatar ? 'ghost-avatar-core--showcase' : ''}`}
                >
                  <AvatarMedia
                    imageClassName="ghost-avatar-media ghost-avatar-media--showcase"
                    videoClassName="ghost-avatar-media ghost-avatar-video"
                    alt="Faizi profile"
                    fallback={<NeonPortrait />}
                  />
                </div>
              </div>
            </div>

            <div className="ghost-copy">
              <h1 className="ghost-name">
                Faizi
                <span className="ghost-name__accent">*</span>
              </h1>
              <p className="ghost-role-line">
                Entrepreneur / Developer / Social Media Manager
              </p>
              <p className="ghost-joined">Joined 2021</p>
            </div>
          </div>

          <div className="ghost-mini-row">
            <a
              className="ghost-mini-card"
              href="https://authidex.com"
              target="_blank"
              rel="noreferrer"
            >
              <div className="ghost-mini-avatar ghost-mini-avatar--project">
                <img className="ghost-mini-avatar-logo" src={authidexLogo} alt="Authidex logo" />
              </div>
              <div className="ghost-mini-copy">
                <strong>Authidex</strong>
                <span>authidex.com</span>
              </div>
            </a>

            <a
              className="ghost-mini-card"
              href="https://github.com/dropxpert"
              target="_blank"
              rel="noreferrer"
            >
              <div className="ghost-mini-avatar ghost-mini-avatar--github">
                <GitHubIcon className="ghost-mini-avatar-fallback-icon" />
              </div>
              <div className="ghost-mini-copy">
                <strong>GitHub</strong>
                <span>dropxpert</span>
              </div>
            </a>
          </div>

          <div className="ghost-bottom-row">
            <div className="ghost-social-row">
              <a href="https://authidex.com" target="_blank" rel="noreferrer" aria-label="Authidex">
                <GlobeIcon />
              </a>
              <a href="https://t.me/faiziweb3" target="_blank" rel="noreferrer" aria-label="Telegram">
                <TelegramIcon />
              </a>
              <a href="https://x.com/faizi_in" target="_blank" rel="noreferrer" aria-label="X / Twitter">
                <XIcon />
              </a>
            </div>
            <div className="ghost-location-row">
              <PinIcon />
              <span>India</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
