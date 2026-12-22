import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
  amount?: number | 'some' | 'all';
}

/**
 * Smoothly reveals a block when it enters the viewport and fades it out
 * when scrolled away, creating a fluid scroll-driven reading experience.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 28,
  duration = 0.95,
  amount = 0.12,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount }}
      transition={{ duration, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ScrollTextRevealProps {
  text: string;
  className?: string;
  charDelay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

/**
 * Smoothly reveals text character-by-character as it enters the viewport
 * and fades back out when scrolled out of view. Preserves natural word wrapping.
 */
export const ScrollTextReveal: React.FC<ScrollTextRevealProps> = ({
  text,
  className = '',
  charDelay = 0.042,
  as = 'span',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  const words = text.split(' ');

  const containerVariants = {
    hidden: {
      opacity: 0,
      transition: {
        duration: 0.4,
        ease: SMOOTH_EASE,
      },
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: charDelay,
        delayChildren: 0.12,
      },
    },
  };

  const charVariants = {
    hidden: {
      opacity: 0,
      y: 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: SMOOTH_EASE,
      },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      ref={ref as React.RefObject<never>}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      aria-label={text}
      className={className}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, cIdx) => (
            <motion.span
              key={`${wIdx}-${cIdx}`}
              variants={charVariants}
              className="inline-block"
              aria-hidden="true"
            >
              {char}
            </motion.span>
          ))}
          {wIdx < words.length - 1 && (
            <span className="inline-block" aria-hidden="true">
              {'\u00A0'}
            </span>
          )}
        </span>
      ))}
    </MotionTag>
  );
};
