import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  MonitorSmartphone,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {Badge} from '@astryxdesign/core/Badge';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {Heading} from '@astryxdesign/core/Heading';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {MediaTheme} from '@astryxdesign/core/theme';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {ParallaxFrame, SplitTextReveal, StaggerReveal} from '../components/MotionPrimitives';
import {RichHighlightText} from '../components/RichHighlightText';
import type {Lang, PortfolioCopy} from '../data/content';

interface ChapterProjectsHubProps {
  lang: Lang;
  c11Sport: PortfolioCopy['chapter2'];
  cMebi: PortfolioCopy['chapter3'];
  cSoarig: PortfolioCopy['chapter4'];
}

export function ChapterProjectsHub({lang, c11Sport, cMebi, cSoarig}: ChapterProjectsHubProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const isVi = lang === 'vi';
  const kicker = isVi ? 'CHƯƠNG 02 // DỰ ÁN THỰC TẾ' : 'CHAPTER 02 // REAL PROJECTS';
  const headline = isVi
    ? 'Ba sản phẩm thực chiến: POS cửa hàng, App Store & ứng dụng AI.'
    : 'Three real-world products: retail POS, App Store & multimodal AI.';
  const hoverHint = isVi
    ? 'Di chuột hoặc bấm vào từng thẻ để mở popup chi tiết'
    : 'Hover or click any project card to open full details popup';

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openProject = (id: string) => {
    clearCloseTimer();
    setActiveId(id);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveId(null);
    }, 200);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearCloseTimer();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const cards = [
    {
      id: '11sport',
      icon: MonitorSmartphone,
      image: './images/11sport-pos.jpg',
      badge: c11Sport.badge,
      badgeVariant: 'green' as const,
      title: '11Sport · POS, Web & CMS',
      role: c11Sport.subtitle,
      summary: c11Sport.storyParagraphs[0],
      bullets: [
        c11Sport.pillars[0].bullets[0],
        c11Sport.pillars[1].bullets[0],
        c11Sport.pillars[2].bullets[1],
      ],
      fullStory: c11Sport.storyParagraphs,
      fullQuote: c11Sport.quote,
      fullSections: c11Sport.pillars.map((p) => ({
        heading: p.tabLabel,
        items: p.bullets,
      })),
      tags: ['POS System', 'Web App', 'CMS Server', 'RESTful API'],
    },
    {
      id: 'mebi',
      icon: ShoppingBag,
      image: './images/mebi-farm-app.jpg',
      badge: cMebi.appStoreLabel,
      badgeVariant: 'blue' as const,
      title: `Mebi Farm · ${cMebi.period}`,
      role: cMebi.subtitle,
      summary: cMebi.storyParagraphs[0],
      bullets: [
        cMebi.architectureBlocks[0].title,
        cMebi.architectureBlocks[1].title,
        cMebi.architectureBlocks[2].title,
      ],
      fullStory: cMebi.storyParagraphs,
      fullQuote: cMebi.quote,
      fullSections: cMebi.architectureBlocks.map((b) => ({
        heading: b.title,
        items: [b.description],
      })),
      tags: ['Flutter', 'iOS & Android', 'App Store', 'RESTful API'],
    },
    {
      id: 'soarig',
      icon: Cpu,
      image: './images/soarig-ai-apps.jpg',
      badge: cSoarig.period,
      badgeVariant: 'purple' as const,
      title: 'Soarig · Millionaria & AI Translate',
      role: cSoarig.subtitle,
      summary: cSoarig.storyParagraphs[0],
      bullets: [
        cSoarig.projects[0].name,
        cSoarig.projects[1].name,
        cSoarig.storyParagraphs[1],
      ],
      fullStory: cSoarig.storyParagraphs,
      fullQuote: cSoarig.quote,
      fullSections: cSoarig.projects.map((p) => ({
        heading: p.name,
        items: p.deepDive,
      })),
      tags: ['Flutter', 'Voice-to-Text', 'Text-to-Speech', 'OCR'],
    },
  ];

  const activeProject = cards.find((c) => c.id === activeId) ?? null;
  const portalTarget =
    typeof document !== 'undefined'
      ? document.getElementById('story-portal-root') ?? document.body
      : null;

  const popupNode = (
    <AnimatePresence>
      {activeProject && (
        <motion.section
          key={`popup-${activeProject.id}`}
          className="story-popup-backdrop"
          data-popup-open="true"
          data-scroll-lock="true"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          initial={prefersReduced ? false : {opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          onClick={() => setActiveId(null)}>
          <motion.article
            className="story-popup-panel"
            data-scroll-lock="true"
            initial={prefersReduced ? false : {opacity: 0, scale: 0.93, y: 20}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={prefersReduced ? {opacity: 0} : {opacity: 0, scale: 0.95, y: 14}}
            transition={{type: 'spring', stiffness: 260, damping: 24}}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            onClick={(e) => e.stopPropagation()}>
            <VStack gap={4}>
              <HStack hAlign="between" vAlign="center" gap={3}>
                <HStack gap={2} vAlign="center" wrap="wrap">
                  <Icon icon={activeProject.icon} size="md" color="accent" />
                  <Heading level={3}>{activeProject.title}</Heading>
                  <Badge variant={activeProject.badgeVariant} label={activeProject.badge} />
                </HStack>
                <IconButton
                  variant="secondary"
                  size="sm"
                  label="Close"
                  icon={<Icon icon={X} size="sm" />}
                  onClick={() => setActiveId(null)}
                />
              </HStack>

              <Divider />

              <section className="story-split-even">
                <VStack gap={3}>
                  <section className="story-media-frame">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      className="story-showcase-img"
                    />
                  </section>
                  <VStack gap={2}>
                    {activeProject.fullStory.map((p, idx) => (
                      <RichHighlightText key={idx} text={p} type="body" color="primary" />
                    ))}
                  </VStack>
                  <Text
                    type="supporting"
                    className="story-quote-block"
                    color="secondary"
                    display="block">
                    {activeProject.fullQuote}
                  </Text>
                  <HStack gap={1.5} wrap="wrap">
                    {activeProject.tags.map((tag) => (
                      <Badge key={tag} variant="blue" label={tag} />
                    ))}
                  </HStack>
                </VStack>

                <VStack gap={3}>
                  {activeProject.fullSections.map((sec) => (
                    <Card key={sec.heading} className="story-glass-card" padding={3}>
                      <VStack gap={1.5}>
                        <Text type="body" weight="bold" color="accent">
                          {sec.heading}
                        </Text>
                        {sec.items.map((item, iIdx) => (
                          <HStack key={iIdx} gap={1.5} vAlign="start">
                            <Icon icon={CheckCircle2} size="xsm" color="success" />
                            <Text type="supporting" color="secondary" display="block">
                              {item}
                            </Text>
                          </HStack>
                        ))}
                      </VStack>
                    </Card>
                  ))}
                </VStack>
              </section>
            </VStack>
          </motion.article>
        </motion.section>
      )}
    </AnimatePresence>
  );

  return (
    <VStack gap={3}>
      <HStack hAlign="between" vAlign="end" wrap="wrap" gap={2}>
        <VStack gap={1}>
          <HStack gap={2} wrap="wrap" vAlign="center">
            <Text className="story-chapter-kicker">{kicker}</Text>
            <Badge
              variant="blue"
              label="11Sport · MebiSoft · Soarig"
              icon={<Icon icon={Smartphone} size="xsm" />}
            />
          </HStack>
          <SplitTextReveal text={headline} as="h1" className="story-chapter-title" />
        </VStack>

        <HStack gap={1.5} vAlign="center">
          <Icon icon={Sparkles} size="xsm" color="accent" />
          <Text type="supporting" color="secondary">
            {hoverHint}
          </Text>
        </HStack>
      </HStack>

      <section className="story-grid-3">
        {cards.map((project, idx) => {
          const isSelected = activeId === project.id;

          return (
            <StaggerReveal key={project.id} index={idx}>
              <motion.section
                style={{height: '100%'}}
                whileHover={prefersReduced ? undefined : {y: -8, scale: 1.02}}
                transition={{type: 'spring', stiffness: 280, damping: 22}}
                onMouseEnter={() => openProject(project.id)}
                onClick={() => openProject(project.id)}>
                <Card
                  className="story-glass-card story-project-card"
                  padding={3}
                  height="100%"
                  elevation={isSelected ? 'high' : 'none'}>
                  <VStack gap={2.5 as 2}>
                    <ParallaxFrame className="story-media-frame">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="story-showcase-img"
                      />
                      <MediaTheme mode="dark">
                        <section className="story-media-scrim" aria-hidden="true" />
                        <HStack
                          hAlign="between"
                          vAlign="center"
                          className="story-media-caption"
                          gap={2}>
                          <Text type="supporting" weight="bold" color="primary">
                            {project.title}
                          </Text>
                          <Badge
                            variant={project.badgeVariant}
                            label={project.badge}
                            icon={
                              project.id === '11sport' ? (
                                <Icon icon={Users} size="xsm" />
                              ) : undefined
                            }
                          />
                        </HStack>
                      </MediaTheme>
                    </ParallaxFrame>

                    <HStack gap={1.5} vAlign="center">
                      <Icon icon={project.icon} size="sm" color="accent" />
                      <Heading level={4}>{project.role}</Heading>
                    </HStack>

                    <RichHighlightText text={project.summary} type="supporting" color="primary" />

                    <Divider />

                    <VStack gap={1.5}>
                      {project.bullets.map((bullet, bIdx) => (
                        <HStack key={bIdx} gap={1.5} vAlign="start">
                          <Icon icon={CheckCircle2} size="xsm" color="success" />
                          <RichHighlightText text={bullet} type="supporting" color="secondary" />
                        </HStack>
                      ))}
                    </VStack>
                  </VStack>
                </Card>
              </motion.section>
            </StaggerReveal>
          );
        })}
      </section>

      {/* Centered Spotlight Popup Modal rendered into viewport-level portal */}
      {portalTarget ? createPortal(popupNode, portalTarget) : popupNode}
    </VStack>
  );
}
