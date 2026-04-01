import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface ScrollFadeSectionProps {
  children: ReactNode;
  id: string;
  className?: string;
}

const ScrollFadeSection = ({ children, id, className = '' }: ScrollFadeSectionProps) => {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.7, 1],
    [0.3, 0.6, 1, 0.6, 0.3]
  );

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ opacity }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

export default ScrollFadeSection;
