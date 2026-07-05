import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  /** 'words' or 'chars' */
  by?: 'words' | 'chars';
  style?: React.CSSProperties;
}

export default function SplitText({
  text,
  className,
  delay = 0,
  duration = 0.7,
  by = 'words',
  style,
}: SplitTextProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const items = by === 'chars' ? text.split('') : text.split(' ');

  return (
    <span ref={ref} className={className} style={{ display: 'block', overflow: 'hidden', ...style }}>
      {items.map((item, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            marginRight: by === 'words' ? '0.25em' : '0',
          }}
        >
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '110%', opacity: 0 }}
            animate={inView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
            transition={{
              duration,
              delay: delay + i * (by === 'chars' ? 0.03 : 0.07),
              type: 'tween',
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {item === ' ' ? '\u00a0' : item}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
