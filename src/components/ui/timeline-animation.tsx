import React from 'react';
import { motion, useInView, type Variants } from 'motion/react';

type SupportedTag = 'div' | 'h1' | 'h2' | 'h3' | 'p' | 'article' | 'section' | 'span';

export interface TimelineContentProps {
  as?: SupportedTag;
  animationNum?: number;
  timelineRef: React.RefObject<HTMLElement | null>;
  customVariants?: Variants;
  className?: string;
  children: React.ReactNode;
}

const DEFAULT_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: -16,
    filter: 'blur(8px)',
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.14,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const MOTION_TAGS: Record<SupportedTag, React.ElementType> = {
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  article: motion.article,
  section: motion.section,
  span: motion.span,
};

export function TimelineContent({
  as = 'div',
  animationNum = 0,
  timelineRef,
  customVariants = DEFAULT_VARIANTS,
  className,
  children,
}: TimelineContentProps) {
  const isInView = useInView(timelineRef, { once: true, amount: 0.15 });
  const Component = MOTION_TAGS[as] ?? motion.div;

  return (
    <Component
      className={className}
      custom={animationNum}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={customVariants}
    >
      {children}
    </Component>
  );
}

export default TimelineContent;
