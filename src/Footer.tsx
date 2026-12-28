import { useEffect, useRef, useState } from 'react';

const hues = ['#f28c28', '#e4572e', '#e8798f', '#f6c945', '#8fb8d8', '#f3c6b4'];
const S = 8;
type Cell = { x: number; y: number; color: string; gone: number };

// Same stitched flowers as the hero, laid edge to edge along the bottom
function build(w: number, h: number): Cell[] {
  const map = new Map<string, string>();
  const cols = Math.ceil(w / S), rows = Math.floor(h / S);
  const put = (cx: number, cy: number, r: number, shape: (a: number) => number, color: (d: number) => string) => {
    for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) {
      const d = Math.hypot(x, y) / r;
      if (cy + y < rows && d < shape(Math.atan2(y, x)) && Math.random() > d * d * 0.35) map.set(`${cx + x},${cy + y}`, color(d));
    }
  };
  const spot = (base: number, spread: number) => Math.round(rows - base - Math.random() * spread);
  for (let x = 0; x < cols + 6; x += 4) put(x, spot(1, 7), 6, () => 1, () => Math.random() > 0.5 ? '#1f4d40' : '#5c8a68');
  for (let x = 2, i = 0; x < cols + 4; x += 6, i++) {
    const turn = Math.random() * 6;
    put(x + Math.round(Math.random() * 3), spot(3, 11), 4 + (i % 4), a => 0.7 + 0.3 * Math.cos(5 * a + turn), d => d < 0.25 ? '#7a3f1d' : d < 0.5 ? '#ffd77a' : hues[i % 6]);
  }
  return [...map].map(([k, color]) => {
    const [x, y] = k.split(',').map(Number);
    return { x: x * S, y: y * S, color, gone: -1e9 };
  });
}

function Flowers() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!, c = el.getContext('2d')!;
    let cells: Cell[] = [], width = 0, id = 0;
    const erase = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      for (const p of cells) if (Math.hypot(p.x - mx, p.y - my) < 18) p.gone = performance.now();
    };
    el.addEventListener('pointermove', erase);
    const frame = (now: number) => {
      const w = el.clientWidth, h = el.clientHeight, d = devicePixelRatio;
      if (w !== width) { width = w; el.width = w * d; el.height = h * d; cells = build(w, h); }
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
      for (const p of cells) {
        c.globalAlpha = Math.max(0, Math.min(1, (now - p.gone - 400) / 300));
        c.fillStyle = p.color; c.fillRect(p.x, p.y, S - 1, S - 1);
      }
      id = requestAnimationFrame(frame);
    };
    id = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(id); el.removeEventListener('pointermove', erase); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="block h-44 w-full" />;
}

export default function Footer() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);
  return (
    <footer>
      <Flowers />
      <p className="px-6 py-3 pr-20 text-center text-sm text-dim">It’s {now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true })} in Chennai. © {new Date().getFullYear()} Guruprakash P</p>
    </footer>
  );
}