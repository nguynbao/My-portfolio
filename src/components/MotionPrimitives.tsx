import {type ReactNode, useEffect, useRef, useState} from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';

interface SplitTextRevealProps {
  text: string;
  as?: 'h1' | 'h2';
  className?: string;
  delay?: number;
}

export function SplitTextReveal({text, as = 'h1', className, delay = 0.04}: SplitTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return (
      <Heading level={as === 'h1' ? 1 : 2} className={className} textWrap="balance">
        {text}
      </Heading>
    );
  }

  return (
    <Heading level={as === 'h1' ? 1 : 2} className={className} textWrap="balance">
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{opacity: 0, y: 14, filter: 'blur(4px)'}}
          whileInView={{opacity: 1, y: 0, filter: 'blur(0px)'}}
          viewport={{once: true, amount: 0.1}}
          transition={{
            duration: 0.38,
            delay: delay + Math.min(index, 14) * 0.026,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{display: 'inline-block', marginRight: '0.26em'}}>
          {word}
        </motion.span>
      ))}
    </Heading>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
}

export function ParallaxFrame({children, className}: ParallaxFrameProps) {
  const prefersReduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(relX);
    pointerY.set(relY);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.figure
      ref={frameRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReduced
          ? {margin: 0}
          : {
              margin: 0,
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      initial={prefersReduced ? false : {opacity: 0, scale: 0.96, y: 18}}
      whileInView={{opacity: 1, scale: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{duration: 0.52, ease: [0.22, 1, 0.36, 1]}}>
      {children}
    </motion.figure>
  );
}

interface CountUpNumberProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

export function CountUpNumber({value, decimals = 0, suffix = ''}: CountUpNumberProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {once: true, amount: 0.2});
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    if (!isInView) return;

    let rafId = 0;
    const duration = 750;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(value * eased);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, prefersReduced, isInView]);

  return (
    <span ref={ref}>
      <Text type="display-3" weight="bold" color="accent" hasTabularNumbers>
        {display.toFixed(decimals)}
        {suffix}
      </Text>
    </span>
  );
}

interface StaggerRevealProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

export function StaggerReveal({children, index = 0, className}: StaggerRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      className={className}
      initial={prefersReduced ? false : {opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.08}}
      transition={{
        duration: 0.45,
        delay: prefersReduced ? 0 : 0.04 + Math.min(index, 6) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}>
      {children}
    </motion.article>
  );
}

interface ScrollChapterWrapperProps {
  id: string;
  children: ReactNode;
}

export function ScrollChapterWrapper({id, children}: ScrollChapterWrapperProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id={id}
      className="story-chapter-section"
      initial={prefersReduced ? false : {opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.06}}
      transition={{duration: 0.5, ease: [0.22, 1, 0.36, 1]}}>
      {children}
    </motion.section>
  );
}
