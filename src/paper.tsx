import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { FaPaperPlane } from 'react-icons/fa6';

export type Phase = 'load' | 'fly' | 'site';
type P = { x: number; y: number; vx: number; vy: number; s: number; hue: string; extra: boolean; crane: boolean };
const hues = ['#0a84ff', '#ff6b4a', '#ffb020', '#30b0a0', '#8e8cff'];
const petals = ['#f28c28', '#e4572e', '#e8798f', '#f6c945', '#8fb8d8', '#f3c6b4'];
const make = (x: number, y: number, extra = true): P => ({ x, y, extra, crane: Math.random() < 0.45, vx: 1 + Math.random() * 1.5, vy: Math.random() - 0.5, s: 7 + Math.random() * 11, hue: hues[Math.floor(Math.random() * 5)] });
const shape = ['..ppp..', '..ppp..', 'ppyyypp', 'ppyyypp', 'ppyyypp', '..ppp..', '..ppp..'];

export function Planes({ phase }: { phase: Phase }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mode = useRef(phase);
  useEffect(() => { mode.current = phase; }, [phase]);
  useEffect(() => {
    const el = ref.current!, c = el.getContext('2d')!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let planes = Array.from({ length: 45 }, (_, i) => make(Math.random() * innerWidth, Math.random() * innerHeight, i > 9));
    let flowers: { x: number; y: number; born: number; hue: string }[] = [];
    let id = 0, t = 0;
    const click = (e: MouseEvent) => { if (mode.current === 'site' && !matchMedia('(pointer: coarse), (max-width: 767px)').matches) flowers.push({ x: e.clientX, y: e.clientY, born: performance.now(), hue: petals[Math.floor(Math.random() * petals.length)] }); };
    addEventListener('click', click);
    const tri = (...p: number[]) => { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.lineTo(p[4], p[5]); c.fill(); };
    const frame = () => {
      const w = innerWidth, h = innerHeight, d = devicePixelRatio, m = mode.current, now = performance.now();
      if (el.width !== Math.round(w * d) || el.height !== Math.round(h * d)) { el.width = w * d; el.height = h * d; }
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); t += 0.016;
      planes = planes.filter(p => {
        if (m === 'fly') { p.vx += 0.55; p.vy -= 0.28; }
        else {
          p.vx += (1.6 - p.vx) * 0.02 + Math.cos(t + p.s) * (m === 'load' ? 0.12 : 0.02);
          p.vy += -p.vy * 0.02 + Math.sin(t * 1.3 + p.s) * (m === 'load' ? 0.14 : 0.03);
        }
        p.x += p.vx; p.y += p.vy;
        if ((p.x > w + 40 || p.y < -40 || p.y > h + 40) && m === 'site') { if (p.extra) return false; p.x = -30; p.y = Math.random() * h; p.vx = 1.5; p.vy = 0; }
        if (p.x > w + 40 && m === 'load') p.x = -30;
        const s = p.s, flap = Math.sin(t * 8 + s) * s;
        c.save(); c.translate(p.x, p.y); c.fillStyle = p.hue; c.globalAlpha = m === 'site' ? 0.45 : 0.95;
        if (p.crane) {
          c.scale(p.vx < 0 ? -1 : 1, 1);
          tri(-s * 0.4, 0, s * 0.2, 0, -s * 0.9, -flap * 1.4);
          tri(-s, s * 0.1, s, -s * 0.1, 0, s * 0.5);
          tri(s * 0.6, 0, s * 1.5, -s * 0.8, s, 0);
          c.globalAlpha *= 0.65; tri(-s * 0.2, 0, s * 0.5, 0, s * 0.3, -flap * 1.6 - s * 0.3);
        } else {
          c.rotate(Math.atan2(p.vy, p.vx));
          tri(s * 1.6, 0, -s, -s * 0.8, -s * 0.4, 0);
          c.globalAlpha *= 0.65; tri(s * 1.6, 0, -s * 0.4, 0, -s * 0.7, s * 0.65);
        }
        c.restore();
        return true;
      });
      // one pixel flower per click: pops in, stays, then fades
      flowers = flowers.filter(f => now - f.born < 2600);
      for (const f of flowers) {
        const age = now - f.born, size = 5 * Math.min(1, age / 200);
        c.globalAlpha = Math.min(1, (2600 - age) / 1200);
        shape.forEach((row, y) => [...row].forEach((k, x) => {
          if (k === '.') return;
          c.fillStyle = k === 'p' ? f.hue : '#7a3f1d';
          c.fillRect(f.x + (x - 3.5) * size, f.y + (y - 3.5) * size, size - 0.5, size - 0.5);
        }));
      }
      c.globalAlpha = 1;
      id = requestAnimationFrame(frame);
    };
    frame();
    return () => { cancelAnimationFrame(id); removeEventListener('click', click); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] h-full w-full" />;
}

export function Flight() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 20%'] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const left = useTransform(p, [0, 1], ['0%', '96%']);
  const y = useTransform(p, [0, 0.25, 0.5, 0.75, 1], [0, -18, 6, -14, 0]);
  return (
    <div ref={ref} aria-hidden="true" className="relative h-10">
      <motion.span style={{ width: left }} className="absolute top-1/2 left-0 border-t border-dashed border-blue/50" />
      <motion.span style={{ left, y }} className="absolute top-3 text-blue"><FaPaperPlane /></motion.span>
    </div>
  );
}