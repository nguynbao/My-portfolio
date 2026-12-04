import {Fragment} from 'react';
import {Text} from '@astryxdesign/core/Text';

interface RichHighlightTextProps {
  text: string;
  type?: 'body' | 'supporting' | 'large';
  color?: 'primary' | 'secondary';
  display?: 'inline' | 'block';
  className?: string;
}

/**
 * Renders prose with **keyword** segments emphasized in accent color + semibold weight
 * so key achievements stand out immediately when scanning.
 */
export function RichHighlightText({
  text,
  type = 'body',
  color = 'primary',
  display = 'block',
  className,
}: RichHighlightTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <Text type={type} color={color} display={display} className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <Text key={idx} weight="semibold" color="accent">
              {part.slice(2, -2)}
            </Text>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </Text>
  );
}
