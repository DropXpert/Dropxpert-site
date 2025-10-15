import { useEffect, useState } from 'react';

const shouldPlayIntro = () => {
  try {
    const navEntries = performance.getEntriesByType('navigation');
    const navType = navEntries?.[0]?.type;
    if (navType === 'reload') {
      return false;
    }
  } catch (error) {
    // Ignore unsupported browsers.
  }

  if (sessionStorage.getItem('faizidx-intro-played') === 'true') {
    return false;
  }

  sessionStorage.setItem('faizidx-intro-played', 'true');
  return true;
};

const IntroAnimation = () => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!shouldPlayIntro()) {
      return undefined;
    }

    setActive(true);
    document.body.classList.add('intro-locked');

    const timeout = window.setTimeout(() => {
      setActive(false);
      document.body.classList.remove('intro-locked');
    }, 3200);

    return () => {
      window.clearTimeout(timeout);
      document.body.classList.remove('intro-locked');
    };
  }, []);

  if (!active) {
    return null;
  }

  return (
    <div className="intro-overlay">
      <div className="intro-name">
        Faizi<span>DX</span>
      </div>
    </div>
  );
};

export default IntroAnimation;
