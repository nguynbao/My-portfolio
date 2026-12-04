import {type ReactNode, type RefObject, useState} from 'react';
import {motion, useReducedMotion} from 'framer-motion';
import {ArrowLeft, ArrowRight, BookOpen, Compass, Languages, Moon, Sun} from 'lucide-react';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Drawer, DrawerHeader} from '@astryxdesign/core/Drawer';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import type {Lang, PortfolioCopy, ThemeMode} from '../data/content';
import {OrbitalBackdrop} from './OrbitalBackdrop';

interface StoryShellProps {
  copy: PortfolioCopy;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  themeMode: ThemeMode;
  onThemeToggle: () => void;
  currentChapter: number;
  totalChapters: number;
  onSelectChapter: (index: number) => void;
  viewportRef: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export function StoryShell({
  copy,
  lang,
  onLangChange,
  themeMode,
  onThemeToggle,
  currentChapter,
  totalChapters,
  onSelectChapter,
  viewportRef,
  children,
}: StoryShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const activeMeta = copy.chaptersMeta[currentChapter] ?? copy.chaptersMeta[0];
  const progressPercent = Math.round(((currentChapter + 1) / totalChapters) * 100);

  return (
    <section className="story-deck-root" data-theme={themeMode}>
      {/* Ambient kinetic backdrop */}
      <aside className="story-ambient" aria-hidden="true">
        <motion.section
          className="story-orb-primary"
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, 28, -14, 0],
                  y: [0, -22, 18, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{duration: 16, repeat: Infinity, ease: 'easeInOut'}}
        />
        <motion.section
          className="story-orb-secondary"
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, -24, 20, 0],
                  y: [0, 24, -16, 0],
                  scale: [1, 0.95, 1.06, 1],
                }
          }
          transition={{duration: 20, repeat: Infinity, ease: 'easeInOut'}}
        />
        <section className="story-grid-overlay" />
        <OrbitalBackdrop />
      </aside>

      {/* Pinned Glass Header */}
      <header className="story-header">
        <HStack className="story-header-inner" hAlign="between" vAlign="center" gap={3}>
          <HStack gap={3} vAlign="center">
            <Button
              variant="ghost"
              size="sm"
              label={copy.nav.brand}
              icon={<Icon icon={Compass} size="sm" color="accent" />}
              onClick={() => onSelectChapter(0)}
            />
            <section className="story-hide-mobile">
              <Badge
                variant="blue"
                label={`${activeMeta.code} · ${activeMeta.shortTitle}`}
                icon={<Icon icon={BookOpen} size="xsm" />}
              />
            </section>
            <Text type="supporting" color="secondary" className="story-hide-mobile">
              {activeMeta.era}
            </Text>
          </HStack>

          <HStack gap={2} vAlign="center">
            <SegmentedControl
              label="Language"
              size="sm"
              value={lang}
              onChange={(val) => onLangChange(val as Lang)}>
              <SegmentedControlItem
                value="vi"
                label={copy.nav.switchToVi}
                icon={<Icon icon={Languages} size="xsm" />}
              />
              <SegmentedControlItem value="en" label={copy.nav.switchToEn} />
            </SegmentedControl>

            <IconButton
              variant="secondary"
              size="sm"
              label={themeMode === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}
              tooltip={themeMode === 'dark' ? copy.nav.themeLight : copy.nav.themeDark}
              icon={<Icon icon={themeMode === 'dark' ? Sun : Moon} size="sm" />}
              onClick={onThemeToggle}
            />

            <section className="story-hide-mobile">
              <Button
                variant="secondary"
                size="sm"
                label={copy.nav.chaptersLabel}
                icon={<Icon icon={BookOpen} size="sm" />}
                onClick={() => setDrawerOpen(true)}
              />
            </section>
            <section className="story-show-mobile">
              <IconButton
                variant="secondary"
                size="sm"
                label={copy.nav.chaptersLabel}
                icon={<Icon icon={BookOpen} size="sm" />}
                onClick={() => setDrawerOpen(true)}
              />
            </section>
          </HStack>
        </HStack>

        <section className="story-progress-track" aria-label={copy.nav.progressLabel}>
          <motion.section
            className="story-progress-fill"
            initial={false}
            animate={{scaleX: (currentChapter + 1) / totalChapters}}
            transition={{duration: 0.42, ease: [0.22, 1, 0.36, 1]}}
          />
        </section>
      </header>

      {/* Wheel-Stepped Full-Page Viewport */}
      <main ref={viewportRef} className="story-deck-viewport">
        {children}
      </main>

      {/* Right-Side Chapter Indicator Rail (Desktop >= 1180px) */}
      <nav className="story-side-rail" aria-label={copy.nav.chaptersLabel}>
        {copy.chaptersMeta.map((meta) => (
          <button
            key={meta.code}
            type="button"
            className="story-rail-dot"
            data-active={meta.index === currentChapter}
            aria-label={`${meta.code} — ${meta.shortTitle}`}
            title={`${meta.code} · ${meta.shortTitle}`}
            onClick={() => onSelectChapter(meta.index)}
          />
        ))}
      </nav>

      {/* Compact Mobile/Tablet Bottom Chapter Dock (< 1180px) */}
      <nav className="story-mobile-dock" aria-label={copy.nav.chaptersLabel}>
        <HStack gap={2} vAlign="center">
          <IconButton
            variant="ghost"
            size="sm"
            label={copy.nav.prevChapter}
            icon={<Icon icon={ArrowLeft} size="sm" />}
            isDisabled={currentChapter === 0}
            onClick={() => onSelectChapter(Math.max(0, currentChapter - 1))}
          />
          <Text type="code" size="xsm" weight="semibold" color="primary" hasTabularNumbers>
            {activeMeta.code} · {activeMeta.shortTitle}
          </Text>
          <IconButton
            variant="primary"
            size="sm"
            label={copy.nav.nextChapter}
            icon={<Icon icon={ArrowRight} size="sm" />}
            isDisabled={currentChapter === totalChapters - 1}
            onClick={() => onSelectChapter(Math.min(totalChapters - 1, currentChapter + 1))}
          />
        </HStack>
      </nav>

      {/* Portal target outside transformed deck stage so fixed popups anchor to viewport */}
      <section id="story-portal-root" />

      {/* Chapter Index Drawer */}
      <Drawer
        isOpen={drawerOpen}
        onOpenChange={setDrawerOpen}
        label={copy.nav.chapterDrawerTitle}
        side="end"
        width={420}>
        <Layout
          header={
            <DrawerHeader
              title={copy.nav.chapterDrawerTitle}
              subtitle={copy.nav.chapterDrawerSubtitle}
              onOpenChange={setDrawerOpen}
            />
          }
          content={
            <LayoutContent>
              <VStack gap={4}>
                <ProgressBar
                  label={copy.nav.progressLabel}
                  value={progressPercent}
                  max={100}
                  hasValueLabel
                />
                <VStack gap={2}>
                  {copy.chaptersMeta.map((meta) => {
                    const isActive = meta.index === currentChapter;
                    return (
                      <Card key={meta.code} variant={isActive ? 'blue' : 'default'} padding={3}>
                        <HStack hAlign="between" vAlign="center" gap={3}>
                          <VStack gap={0.5}>
                            <HStack gap={2} vAlign="center">
                              <Text type="code" size="xsm" color="accent" weight="bold">
                                {meta.code}
                              </Text>
                              <Text weight="semibold">{meta.shortTitle}</Text>
                            </HStack>
                            <Text type="supporting" color="secondary">
                              {meta.era}
                            </Text>
                          </VStack>
                          <Button
                            variant={isActive ? 'primary' : 'secondary'}
                            size="sm"
                            label={isActive ? '•' : '→'}
                            onClick={() => {
                              onSelectChapter(meta.index);
                              setDrawerOpen(false);
                            }}
                          />
                        </HStack>
                      </Card>
                    );
                  })}
                </VStack>
                <Text type="supporting" color="secondary">
                  {copy.nav.keyboardHint}
                </Text>
              </VStack>
            </LayoutContent>
          }
        />
      </Drawer>
    </section>
  );
}
