import {useState} from 'react';
import {Layers} from 'lucide-react';
import {Badge} from '@astryxdesign/core/Badge';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {Heading} from '@astryxdesign/core/Heading';
import {Icon} from '@astryxdesign/core/Icon';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {SplitTextReveal, StaggerReveal} from '../components/MotionPrimitives';
import type {PortfolioCopy, ToolkitItem} from '../data/content';

interface Chapter6Props {
  data: PortfolioCopy['chapter6'];
}

export function Chapter6Toolkit({data}: Chapter6Props) {
  const [filter, setFilter] = useState<'all' | ToolkitItem['category']>('all');

  const visibleItems =
    filter === 'all' ? data.items : data.items.filter((item) => item.category === filter);

  return (
    <VStack gap={3}>
      <HStack hAlign="between" vAlign="end" wrap="wrap" gap={3}>
        <VStack gap={1}>
          <Text className="story-chapter-kicker">{data.kicker}</Text>
          <SplitTextReveal text={data.title} as="h1" className="story-chapter-title" />
          <Text type="supporting" color="secondary" display="block">
            {data.storyLead}
          </Text>
        </VStack>

        <SegmentedControl
          label="Toolkit categories"
          size="sm"
          value={filter}
          onChange={(val) => setFilter(val as 'all' | ToolkitItem['category'])}>
          {data.categories.map((cat) => (
            <SegmentedControlItem key={cat.id} value={cat.id} label={cat.label} />
          ))}
        </SegmentedControl>
      </HStack>

      <section className="story-grid-4">
        {visibleItems.map((item, idx) => (
          <StaggerReveal key={item.name} index={idx}>
            <Card className="story-glass-card" padding={3} height="100%">
              <VStack gap={1.5}>
                <HStack gap={1.5} vAlign="center">
                  <Icon icon={Layers} size="sm" color="accent" />
                  <Heading level={4}>{item.name}</Heading>
                </HStack>
                <Badge variant="blue" label={item.role} />
                <Text type="supporting" color="secondary" display="block">
                  {item.story}
                </Text>
              </VStack>
            </Card>
          </StaggerReveal>
        ))}
      </section>
    </VStack>
  );
}
