import { motion, type MotionValue } from 'motion/react';

export type Mood = 'idle' | 'hover' | 'wow' | 'happy' | 'love' | 'cry' | 'sleep';
const loop = (duration: number) => ({ duration, repeat: Infinity });
const star = (x: number, y: number, r: number) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;
const heart = (x: number) => `M${x} 20C${x - 14} 11 ${x - 8} 0 ${x} 7C${x + 8} 0 ${x + 14} 11 ${x} 20Z`;

export default function Eyes({ mood, x, y }: { mood: Mood; x: MotionValue<number>; y: MotionValue<number> }) {
  const big = mood === 'hover' || mood === 'wow';
  return (
    <svg viewBox="0 0 44 28" className="h-8 w-12 shrink-0 overflow-visible" aria-hidden="true">
      {[12, 32].map((cx, i) => {
        if (mood === 'sleep' || mood === 'happy') return <motion.path key={cx} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
          d={mood === 'happy' ? `M${cx - 8} 17Q${cx} 3 ${cx + 8} 17` : `M${cx - 8} 11Q${cx} 18 ${cx + 8} 11`} animate={{ y: mood === 'happy' ? [0, -3, 0] : 0 }} transition={loop(0.7)} />;
        if (mood === 'love') return <motion.path key={cx} d={heart(cx)} fill="#ff2e88" animate={{ scale: [1, 1.2, 1] }} transition={loop(0.7)} />;
        return (
          <motion.g key={cx} animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ ...loop(3.5), times: [0, 0.92, 0.96, 1] }}>
            <motion.circle cx={cx} cy="12" fill="#fff" stroke="#111" strokeWidth="1.5" initial={false} animate={{ r: big ? 11 : 9 }} />
            <motion.g style={{ x, y }}>
              <motion.circle cx={cx} cy="12" fill="#111" initial={false} animate={{ r: big ? 7.5 : 4.5 }} />
              <circle cx={cx + 2} cy="10" r={big ? 2.2 : 1.4} fill="#fff" />
              {big && <circle cx={cx - 2.5} cy="15" r="1.1" fill="#fff" />}
            </motion.g>
            {mood === 'wow' && <motion.path d={star(cx + 8, 2 + i * 2, 5)} fill="#ffc928" animate={{ scale: [0.3, 1.2, 0.3], rotate: [0, 90, 180] }} transition={{ ...loop(1), delay: i * 0.3 }} />}
          </motion.g>
        );
      })}
      {mood === 'cry' && [9, 35].map((cx, i) => <motion.circle key={cx} cx={cx} r="3" fill="#38bdf8" initial={{ cy: 20 }} animate={{ cy: 36, opacity: [1, 0] }} transition={{ ...loop(0.8), delay: i * 0.4 }} />)}
    </svg>
  );
}