import {type ReactNode} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import type {ChapterMeta} from '../data/content';

interface SectionDeckTransitionProps {
  chapterKey: number;
  direction: 1 | -1;
  chapterMeta: ChapterMeta;
  isCurtainActive: boolean;
  children: ReactNode;
}

export function SectionDeckTransition({
  chapterKey,
  direction,
  chapterMeta,
  isCurtainActive,
  children,
}: SectionDeckTransitionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <>
      <AnimatePresence>
        {isCurtainActive && !prefersReduced && (
          <motion.aside
            key={`curtain-${chapterKey}`}
            className="story-curtain"
            aria-hidden="true"
            initial={{
              clipPath:
                direction > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
              opacity: 0.98,
            }}
            animate={{
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
            }}
            exit={{
              clipPath:
                direction > 0 ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)',
              opacity: 0.98,
            }}
            transition={{duration: 0.48, ease: [0.76, 0, 0.24, 1]}}>
            <motion.section
              initial={{opacity: 0, scale: 0.86, y: direction > 0 ? 32 : -32}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 1.06, y: direction > 0 ? -28 : 28}}
              transition={{duration: 0.42, ease: [0.22, 1, 0.36, 1]}}>
              <VStack gap={2} hAlign="center">
                <Text className="story-curtain-numeral">{chapterMeta.code}</Text>
                <Text type="large" weight="semibold" color="secondary">
                  {chapterMeta.shortTitle} · {chapterMeta.era}
                </Text>
              </VStack>
            </motion.section>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.section
          key={chapterKey}
          className="story-deck-stage"
          custom={direction}
          initial={
            prefersReduced
              ? false
              : {
                  opacity: 0,
                  y: direction > 0 ? 64 : -64,
                  scale: 0.94,
                  rotateX: direction > 0 ? -4 : 4,
                  filter: 'blur(6px)',
                }
          }
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            filter: 'blur(0px)',
          }}
          exit={
            prefersReduced
              ? {opacity: 0}
              : {
                  opacity: 0,
                  y: direction > 0 ? -56 : 56,
                  scale: 0.92,
                  rotateX: direction > 0 ? 4 : -4,
                  filter: 'blur(6px)',
                }
          }
          transition={{
            type: 'spring',
            stiffness: 155,
            damping: 24,
            mass: 0.95,
          }}>
          {children}
        </motion.section>
      </AnimatePresence>
    </>
  );
}
