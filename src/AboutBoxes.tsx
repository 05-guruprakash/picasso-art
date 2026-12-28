import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { FaArrowPointer } from 'react-icons/fa6';
import { highlights } from './data';

function Box({ text, delay }: { text: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 1 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen || n >= text.length) return;
    const t = setTimeout(() => setN(n + 1), n ? 35 : delay);
    return () => clearTimeout(t);
  }, [seen, n, text, delay]);
  const typing = seen && n < text.length;
  return (
    <div ref={ref} aria-label={text} className="relative border-2 border-blue bg-blue/5 px-4 py-3">
      <span className="invisible">{text}</span>
      <span aria-hidden="true" className="absolute inset-0 px-4 py-3">
        {text.slice(0, n)}
        <motion.span initial={false} animate={typing ? { x: 0, y: 0, opacity: 1 } : { x: 70, y: 40, opacity: 0 }} transition={{ duration: 0.5 }} className="inline-block align-bottom text-blue"><FaArrowPointer /></motion.span>
      </span>
      {['-top-1.5 -left-1.5', '-top-1.5 -right-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5'].map(p => <span key={p} className={`absolute size-3 border-2 border-blue bg-card ${p}`} />)}
    </div>
  );
}

export default function AboutBoxes() {
  return <div className="mt-8 grid gap-5 sm:grid-cols-2">{highlights.map((h, i) => <Box key={h} text={h} delay={300 + i * 400} />)}</div>;
}