import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import './TrueFocus.css';

const TrueFocus = ({
  sentence = 'True Focus',
  separator = ' ',
  linkItems = null,
  manualMode = false,
  blurAmount = 5,
  borderColor = 'green',
  glowColor = 'rgba(0, 255, 0, 0.6)',
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  className = ''
}) => {
  const words = linkItems ? linkItems.map((item) => item.label) : sentence.split(separator);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastActiveIndex, setLastActiveIndex] = useState(null);
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 });

  useEffect(() => {
    if (!manualMode) {
      const interval = setInterval(
        () => {
          setCurrentIndex(prev => (prev + 1) % words.length);
        },
        (animationDuration + pauseBetweenAnimations) * 1000
      );

      return () => clearInterval(interval);
    }
  }, [manualMode, animationDuration, pauseBetweenAnimations, words.length]);

  useEffect(() => {
    if (currentIndex === null || currentIndex === -1) return;

    if (!wordRefs.current[currentIndex] || !containerRef.current) return;

    const parentRect = containerRef.current.getBoundingClientRect();
    const activeRect = wordRefs.current[currentIndex].getBoundingClientRect();

    setFocusRect({
      x: activeRect.left - parentRect.left,
      y: activeRect.top - parentRect.top,
      width: activeRect.width,
      height: activeRect.height
    });
  }, [currentIndex, words.length]);

  const handleMouseEnter = index => {
    if (manualMode) {
      setLastActiveIndex(index);
      setCurrentIndex(index);
    }
  };

  const handleMouseLeave = () => {
    if (manualMode) {
      setCurrentIndex(lastActiveIndex);
    }
  };

  const wordStyle = (isActive) => ({
    filter: manualMode
      ? isActive
        ? 'blur(0px)'
        : `blur(${blurAmount}px)`
      : isActive
        ? 'blur(0px)'
        : `blur(${blurAmount}px)`,
    '--border-color': borderColor,
    '--glow-color': glowColor,
    transition: `filter ${animationDuration}s ease`,
  });

  const renderWord = (word, index) => {
    const isActive = index === currentIndex;
    const classNames = `focus-word ${manualMode ? 'manual' : ''} ${isActive && !manualMode ? 'active' : ''}`;
    const sharedProps = {
      ref: (el) => {
        wordRefs.current[index] = el;
      },
      className: classNames,
      style: wordStyle(isActive),
      onMouseEnter: () => handleMouseEnter(index),
      onMouseLeave: handleMouseLeave,
    };

    if (linkItems?.[index]?.href) {
      return (
        <a
          key={index}
          href={linkItems[index].href}
          target="_blank"
          rel="noreferrer"
          {...sharedProps}
        >
          {word}
        </a>
      );
    }

    return (
      <span key={index} {...sharedProps}>
        {word}
      </span>
    );
  };

  return (
    <div className={`focus-container ${className}`.trim()} ref={containerRef}>
      {words.map((word, index) => renderWord(word, index))}

      <motion.div
        className="focus-frame"
        animate={{
          x: focusRect.x,
          y: focusRect.y,
          width: focusRect.width,
          height: focusRect.height,
          opacity: currentIndex >= 0 ? 1 : 0
        }}
        transition={{
          duration: animationDuration
        }}
        style={{
          '--border-color': borderColor,
          '--glow-color': glowColor
        }}
      >
        <span className="corner top-left"></span>
        <span className="corner top-right"></span>
        <span className="corner bottom-left"></span>
        <span className="corner bottom-right"></span>
      </motion.div>
    </div>
  );
};

export default TrueFocus;
