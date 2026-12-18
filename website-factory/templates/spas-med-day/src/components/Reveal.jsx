import { motion, useReducedMotion } from 'framer-motion';

/**
 * Reveal
 *
 * Universal scroll-in wrapper for every section. Calm fade + short rise,
 * tuned to the niche's restrained motion preset. Honors
 * prefers-reduced-motion by collapsing to a static render. The CSS
 * reduced-motion gate in index.css is the belt; this is the braces.
 */
export default function Reveal({ children, delay = 0, as = 'div', className = '' }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
