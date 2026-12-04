import {Bot, Workflow} from 'lucide-react';
import {Badge} from '@astryxdesign/core/Badge';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {Heading} from '@astryxdesign/core/Heading';
import {Icon} from '@astryxdesign/core/Icon';
import {MediaTheme} from '@astryxdesign/core/theme';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {ParallaxFrame, SplitTextReveal, StaggerReveal} from '../components/MotionPrimitives';
import {RichHighlightText} from '../components/RichHighlightText';
import type {PortfolioCopy} from '../data/content';

interface Chapter5Props {
  data: PortfolioCopy['chapter5'];
}

export function Chapter5AIWorkflow({data}: Chapter5Props) {
  return (
    <VStack gap={4}>
      <VStack gap={1}>
        <HStack gap={2} wrap="wrap" vAlign="center">
          <Text className="story-chapter-kicker">{data.kicker}</Text>
          <Badge variant="cyan" label="Claude + n8n" icon={<Icon icon={Bot} size="xsm" />} />
        </HStack>
        <SplitTextReveal text={data.title} as="h1" className="story-chapter-title" />
      </VStack>

      <section className="story-split-even">
        <VStack gap={3} vAlign="center" height="100%">
          <section className="story-prose-block">
            <VStack gap={2}>
              {data.storyParagraphs.map((paragraph, idx) => (
                <RichHighlightText key={idx} text={paragraph} type="body" color="primary" />
              ))}
            </VStack>
          </section>
          <Divider />
          <Text type="supporting" className="story-quote-block" color="secondary" display="block">
            {data.quote}
          </Text>
        </VStack>

        <ParallaxFrame className="story-media-frame">
          <img
            src="./images/ai-workflow.jpg"
            alt={data.subtitle}
            className="story-showcase-img"
          />
          <MediaTheme mode="dark">
            <section className="story-media-scrim" aria-hidden="true" />
            <Text type="supporting" color="primary" className="story-media-caption">
              {data.imageCaption}
            </Text>
          </MediaTheme>
        </ParallaxFrame>
      </section>

      <section className="story-grid-4">
        {data.pillars.map((pillar, idx) => (
          <StaggerReveal key={pillar.title} index={idx}>
            <Card className="story-glass-card" padding={3} height="100%">
              <VStack gap={1.5}>
                <HStack gap={1.5} vAlign="center">
                  <Icon icon={Workflow} size="sm" color="accent" />
                  <Heading level={4}>{pillar.title}</Heading>
                </HStack>
                <Text type="supporting" color="secondary" display="block">
                  {pillar.description}
                </Text>
              </VStack>
            </Card>
          </StaggerReveal>
        ))}
      </section>
    </VStack>
  );
}
