import { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { useLenis } from 'lenis/react';
import { FaPlay, FaStop, FaXmark, FaWandMagicSparkles } from 'react-icons/fa6';
import { me } from './data';

type Mood = 'idle' | 'happy' | 'cry';
const tour = ['Home', 'Work', 'Activity', 'Stack', 'About', 'Contact'];
const lines = ['Brush the flowers.', 'Five projects.', 'Live coding activity.', 'His toolbox.', 'Paper to IT.', 'Say hello!'];
const faq = [
  { q: 'Projects?', k: /project|built|work|kibo|club|fin|clean|tournament/i, go: 'Work', a: 'Tournament of Strategies, Kibo, Clubby Club, FinGrid and CleanMaxx.' },
  { q: 'Stack?', k: /stack|skill|tech|language/i, go: 'Stack', a: 'Go, Java, Python, C++, JavaScript, React, NestJS and PostgreSQL.' },
  { q: 'Education?', k: /study|college|educat|cgpa|diploma/i, go: 'About', a: 'B.Tech IT at MIT, Anna University, CGPA 9.02.' },
  { q: 'Contact?', k: /intern|hire|contact|mail|job/i, go: 'Contact', a: `Write to ${me.email}.` },
];

function Eye({ mood, x, y }: { mood: Mood; x: ReturnType<typeof useSpring>; y: ReturnType<typeof useSpring> }) {
  if (mood === 'happy') return <motion.span initial={{ y: 4 }} animate={{ y: [0, -3, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="h-3 w-5 rounded-t-full border-x-3 border-t-3 border-ink" />;
  return (
    <span className="relative">
      <motion.span className="grid size-5 place-items-center rounded-full border-2 border-ink bg-white" animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ duration: 3.5, times: [0, 0.92, 0.96, 1], repeat: Infinity }}>
        <motion.span style={{ x, y }} className="size-2 rounded-full bg-black" />
      </motion.span>
      {mood === 'cry' && [0, 0.5].map(d => <motion.span key={d} className="absolute top-4 left-1.5 h-2 w-1.5 rounded-full bg-sky-400" animate={{ y: [0, 16], opacity: [1, 0] }} transition={{ duration: 1, delay: d, repeat: Infinity }} />)}
    </span>
  );
}

export function Guide() {
  const lenis = useLenis();
  const [t, setT] = useState(-1);
  const [hover, setHover] = useState(false);
  const [ask, setAsk] = useState(false);
  const [sad, setSad] = useState('');
  const [text, setText] = useState('');
  const [reply, setReply] = useState('Ask me about Guru.');
  const x = useSpring(0), y = useSpring(0);
  const running = t >= 0, step = running ? Math.floor(t / 5) : -1;
  const open = hover || running || ask;
  const mood: Mood = sad ? 'cry' : hover || running ? 'happy' : 'idle';
  const go = (id: string) => lenis?.scrollTo(`#${id}`, { duration: 1.6 });
  const answer = (q: string) => {
    const hit = faq.find(f => f.k.test(q));
    setReply(hit ? hit.a : 'I don’t know that one, sorry.');
    setSad(hit ? '' : 'I couldn’t answer you');
    if (hit) go(hit.go);
    setText('');
  };

  useEffect(() => {
    let timer = 0;
    const look = (e?: PointerEvent) => {
      if (e) { x.set((e.clientX / innerWidth - 0.5) * 6); y.set((e.clientY / innerHeight - 0.2) * 4); setSad(s => (s === 'I miss you' ? '' : s)); }
      clearTimeout(timer); timer = window.setTimeout(() => setSad('I miss you'), 15000);
    };
    look(); addEventListener('pointermove', look);
    return () => { removeEventListener('pointermove', look); clearTimeout(timer); };
  }, [x, y]);
  useEffect(() => {
    if (!running) return;
    const i = setInterval(() => setT(v => (v >= 29 ? -1 : v + 1)), 1000);
    return () => clearInterval(i);
  }, [running]);
  useEffect(() => { if (step >= 0) lenis?.scrollTo(`#${tour[step]}`, { duration: 1.6 }); }, [step, lenis]);

  const pill = 'flex cursor-pointer items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-xs hover:border-blue hover:text-blue';
  return (
    <motion.div onPointerEnter={e => e.pointerType === 'mouse' && setHover(true)} onPointerLeave={e => { if (e.pointerType === 'mouse') { setHover(false); setSad(''); } }}
      initial={false} animate={{ width: ask ? 440 : open ? 340 : 190 }}
      className="fixed inset-x-0 top-3 z-40 mx-auto max-w-[94vw] overflow-hidden rounded-3xl border border-line bg-card/90 p-3 text-ink shadow-2xl backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <button onClick={() => setHover(!hover)} aria-expanded={open} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left text-sm">
          <span className="flex h-6 items-center gap-1.5"><Eye mood={mood} x={x} y={y} /><Eye mood={mood} x={x} y={y} /></span>
          <span aria-live="polite" className="truncate">{sad || (running ? lines[step] : open ? 'Hi, I’m Doc!' : 'Doc')}</span>
        </button>
        {ask && <button aria-label="Close" onClick={() => { setAsk(false); setHover(false); setSad(''); }} className={pill}><FaXmark /></button>}
      </div>
      <motion.div initial={false} animate={{ height: open ? 'auto' : 0 }} inert={!open} className="overflow-hidden">
        <div className="flex flex-wrap gap-2 pt-2">
          <button onClick={() => { setAsk(false); setSad(running ? 'You left my tour' : ''); setT(running ? -1 : 0); }} className={pill}>{running ? <><FaStop />0:{String(t).padStart(2, '0')} / 0:30</> : <><FaPlay />Tour · 0:30</>}</button>
          <button onClick={() => { setT(-1); setAsk(true); }} className={pill}><FaWandMagicSparkles />Ask Doc</button>
        </div>
        {ask ? (
          <div className="pt-2">
            <p aria-live="polite" className="min-h-16 rounded-2xl bg-paper p-3 text-sm">{reply}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">{faq.map(f => <button key={f.q} onClick={() => answer(f.q)} className={pill}>{f.q}</button>)}</div>
            <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && text.trim() && answer(text)} aria-label="Ask Doc" placeholder="Type, then press Enter" className="mt-2 w-full rounded-full border border-line bg-paper px-4 py-2 text-sm outline-none focus:border-blue" />
          </div>
        ) : <div className="mt-2 flex flex-wrap gap-1.5">{tour.map(id => <button key={id} onClick={() => { setT(-1); go(id); }} className={pill}>{id}</button>)}</div>}
      </motion.div>
    </motion.div>
  );
}