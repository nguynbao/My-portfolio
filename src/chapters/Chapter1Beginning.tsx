import {Award, GraduationCap} from 'lucide-react';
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

interface Chapter1Props {
  data: PortfolioCopy['chapter1'];
}

export function Chapter1Beginning({data}: Chapter1Props) {
  return (
    <VStack gap={4}>
      <VStack gap={1}>
        <Text className="story-chapter-kicker">{data.kicker}</Text>
        <SplitTextReveal text={data.title} as="h1" className="story-chapter-title" />
      </VStack>

      <section className="story-split-even">
        <VStack gap={3}>
          <ParallaxFrame className="story-media-frame">
            <img
              src="./images/danang-aviation.jpg"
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

          <Card className="story-glass-card" padding={3}>
            <VStack gap={2}>
              <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                <HStack gap={2} vAlign="center">
                  <Icon icon={GraduationCap} size="sm" color="accent" />
                  <Heading level={4}>{data.educationCard.school}</Heading>
                </HStack>
                <Badge variant="blue" label={data.educationCard.period} />
              </HStack>
              <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                <Text type="body" weight="semibold">
                  {data.educationCard.degree} ·{' '}
                  <Text color="accent" weight="bold">
                    GPA {data.educationCard.gpaValue}
                  </Text>
                </Text>
                <Badge
                  variant="green"
                  label={data.educationCard.scholarshipTitle}
                  icon={<Icon icon={Award} size="xsm" />}
                />
              </HStack>
            </VStack>
          </Card>
        </VStack>

        <VStack gap={3} vAlign="center" height="100%">
          <section className="story-prose-block">
            <VStack gap={2.5 as 2}>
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
      </section>

      <section className="story-grid-3">
        {data.milestones.map((item, idx) => (
          <StaggerReveal key={item.title} index={idx}>
            <Card className="story-glass-card" padding={3} height="100%">
              <VStack gap={1}>
                <Heading level={4}>{item.title}</Heading>
                <Text type="supporting" color="secondary" display="block">
                  {item.description}
                </Text>
              </VStack>
            </Card>
          </StaggerReveal>
        ))}
      </section>
    </VStack>
  );
}
