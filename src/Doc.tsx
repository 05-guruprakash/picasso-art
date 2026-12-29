import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { useLenis } from 'lenis/react';
import { FaPlay, FaStop, FaXmark, FaRotateRight, FaWandMagicSparkles } from 'react-icons/fa6';
import Eyes, { type Mood } from './Eyes';
import { sentiment } from './mood';
import { me, education, projects, skills, highlights } from './data';

// croissantDB server address. Empty means Doc uses only the local facts below.
const API = import.meta.env.VITE_CHAT_URL ?? '';

const tour = [
  ['Home', 'Brush the flowers, they grow back.'], ['Work', 'Five projects.'], ['Activity', 'GitHub and LeetCode activity.'],
  ['Stack', 'The tools Guru builds with.'], ['Bookshelf', 'Pick a book.'], ['About', 'From paper technology to IT.'], ['Contact', 'Liked it? Send a note.'],
];

type Fact = [RegExp, string, string];
const facts: Fact[] = [
  ...projects.map((p): Fact => [new RegExp(p.name.replace(' ', ' ?'), 'i'), 'Work', `${p.name}: ${p.summary} ${p.detail} Built with ${p.stack}.`]),
  [/kibo|desktop|electron/i, 'Work', 'Kibo is a desktop companion app built with Electron, React and TypeScript.'],
  [/project|built|work/i, 'Work', 'Tournament of Strategies, Kibo, Clubby Club, FinGrid and CleanMaxx.'],
  [/stack|skill|tech|language|tool|know/i, 'Stack', Object.entries(skills).map(([k, v]) => `${k}: ${v}.`).join(' ')],
  [/study|college|educat|cgpa|diploma|degree|university/i, 'About', education.map(([s, c, w]) => `${c} at ${s} (${w}).`).join(' ')],
  [/achieve|leetcode|podium|secretary|pda|nso|sigma|nptel|certif|about|who/i, 'About', highlights.join('. ') + '.'],
  [/github|activity|graph/i, 'Activity', 'The Activity section shows his GitHub and LeetCode graphs for the last year.'],
  [/book|read|habit|deep work/i, 'Bookshelf', 'His shelf has Atomic Habits by James Clear and Deep Work by Cal Newport.'],
  [/visit|view/i, 'Visitors', 'The Visitors section shows views from the last 7 days and the latest visit.'],
  [/contact|mail|hire|intern|job|reach|linkedin/i, 'Contact', `Open to internships. Write to ${me.email} or use the message box. GitHub and LinkedIn links are there too.`],
  [/name|guru|he\b/i, 'Home', `${me.name} is an IT student at MIT, Anna University, and a backend developer.`],
];
const chips = ['Projects', 'Stack', 'Education', 'Achievements', 'Contact'];
const STOP = 5, TOTAL = tour.length * STOP;
const clock = (s: number) => `0:${String(s).padStart(2, '0')}`;
const ease = { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

type Msg = { from: 'doc' | 'you'; text: string };
const hello: Msg = { from: 'doc', text: 'Ask me about Guru and his projects.' };

// Doc picks one of these when it has no answer
const unknown = [
  'Hmm, I don’t know that one yet.',
  'That’s not in my notes. Try asking about a project!',
  'You got me there. Ask Guru through the contact box.',
  'I’m not sure. I know about Guru’s projects, skills and studies.',
  'No idea yet! Maybe rephrase it?',
];

export function Guide() {
  const lenis = useLenis();
  const [t, setT] = useState(-1);
  const [hover, setHover] = useState(false);
  const [ask, setAsk] = useState(false);
  const [asleep, setAsleep] = useState(false);
  const [text, setText] = useState('');
  const [log, setLog] = useState<Msg[]>([hello]);
  const chat = useRef(0); // goes up on reset, so old replies are dropped
  const [loading, setLoading] = useState(false);
  const [sad, setSad] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const ex = useSpring(0), ey = useSpring(0);
  const running = t >= 0, step = running ? Math.floor(t / STOP) : -1;
  const open = hover || running || ask;
  const [emotion, setEmotion] = useState<Mood | null>(null);
  const mood: Mood = loading ? 'hover' : emotion ?? (sad ? 'cry' : hover ? 'hover' : asleep && !open ? 'sleep' : 'idle');
  useEffect(() => {
    if (!emotion) return;
    const c = setTimeout(() => setEmotion(null), 2500);
    return () => clearTimeout(c);
  }, [emotion]);
  // thinking: the same eyes, looking up from side to side
  useEffect(() => {
    if (!loading) return;
    let side = 1;
    const think = () => { side = -side; ex.set(side * 3); ey.set(-2.5); };
    think();
    const i = setInterval(think, 450);
    return () => { clearInterval(i); ex.set(0); ey.set(0); };
  }, [loading, ex, ey]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [log, loading, ask]);
  useEffect(() => {
    const react = (e: Event) => setEmotion((e as CustomEvent<Mood>).detail);
    const link = (e: MouseEvent) => {
      const a = (e.target as Element).closest('a');
      if (a) setEmotion(a.href.startsWith('mailto:') ? 'love' : 'wow');
    };
    // now and then Doc looks around, fascinated
    const spark = setInterval(() => { if (Math.random() < 0.4) setEmotion('wow'); }, 12000);
    addEventListener('doc-mood', react); addEventListener('click', link);
    return () => { clearInterval(spark); removeEventListener('doc-mood', react); removeEventListener('click', link); };
  }, []);
  const width = ask ? 480 : 350;
  const go = (id: string) => lenis?.scrollTo(`#${id}`, { duration: 1.6 });
  const say = (from: Msg['from'], msg: string) => setLog(l => [...l, { from, text: msg }]);

  const reset = () => {
    chat.current++;
    setLog([hello]);
    setText('');
    setLoading(false);
    setSad(false);
    setEmotion(null);
  };

  const answer = async (q: string) => {
    if (loading) return;
    const id = chat.current;
    setText('');
    setSad(false);
    say('you', q);

    if (/\b(good|great|nice|awesome|cool|love|amazing|thanks?|bad|worst|boring|ugly|hate)\b/i.test(q)) {
      const feel = sentiment(q);
      setEmotion(feel);
      say('doc', feel === 'cry' ? 'Sorry to hear that.' : 'Thank you!');
      return;
    }

    // a follow-up like "why did he build that" needs the earlier question too
    const last = log.filter(m => m.from === 'you').at(-1)?.text;
    const full = last && /\b(that|it|this|those|them)\b/i.test(q) ? `${last}. ${q}`.slice(-200) : q;
    const hit = facts.find(f => f[0].test(full));
    if (hit) go(hit[1]);
    setLoading(true);
    let reply = '';
    if (API) {
      try {
        const res = await fetch(`${API}/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: full }),
          signal: AbortSignal.timeout(60000),
        });
        if (res.ok) {
          const data = await res.json();
          if (!/i don.t know/i.test(data.answer)) reply = data.answer;
        }
      } catch {
        // server is off or slow: fall back to the local facts
      }
    }
    if (id !== chat.current) return; // chat was reset while waiting
    reply = reply || (hit ? hit[2] : '');
    setLoading(false);
    setEmotion(reply ? 'happy' : 'cry');
    say('doc', reply || unknown[Math.floor(Math.random() * unknown.length)]);
  };

  useEffect(() => {
    if (!sad) return;
    const c = setTimeout(() => setSad(false), 4000);
    return () => clearTimeout(c);
  }, [sad]);
  useEffect(() => {
    let timer = window.setTimeout(() => setAsleep(true), 8000);
    const look = (e: PointerEvent) => {
      ex.set((e.clientX / innerWidth - 0.5) * 6); ey.set((e.clientY / innerHeight - 0.2) * 4);
      setAsleep(false); clearTimeout(timer); timer = window.setTimeout(() => setAsleep(true), 8000);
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
      initial={false} animate={{ width: open ? width : 150 }} transition={ease}
      className="dock fixed inset-x-0 top-3 z-40 mx-auto max-w-[94vw] overflow-hidden rounded-3xl border border-line bg-card p-3 text-ink shadow-2xl">
      <div className="flex items-center gap-2">
        <button onClick={() => setHover(!hover)} aria-expanded={open} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left text-sm">
          <Eyes mood={mood} x={ex} y={ey} />
          <span aria-live="polite" className="truncate">{loading ? 'Thinking…' : running ? tour[step][1] : open ? 'Hi, I’m Doc!' : asleep ? 'Doc  z z' : 'Doc'}</span>
        </button>
        {ask && <button onClick={reset} aria-label="Reset chat" title="Reset chat" className={pill}><FaRotateRight /></button>}
        {ask && <button onClick={() => { setAsk(false); setHover(false); }} aria-label="Close" className={pill}><FaXmark /></button>}
      </div>
      <motion.div initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} transition={ease} inert={!open} className="overflow-hidden">
        {/* fixed width stops the buttons re-wrapping while the dock grows */}
        <div style={{ width: `calc(min(${width}px, 94vw) - 26px)` }}>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button onClick={() => { setAsk(false); setSad(running); setT(running ? -1 : 0); }} className={pill}>{running ? <><FaStop />{clock(t)} / {clock(TOTAL)}</> : <><FaPlay />Tour · {clock(TOTAL)}</>}</button>
            <button onClick={() => { setT(-1); setAsk(true); }} className={`${pill} !bg-blue !text-white`}><FaWandMagicSparkles />Ask Doc</button>
          </div>
          {ask ? (
            <div data-lenis-prevent className="pt-3">
              <div aria-live="polite" className="flex max-h-64 min-h-40 flex-col gap-2 overflow-y-auto rounded-2xl bg-paper p-3 text-sm">
                {log.map((m, i) => (
                  <p key={i} className={`max-w-[85%] rounded-2xl px-3 py-2 ${m.from === 'you' ? 'self-end bg-blue text-white' : 'self-start border border-line bg-card'}`}>{m.text}</p>
                ))}
                {loading && <p className="self-start rounded-2xl border border-line bg-card px-3 py-2">…</p>}
                <div ref={end} />
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">{chips.map(c => <button key={c} onClick={() => answer(c)} disabled={loading} className={pill}>{c}</button>)}</div>
              <input value={text} maxLength={200} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && !loading && text.trim() && answer(text.trim())} aria-label="Ask Doc" placeholder="Type a question, press Enter" className="mt-2 w-full rounded-full border border-line bg-paper px-4 py-2 text-sm outline-none focus:border-blue" />
            </div>
          ) : (
            <div className="mt-2 flex flex-wrap gap-1.5">{tour.map(([id]) => <button key={id} onClick={() => { setT(-1); go(id); }} className={pill}>{id}</button>)}</div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}