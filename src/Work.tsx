import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { animate, motion, useScroll, useTransform } from 'motion/react';
import { FaFile, FaFolder } from 'react-icons/fa6';

const gif = Object.values(import.meta.glob<string>('./assets/kibo*.gif', { eager: true, query: '?url', import: 'default' }))[0];
const TITLE = "font-['Orbitron'] tracking-wide", MONO = "font-['JetBrains_Mono']";

// Wrap words in **stars** to make them bold.
const projects = [
  { slug: 'tos', name: 'Tournament of Strategies', role: 'Frontend developer', status: 'Live', repo: '', live: 'https://tosedition5.web.app',
    intro: 'A multiplayer web game where many players take part in the same session at once.',
    points: ['Built the frontend in **React**.', 'Backed by **Python** and **Firestore**.', 'Handles **concurrent player sessions**.', 'Keeps a **shared game state** across players.', 'Pushes **real-time updates** so everyone stays in sync.'],
    stack: ['React', 'Python', 'Firestore'] },
  { slug: 'kibo', name: 'Kibo', role: 'Desktop app', status: '', repo: '05-guruprakash/kibo', live: '',
    intro: 'A desktop pet that lives on your screen and helps you learn.',
    points: ['Animated **cat, dog or bunny** that wanders your desktop.', '**16 behaviour states**, from idle and sleeping to chasing your cursor.', 'Mood system tied to **hunger, energy, happiness and boredom**.', 'Highlight text anywhere and press **Alt+Shift+A** to hear or explain it.', '**AI chat** window with history saved in SQLite.', 'Drag it anywhere; it reacts to your cursor.', 'Built with **Electron, React and TypeScript**.'],
    stack: ['Electron', 'React', 'TypeScript', 'SQLite'] },
  { slug: 'clubby', name: 'Clubby Club', role: 'Full stack developer', status: 'Live', repo: '05-guruprakash/clubby-club', live: 'https://gdg-7327.web.app/',
    intro: 'A university club management platform that serves live traffic.',
    points: ['**Join or leave clubs** instantly.', 'Chairpersons **approve requests and promote members**.', 'Central **event feed** with admin publishing tools.', '**Real-time chat rooms** for every club.', 'Temporary **event teams** with private chat.', '**Hybrid persistence** across Local Storage and Firestore.', '**Self-healing memberships** repair out-of-sync records.'],
    stack: ['React', 'Node', 'Firestore'] },
  { slug: 'fingrid', name: 'FinGrid', role: 'Backend developer', status: 'Team project', repo: '05-guruprakash/production-grade-bank-app', live: '',
    intro: 'A security-first online banking system.',
    points: ['Separate flows for **customers, operations users and an admin**.', '**Atomic fund transfers** with beneficiary management.', 'Admin controls **users, assignments and the transfer limit**.', 'Every sensitive action lands in an **audit trail**.', '**Session cookies and CSRF tokens**, authorised on the backend.', '**OpenTelemetry** traces exported to New Relic.', 'I owned the **admin side, validation and error handling**.'],
    stack: ['Go', 'Gin', 'PostgreSQL', 'OpenTelemetry'] },
  { slug: 'cleanmaxx', name: 'CleanMaxx', role: 'Backend developer', status: 'In development', repo: '05-guruprakash/Social-Oriented-project', live: '',
    intro: 'Community-driven waste reporting with rewards for keeping places clean.',
    points: ['Dashboards for **citizens, cleaners and admins**.', 'Waste reports with **image uploads** to object storage.', '**AI checks** classify waste and verify cleaned spots.', '**RabbitMQ** events drive rewards and notifications.', '**Idempotent reward** records, so no report pays twice.', '**Redis** caches the leaderboard and stats.', 'Companion **React Native** app with maps.'],
    stack: ['NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'RabbitMQ', 'Docker'] },
];

type Commit = { sha: string; message: string };
type Info = { files: { name: string; type: string }[]; commits: Commit[] };
type ApiCommit = { sha: string; commit: { message: string } };
const cache = new Map<string, Promise<Info | null>>();

async function fetchRepo(repo: string): Promise<Info | null> {
  const key = `gh3:${repo}`;
  const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
  if (saved && Date.now() - saved.at < 3600000) return saved.info;
  try {
    const get = async (p: string) => { const r = await fetch(`https://api.github.com/repos/${repo}/${p}`); if (!r.ok) throw new Error(); return r.json(); };
    const [files, commits] = await Promise.all([get('contents'), get('commits?per_page=5')]);
    const info: Info = {
      files: (files as Info['files']).map(f => ({ name: f.name, type: f.type })).sort((a, b) => a.type.localeCompare(b.type)),
      commits: (commits as ApiCommit[]).map(c => ({ sha: c.sha.slice(0, 7), message: c.commit.message.split('\n')[0] })),
    };
    localStorage.setItem(key, JSON.stringify({ at: Date.now(), info }));
    return info;
  } catch {
    return saved?.info ?? null;
  }
}

// small card that follows the mouse
function Peek({ url, repo, view }: { url: string; repo: string; view: 'Code' | 'Commits' }) {
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  const [info, setInfo] = useState<Info | null>();
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    setAt({ x: e.clientX, y: e.clientY });
    if (!cache.has(repo)) cache.set(repo, fetchRepo(repo));
    cache.get(repo)!.then(setInfo);
  };
  return (
    <>
      <a href={url} target="_blank" rel="noreferrer" onPointerMove={move} onPointerLeave={() => setAt(null)} className="border-b border-dotted border-dim pb-0.5 hover:border-blue hover:text-blue">{view}</a>
      {at && createPortal(
        <div className={`pointer-events-none fixed z-[70] w-56 rounded-lg border border-[#30363d] bg-[#0d1117] p-2 text-[10px] leading-5 text-[#e6edf3] shadow-2xl ${MONO}`}
          style={{ left: Math.min(at.x + 12, innerWidth - 232), top: at.y > innerHeight - 170 ? at.y - 150 : at.y + 12 }}>
          {!info ? <p>{info === null ? 'GitHub is busy. Click to open.' : 'loading…'}</p>
            : view === 'Code' ? info.files.slice(0, 6).map(f => <p key={f.name} className="flex items-center gap-1.5">{f.type === 'dir' ? <FaFolder className="shrink-0 text-[#7dd3fc]" /> : <FaFile className="shrink-0 text-[#8b949e]" />}<span className="truncate">{f.name}</span></p>)
            : info.commits.map(c => <p key={c.sha} className="flex gap-1.5"><span className="text-[#7ee787]">{c.sha}</span><span className="truncate">{c.message}</span></p>)}
        </div>, document.body)}
    </>
  );
}

const load = (src: string) => new Promise<number>((ok, fail) => {
  const img = new Image();
  img.onload = () => ok(img.naturalWidth);
  img.onerror = fail;
  img.src = src;
});

// Your screenshot in public/previews wins, then the live site, then GitHub's repo card
async function findShot(slug: string, live: string, repo: string) {
  const own = `/previews/${slug}.png`;
  if (await load(own).catch(() => 0)) return own;
  if (!live) return `https://opengraph.githubassets.com/1/${repo}`;
  for (let n = 0; n < 10; n++) {
    const shot = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(live)}?w=800&h=500&r=${n}`;
    if ((await load(shot).catch(() => 0)) > 400) return shot; // 400px is the "generating" placeholder
    await new Promise(done => setTimeout(done, 3000));
  }
  return '';
}

function Thumb({ slug, name, live, repo }: { slug: string; name: string; live: string; repo: string }) {
  const [src, setSrc] = useState(slug === 'kibo' && gif ? gif : '');
  useEffect(() => { if (!(slug === 'kibo' && gif)) findShot(slug, live, repo).then(setSrc); }, [slug, live, repo]);
  return src
    ? <img src={src} alt={`${name} preview`} className="size-full object-cover object-top transition duration-700 group-hover:scale-105" />
    : <span className="grid size-full place-items-center p-3 text-center text-sm text-dim">{name}</span>;
}

// title "decodes" when it scrolls into view
function Decode({ text }: { text: string }) {
  const [out, setOut] = useState(text);
  const run = () => animate(0, text.length, { duration: 0.9, ease: 'linear', onUpdate: v => setOut(text.split('').map((c, i) => (i < v || c === ' ' ? c : '01<>/#_'[Math.floor(Math.random() * 7)])).join('')), onComplete: () => setOut(text) });
  return <motion.h3 onViewportEnter={run} aria-label={text} className={`mt-1 text-xl ${TITLE}`}>{out}</motion.h3>;
}

const Line = ({ at, className, children }: { at: number; className?: string; children: ReactNode }) => (
  <motion.div initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: at }} className={className}>{children}</motion.div>
);

const Terminal = () => (
  <div className={`mb-6 rounded-2xl border border-line bg-[#0d1117] p-4 text-xs text-[#e6edf3] ${MONO}`}>
    <div className="mb-3 flex gap-1.5">{['#ff5f57', '#febc2e', '#28c840'].map(c => <span key={c} style={{ background: c }} className="size-2.5 rounded-full" />)}</div>
    <Line at={0.2}>$ ls ~/projects</Line>
    <Line at={0.7} className="my-1 flex flex-wrap gap-x-4 gap-y-1 text-[#7dd3fc]">{projects.map(p => <a key={p.slug} href={`#p-${p.slug}`} className="hover:underline">{p.slug}/</a>)}</Line>
    <Line at={1.3}>$ echo "pick one"<span className="ml-1 animate-pulse">▌</span></Line>
  </div>
);

const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
};

const bold = (s: string) => s.split('**').map((part, i) => (i % 2 ? <b key={i} className="font-semibold text-ink">{part}</b> : part));

function Project({ p }: { p: (typeof projects)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const url = `https://github.com/${p.repo}`;
  return (
    <motion.article id={`p-${p.slug}`} initial={{ opacity: 0, y: 60, rotateX: -14, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.15 }}
      style={{ transformPerspective: 1000 }} onPointerMove={spot} className="magic group relative grid items-start gap-6 rounded-2xl border border-line bg-card p-5 font-['Space_Grotesk'] md:grid-cols-[280px_1fr]">
      <div ref={ref} className="beam relative aspect-[16/10] overflow-hidden rounded-xl bg-paper">
        <motion.div style={{ y }} className="size-full scale-110"><Thumb slug={p.slug} name={p.name} live={p.live} repo={p.repo} /></motion.div>
      </div>
      <div>
        <p className={`text-[10px] tracking-widest text-blue uppercase ${MONO}`}>{p.role}{p.status && ` // ${p.status}`}</p>
        <Decode text={p.name} />
        <p className="mt-2 text-dim">{p.intro}</p>
        <ul className="mt-2 space-y-1 text-sm text-dim">{p.points.map((t, i) => <li key={t}><Line at={i * 0.08} className="flex gap-2"><span className="text-blue">▹</span><span>{bold(t)}</span></Line></li>)}</ul>
        <div className="mt-3 flex flex-wrap gap-2">{p.stack.map(s => <span key={s} className={`rounded-md border border-line px-2 py-0.5 text-[10px] ${MONO}`}>{s}</span>)}</div>
        <div className={`mt-4 flex gap-5 text-xs ${MONO}`}>
          {p.repo && <Peek url={url} repo={p.repo} view="Code" />}
          {p.repo && <Peek url={`${url}/commits`} repo={p.repo} view="Commits" />}
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="border-b border-dotted border-dim pb-0.5 hover:border-blue hover:text-blue">Live ↗</a>}
        </div>
      </div>
    </motion.article>
  );
}

export default function Work() {
  return (
    <div className="space-y-5">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Space+Grotesk:wght@400;600&family=JetBrains+Mono:wght@400;600&display=swap" />
      <Terminal />
      {projects.map(p => <Project key={p.slug} p={p} />)}
    </div>
  );
}