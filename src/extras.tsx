import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { useLenis } from 'lenis/react';
import { FaArrowPointer, FaPlay, FaStop, FaXmark, FaWandMagicSparkles } from 'react-icons/fa6';
import { me } from './data';

const hues = ['#f28c28', '#e4572e', '#e8798f', '#f6c945', '#8fb8d8', '#f3c6b4'];

export function Stitches({ className, bloom = false }: { className: string; bloom?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!, c = el.getContext('2d')!, S = 8, start = performance.now();
    let cells: { x: number; y: number; color: string; gone: number; born: number }[] = [];
    let width = 0, id = 0;
    const build = (w: number, h: number) => {
      const map = new Map<string, string>();
      const cols = w / S, rows = h / S, n = Math.max(10, Math.round((cols * rows) / (bloom ? 110 : 220)));
      const put = (r: number, shape: (a: number) => number, color: (d: number) => string) => {
        const t = Math.random() * 6.3, m = Math.sqrt(Math.random()), reach = bloom ? 1.3 : 1;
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

export function Intro({ done }: { done: () => void }) {
  useEffect(() => { const t = setTimeout(done, 2600); return () => clearTimeout(t); }, [done]);
  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="fixed inset-0 z-50 overflow-hidden bg-paper">
      <motion.div className="size-full" exit={{ scale: 3, rotate: 12 }} transition={{ duration: 1.1, ease: [0.7, 0, 0.3, 1] }}>
        <Stitches bloom className="size-full" />
      </motion.div>
    </motion.div>
  );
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
  <section id="Home" className="mx-auto grid min-h-svh max-w-6xl items-center gap-6 px-6 pt-24 md:grid-cols-[1.1fr_1fr]">
    <div>
      <h1 className="text-[clamp(2.4rem,5.5vw,5rem)] leading-[1] !font-normal">Guruprakash,<br /><span className="text-dim">I’m a</span><br /><Roles /></h1>
      <p className="mt-10 max-w-sm text-xl">IT student at MIT, Anna University, building <a className="u" href="#Work">real products</a>.</p>
    </div>
    <Stitches className="h-[45vh] w-full md:h-[72vh]" />
  </section>
);

const tour = [
  ['Home', 'Brush the flowers, they grow back.'], ['Work', 'Four projects, mostly backend.'],
  ['Activity', 'GitHub and LeetCode activity.'], ['Stack', 'The tools Guru builds with.'],
  ['About', 'From paper technology to IT.'], ['Contact', 'Liked it? Send a note.'],
];
const faq = [
  { q: 'What has he built?', k: /built|project|work|fingrid|clean|club|tournament/i, go: 'Work', a: 'FinGrid (a Go banking backend), CleanMaxx (NestJS, in development), Clubby Club and Tournament of Strategies.' },
  { q: 'What’s his stack?', k: /stack|skill|tech|language|tool/i, go: 'Stack', a: 'Java, Python, C++, C, JavaScript and Go, plus React, Node, NestJS and PostgreSQL.' },
  { q: 'Where does he study?', k: /study|college|educat|cgpa|diploma/i, go: 'About', a: 'B.Tech IT at MIT, Anna University, CGPA 9.02. Before that, a gold-medal diploma in Paper Technology.' },
  { q: 'Coding activity?', k: /leetcode|github|activity|problem/i, go: 'Activity', a: '300+ LeetCode problems solved. The live graphs are here.' },
  { q: 'Open to internships?', k: /intern|hire|contact|mail|reach|job/i, go: 'Contact', a: `Yes. Write to ${me.email}.` },
];
const STOP = 5, TOTAL = tour.length * STOP;
const clock = (s: number) => `0:${String(s).padStart(2, '0')}`;
const mouths = { happy: 'M7 3 Q12 9 17 3', wow: 'M9 5 Q12 11 15 5 Q12 0 9 5', sleepy: 'M9 5 L15 5', talk: 'M8 4 Q12 8 16 4 Q12 5 8 4' };

export function Guide() {
  const lenis = useLenis();
  const [t, setT] = useState(-1);
  const [hover, setHover] = useState(false);
  const [ask, setAsk] = useState(false);
  const [asleep, setAsleep] = useState(false);
  const [text, setText] = useState('');
  const [reply, setReply] = useState('Ask me about Guru. I answer only from this page.');
  const ex = useSpring(0), ey = useSpring(0);
  const running = t >= 0, step = running ? Math.floor(t / STOP) : -1;
  const open = hover || running || ask;
  const mood = running || ask ? 'talk' : hover ? 'wow' : asleep ? 'sleepy' : 'happy';
  const go = (id: string) => lenis?.scrollTo(`#${id}`, { duration: 1.6 });
  const answer = (q: string) => {
    const hit = faq.find(f => f.k.test(q));
    setReply(hit ? hit.a : 'I don’t know that one. Try projects, stack, education or contact.');
    if (hit) go(hit.go);
    setText('');
  };

  useEffect(() => {
    let timer = setTimeout(() => setAsleep(true), 8000);
    const look = (e: PointerEvent) => {
      ex.set((e.clientX / innerWidth - 0.5) * 6); ey.set((e.clientY / innerHeight - 0.2) * 4);
      setAsleep(false); clearTimeout(timer); timer = setTimeout(() => setAsleep(true), 8000);
    };
    addEventListener('pointermove', look);
    return () => { removeEventListener('pointermove', look); clearTimeout(timer); };
  }, [ex, ey]);
  useEffect(() => {
    if (!running) return;
    const i = setInterval(() => setT(v => (v + 1 >= TOTAL ? -1 : v + 1)), 1000);
    return () => clearInterval(i);
  }, [running]);
  useEffect(() => { if (step >= 0) lenis?.scrollTo(`#${tour[step][0]}`, { duration: 1.6 }); }, [step, lenis]);

  const pill = 'flex cursor-pointer items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-xs transition-colors hover:border-blue hover:text-blue';
  return (
    <motion.div onPointerEnter={e => e.pointerType === 'mouse' && setHover(true)} onPointerLeave={e => e.pointerType === 'mouse' && setHover(false)}
      initial={false} animate={{ width: ask ? 440 : open ? 350 : 150 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      className="fixed inset-x-0 top-3 z-40 mx-auto max-w-[94vw] overflow-hidden rounded-3xl border border-line bg-card/90 p-3 text-ink shadow-2xl backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <button onClick={() => setHover(!hover)} aria-expanded={open} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left text-sm">
          <span className="flex flex-col items-center">
            <span className="flex gap-1">
              {[0, 1].map(i => (
                <motion.span key={i} className="grid size-5 place-items-center overflow-hidden rounded-full border border-ink/30 bg-white"
                  animate={{ scaleY: asleep && !open ? 0.2 : [1, 1, 0.1, 1] }} transition={asleep && !open ? {} : { duration: 4, times: [0, 0.94, 0.97, 1], repeat: Infinity }}>
                  <motion.span style={{ x: ex, y: ey }} className={`rounded-full bg-black ${mood === 'wow' ? 'size-3' : 'size-2'}`} />
                </motion.span>
              ))}
            </span>
            <svg viewBox="0 0 24 12" className="h-3 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><motion.path animate={{ d: mouths[mood] }} initial={false} /></svg>
          </span>
          <span aria-live="polite" className="truncate">{running ? tour[step][1] : open ? 'Hi, I’m Doc!' : asleep ? 'Doc  z z' : 'Doc'}</span>
        </button>
        {ask && <button onClick={() => { setAsk(false); setHover(false); }} aria-label="Close" className={pill}><FaXmark /></button>}
      </div>
      <motion.div initial={false} animate={{ height: open ? 'auto' : 0 }} inert={!open} className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button onClick={() => { setAsk(false); setT(running ? -1 : 0); }} className={pill}>{running ? <><FaStop />{clock(t)} / {clock(TOTAL)}</> : <><FaPlay />Tour · {clock(TOTAL)}</>}</button>
          <button onClick={() => { setT(-1); setAsk(true); }} className={`${pill} !bg-blue !text-white`}><FaWandMagicSparkles />Ask Doc</button>
        </div>
        {running && <div className="mt-2 h-1 rounded-full bg-line"><div className="h-full rounded-full bg-blue transition-[width] duration-1000 ease-linear" style={{ width: `${((t + 1) / TOTAL) * 100}%` }} /></div>}
        {ask ? (
          <div data-lenis-prevent className="pt-3">
            <motion.p key={reply} aria-live="polite" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="min-h-20 rounded-2xl bg-paper p-4 text-sm">{reply}</motion.p>
            <div className="mt-2 flex flex-wrap gap-1.5">{faq.map(f => <button key={f.q} onClick={() => answer(f.q)} className={pill}>{f.q}</button>)}</div>
            <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && text.trim() && answer(text)} aria-label="Ask Doc" placeholder="Type a question, press Enter" className="mt-2 w-full rounded-full border border-line bg-paper px-4 py-2 text-sm outline-none focus:border-blue" />
          </div>
        ) : (
          <div className="mt-2 flex flex-wrap gap-1.5">{tour.map(([id]) => <button key={id} onClick={() => { setT(-1); go(id); }} className={pill}>{id}</button>)}</div>
        )}
      </motion.div>
    </motion.div>
  );
}