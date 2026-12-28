import { motion, type MotionValue } from 'motion/react';

export type Mood = 'idle' | 'happy' | 'cry' | 'sleep' | 'talk';
const mouth: Record<Mood, string> = { idle: 'M19 26 Q22 29 25 26', happy: 'M17 25 Q22 33 27 25', cry: 'M18 30 Q22 24 26 30', sleep: 'M20 27 L24 27', talk: 'M19 27 Q22 31 25 27' };
const loop = (duration: number) => ({ duration, repeat: Infinity });

export default function Eyes({ mood, x, y }: { mood: Mood; x: MotionValue<number>; y: MotionValue<number> }) {
  const shut = mood === 'sleep' || mood === 'happy';
  return (
    <svg viewBox="0 0 44 34" className="h-9 w-12 shrink-0 overflow-visible" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {[12, 32].map(cx => shut ? (
        <motion.path key={cx} d={mood === 'happy' ? `M${cx - 7} 15 Q${cx} 4 ${cx + 7} 15` : `M${cx - 7} 11 Q${cx} 17 ${cx + 7} 11`}
          animate={{ y: mood === 'happy' ? [0, -2, 0] : 0 }} transition={loop(0.8)} />
      ) : (
        <motion.g key={cx} style={{ originX: 0.5, originY: 0.5 }} animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ ...loop(3.5), times: [0, 0.92, 0.96, 1] }}>
          <circle cx={cx} cy="12" r="9" fill="#fff" stroke="#111" strokeWidth="1.5" />
          <motion.g style={{ x, y }}><circle cx={cx} cy="12" r="4.5" fill="#111" stroke="none" /><circle cx={cx + 1.5} cy="10.5" r="1.4" fill="#fff" stroke="none" /></motion.g>
        </motion.g>
      ))}
      {mood === 'cry' && [8, 36].map((cx, i) => <motion.circle key={cx} cx={cx} r="2.5" fill="#38bdf8" stroke="none" initial={{ cy: 20, opacity: 1 }} animate={{ cy: 36, opacity: 0 }} transition={{ ...loop(0.9), delay: i * 0.4 }} />)}
      {mood === 'sleep' && <motion.text x="40" y="6" fontSize="10" fill="currentColor" stroke="none" animate={{ y: [2, -6], opacity: [1, 0] }} transition={loop(1.6)}>z</motion.text>}
      {mood === 'talk'
        ? <motion.path animate={{ d: [mouth.idle, mouth.talk, mouth.idle] }} transition={loop(0.45)} />
        : <motion.path initial={false} animate={{ d: mouth[mood] }} />}
    </svg>
  );
}