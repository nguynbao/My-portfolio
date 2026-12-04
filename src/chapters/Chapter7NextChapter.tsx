import {useState} from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Rocket,
} from 'lucide-react';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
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
import type {PortfolioCopy} from '../data/content';

interface Chapter7Props {
  data: PortfolioCopy['chapter7'];
  onReplay: () => void;
}

const CONTACT_ICON_MAP = {
  email: Mail,
  phone: Phone,
  github: Github,
  location: MapPin,
} as const;

export function Chapter7NextChapter({data, onReplay}: Chapter7Props) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <VStack gap={4}>
      <VStack gap={1}>
        <Text className="story-chapter-kicker">{data.kicker}</Text>
        <SplitTextReveal text={data.title} as="h1" className="story-chapter-title" />
      </VStack>

      <section className="story-split-2">
        <VStack gap={3}>
          <section className="story-prose-block">
            <VStack gap={2}>
              {data.storyParagraphs.map((paragraph, idx) => (
                <RichHighlightText key={idx} text={paragraph} type="body" color="primary" />
              ))}
            </VStack>
          </section>

          <Card variant="blue" padding={3}>
            <VStack gap={1.5}>
              <HStack gap={2} vAlign="center">
                <Icon icon={Rocket} size="sm" color="accent" />
                <Heading level={4}>{data.momoHighlightTitle}</Heading>
              </HStack>
              <RichHighlightText text={data.momoHighlightBody} type="supporting" color="primary" />
            </VStack>
          </Card>

          <HStack gap={3} wrap="wrap">
            <Button
              variant="primary"
              size="md"
              label={data.githubCta}
              icon={<Icon icon={Github} size="sm" />}
              href="https://github.com/nguynbao"
              target="_blank"
              rel="noopener noreferrer"
            />
            <Button
              variant="secondary"
              size="md"
              label={data.replayCta}
              icon={<Icon icon={RotateCcw} size="sm" />}
              onClick={onReplay}
            />
          </HStack>
        </VStack>

        <ParallaxFrame className="story-portrait-wrap">
          <img
            src="./images/portrait.jpg"
            alt="Nguyễn Ngọc Bảo"
            className="story-portrait-img"
          />
          <MediaTheme mode="dark">
            <section className="story-media-scrim" aria-hidden="true" />
            <VStack gap={0.5} className="story-media-caption">
              <Text type="body" weight="bold" color="primary">
                Nguyễn Ngọc Bảo
              </Text>
              <Text type="supporting" color="secondary">
                Software Engineer Trainee · Flutter & Web
              </Text>
            </VStack>
          </MediaTheme>
        </ParallaxFrame>
      </section>

      <Divider label={data.contactHeading} />

      <section className="story-grid-4">
        {data.contactCards.map((card, idx) => {
          const ContactIcon =
            CONTACT_ICON_MAP[card.id as keyof typeof CONTACT_ICON_MAP] ?? Mail;
          const isCopied = copiedId === card.id;

          return (
            <StaggerReveal key={card.id} index={idx}>
              <Card className="story-glass-card" padding={3} height="100%">
                <VStack gap={1.5}>
                  <HStack hAlign="between" vAlign="center">
                    <HStack gap={1.5} vAlign="center">
                      <Icon icon={ContactIcon} size="sm" color="accent" />
                      <Text type="supporting" color="secondary">
                        {card.label}
                      </Text>
                    </HStack>
                    <HStack gap={1} vAlign="center">
                      {isCopied && <Badge variant="green" label={data.copiedToast} />}
                      {card.copyable && (
                        <IconButton
                          variant="secondary"
                          size="sm"
                          label={`Copy ${card.label}`}
                          icon={<Icon icon={isCopied ? Check : Copy} size="xsm" />}
                          onClick={() => handleCopy(card.id, card.value)}
                        />
                      )}
                      {card.href && (
                        <IconButton
                          variant="ghost"
                          size="sm"
                          label={`Open ${card.label}`}
                          icon={<Icon icon={ExternalLink} size="xsm" />}
                          href={card.href}
                          target={card.id === 'github' ? '_blank' : undefined}
                          rel={card.id === 'github' ? 'noopener noreferrer' : undefined}
                        />
                      )}
                    </HStack>
                  </HStack>
                  <Text type="supporting" weight="semibold" display="block">
                    {card.value}
                  </Text>
                </VStack>
              </Card>
            </StaggerReveal>
          );
        })}
      </section>
    </VStack>
  );
}
