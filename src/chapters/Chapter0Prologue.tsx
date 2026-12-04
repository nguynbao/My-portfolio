import {ArrowRight, Mail, Sparkles} from 'lucide-react';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {MediaTheme} from '@astryxdesign/core/theme';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {
  CountUpNumber,
  ParallaxFrame,
  SplitTextReveal,
  StaggerReveal,
} from '../components/MotionPrimitives';
import {RichHighlightText} from '../components/RichHighlightText';
import type {PortfolioCopy} from '../data/content';

interface Chapter0Props {
  data: PortfolioCopy['chapter0'];
  onStartStory: () => void;
  onJumpContact: () => void;
}

export function Chapter0Prologue({data, onStartStory, onJumpContact}: Chapter0Props) {
  return (
    <VStack gap={3}>
      <section className="story-split-2">
        <VStack gap={3}>
          <HStack gap={2} wrap="wrap" vAlign="center">
            <Text className="story-chapter-kicker">{data.kicker}</Text>
            <Badge variant="cyan" label={data.badge} icon={<Icon icon={Sparkles} size="xsm" />} />
          </HStack>

          <VStack gap={1}>
            <Text type="body" weight="semibold" color="accent">
              {data.name} · {data.role}
            </Text>
            <SplitTextReveal text={data.headline} as="h1" className="story-hero-title" />
          </VStack>

          <Text type="body" color="secondary" display="block">
            {data.subheadline}
          </Text>

          <section className="story-prose-block">
            <RichHighlightText text={data.storyLead} type="body" color="primary" />
          </section>

          <HStack gap={3} wrap="wrap">
            <Button
              variant="primary"
              size="md"
              label={data.ctaPrimary}
              endContent={<Icon icon={ArrowRight} size="sm" />}
              onClick={onStartStory}
            />
            <Button
              variant="secondary"
              size="md"
              label={data.ctaSecondary}
              icon={<Icon icon={Mail} size="sm" />}
              onClick={onJumpContact}
            />
          </HStack>
        </VStack>

        <ParallaxFrame className="story-portrait-wrap">
          <img
            src="./images/portrait.jpg"
            alt={data.portraitCaptionTitle}
            className="story-portrait-img"
          />
          <MediaTheme mode="dark">
            <section className="story-media-scrim" aria-hidden="true" />
            <VStack gap={0.5} className="story-media-caption">
              <Text type="large" weight="bold" color="primary">
                {data.portraitCaptionTitle}
              </Text>
              <Text type="supporting" color="secondary">
                {data.portraitCaptionSub}
              </Text>
            </VStack>
          </MediaTheme>
        </ParallaxFrame>
      </section>

      <Divider />

      <section className="story-grid-4">
        {data.stats.map((stat, idx) => (
          <StaggerReveal key={stat.label} index={idx}>
            <Card className="story-glass-card" padding={3} height="100%">
              <VStack gap={1}>
                {stat.numericValue !== undefined ? (
                  <CountUpNumber
                    value={stat.numericValue}
                    decimals={stat.decimals ?? 0}
                    suffix={stat.suffix ?? ''}
                  />
                ) : (
                  <Text type="display-3" weight="bold" color="accent">
                    {stat.value}
                  </Text>
                )}
                <Text weight="semibold" display="block">
                  {stat.label}
                </Text>
                <Text type="supporting" color="secondary" display="block">
                  {stat.detail}
                </Text>
              </VStack>
            </Card>
          </StaggerReveal>
        ))}
      </section>
    </VStack>
  );
}
