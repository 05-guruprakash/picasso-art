import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { FaArrowPointer } from 'react-icons/fa6';

const hues = ['#f28c28', '#e4572e', '#e8798f', '#f6c945', '#8fb8d8', '#f3c6b4'];

export function Stitches({ className, bloom = false }: { className: string; bloom?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!, c = el.getContext('2d')!, S = 8, start = performance.now();
    let cells: { x: number; y: number; color: string; gone: number; born: number }[] = [];
    let width = 0, id = 0;
    const build = (w: number, h: number) => {
      const map = new Map<string, string>();
      const cols = w / S, rows = h / S, n = Math.max(14, Math.round((cols * rows) / 110));
      const put = (r: number, shape: (a: number) => number, color: (d: number) => string) => {
        const t = Math.random() * 6.3, m = Math.sqrt(Math.random()), reach = bloom ? 1.3 : 1.1;
        const cx = Math.round(cols / 2 + Math.cos(t) * m * (cols / 2 - 8) * reach);
        const cy = Math.round(rows / 2 + Math.sin(t) * m * (rows / 2 - 8) * reach);
        for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) {
          const d = Math.hypot(x, y) / r;
          if (d < shape(Math.atan2(y, x)) && Math.random() > d * d * 0.35) map.set(`${cx + x},${cy + y}`, color(d));
        }
      };
      for (let i = 0; i < n; i++) put(6, () => 1, () => Math.random() > 0.5 ? '#1f4d40' : '#5c8a68');
      for (let i = 0; i < n; i++) {
        const turn = Math.random() * 6;
        put(4 + (i % 4), a => 0.7 + 0.3 * Math.cos(5 * a + turn), d => d < 0.25 ? '#7a3f1d' : d < 0.5 ? '#ffd77a' : hues[i % 6]);
      }
      cells = [...map].map(([k, color]) => {
        const [x, y] = k.split(',').map(Number);
        return { x: x * S, y: y * S, color, gone: -1e9, born: bloom ? start + Math.hypot(x * S - w / 2, y * S - h / 2) * 1.8 : 0 };
      });
    };
    const erase = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      for (const p of cells) if (Math.hypot(p.x - mx, p.y - my) < 18) p.gone = performance.now();
    };
    el.addEventListener('pointermove', erase);
    const frame = (now: number) => {
      const w = el.clientWidth, h = el.clientHeight, d = devicePixelRatio;
      if (w !== width) { width = w; el.width = w * d; el.height = h * d; build(w, h); }
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
      for (const p of cells) {
        c.globalAlpha = Math.max(0, Math.min(1, (now - p.gone - 400) / 300, (now - p.born) / 300));
        c.fillStyle = p.color; c.fillRect(p.x, p.y, S - 1, S - 1);
      }
      id = requestAnimationFrame(frame);
    };
    id = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(id); el.removeEventListener('pointermove', erase); };
  }, [bloom]);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

const roles = ['pre-final year student', 'UI/UX designer', 'backend developer', 'programmer', 'designer'];

function Roles() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const full = n === roles[i].length;
    const t = setTimeout(() => {
      if (!del && full) setDel(true);
      else if (del && n === 0) { setDel(false); setI((i + 1) % roles.length); }
      else setN(n + (del ? -1 : 1));
    }, !del && full ? 1500 : del ? 35 : n === 0 ? 700 : 75);
    return () => clearTimeout(t);
  }, [i, n, del]);
  return (
    <span className="relative mt-4 inline-block border-2 border-blue bg-blue/10 px-2 py-1 text-[clamp(1.6rem,3.4vw,2.8rem)] leading-tight whitespace-nowrap">
      <span aria-hidden="true">{roles[i].slice(0, n) || '\u00a0'}<span className="animate-pulse text-blue">|</span></span>
      <span className="sr-only">{roles.join(', ')}</span>
      {['-top-1.5 -left-1.5', '-top-1.5 -right-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5'].map(pos => <span key={pos} className={`absolute size-3 border-2 border-blue bg-card ${pos}`} />)}
      <motion.span key={i} aria-hidden="true" initial={{ x: 70, y: 50 }} animate={{ x: 0, y: 0 }} transition={{ duration: 0.6 }} className="absolute top-full -right-3 flex items-start text-blue">
        <FaArrowPointer className="text-lg" /><span className="mt-3 rounded bg-blue px-1.5 text-xs text-white">Guru</span>
      </motion.span>
    </span>
  );
}

export const Hero = () => (
  <section id="Home" className="mx-auto grid min-h-svh max-w-7xl items-center gap-4 px-6 pt-20 md:grid-cols-[1fr_1.3fr]">
    <div>
      <h1 className="text-[clamp(2.4rem,5.5vw,5rem)] leading-[1] !font-normal">Guruprakash,<br /><span className="text-dim">I’m a</span><br /><Roles /></h1>
      <p className="mt-10 max-w-sm text-xl">IT student at MIT, Anna University, building <a className="u" href="#Work">real products</a>.</p>
    </div>
    <Stitches className="h-[55vh] w-full md:h-[88vh]" />
  </section>
);