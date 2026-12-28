import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { FaArrowUpRightFromSquare, FaFile, FaFolder, FaGithub } from 'react-icons/fa6';

const gif = Object.values(import.meta.glob<string>('./assets/kibo*.gif', { eager: true, query: '?url', import: 'default' }))[0];

// Paste your repo links into the empty ones
const projects = [
  { name: 'Tournament of Strategies', repo: '', live: 'https://tosedition5.web.app', frame: true, stack: 'React, Python, Firestore', text: 'A multiplayer web game with shared, real-time game state.' },
  { name: 'Kibo', repo: '05-guruprakash/kibo', live: '', frame: false, stack: 'Electron, React, TypeScript', text: 'A desktop companion app.' },
  { name: 'Clubby Club', repo: '05-guruprakash/clubby-club', live: 'https://gdg-7327.web.app/', frame: true, stack: 'React, Node, Firestore', text: 'Club management with events, live registration and role-based access.' },
  { name: 'FinGrid', repo: '05-guruprakash/production-grade-bank-app', live: '', frame: false, stack: 'Go, Gin, PostgreSQL, OpenTelemetry', text: 'A banking backend with atomic transfers and an audit trail.' },
  { name: 'CleanMaxx', repo: '05-guruprakash/Social-Oriented-project', live: '', frame: false, stack: 'NestJS, Prisma, RabbitMQ, Docker', text: 'A waste management site, currently in development.' },
];

type Info = { files: { name: string; type: string }[]; dates: number[] };

function useRepo(repo: string) {
  const [info, setInfo] = useState<Info | null>(null);
  useEffect(() => {
    if (!repo) return;
    const get = async (p: string) => { const r = await fetch(`https://api.github.com/repos/${repo}/${p}`); if (!r.ok) throw new Error(); return r.json(); };
    (async () => {
      const saved = JSON.parse(localStorage.getItem(`repo:${repo}`) ?? 'null');
      if (saved && Date.now() - saved.at < 3600000) return setInfo(saved.info);
      const [files, commits] = await Promise.all([get('contents'), get('commits?per_page=100')]);
      const next: Info = { files: files.map((f: Info['files'][number]) => ({ name: f.name, type: f.type })), dates: commits.map((c: { commit: { author: { date: string } } }) => Date.parse(c.commit.author.date)) };
      localStorage.setItem(`repo:${repo}`, JSON.stringify({ at: Date.now(), info: next }));
      setInfo(next);
    })().catch(() => setInfo(null));
  }, [repo]);
  return info;
}

function Bars({ dates }: { dates: number[] }) {
  const min = Math.min(...dates), span = Math.max(...dates) - min || 1;
  const bins = Array<number>(24).fill(0);
  dates.forEach(d => bins[Math.min(23, Math.floor(((d - min) / span) * 24))]++);
  const top = Math.max(...bins);
  return (
    <div className="mt-5 flex items-end gap-3">
      <div className="flex h-10 items-end gap-1">
        {bins.map((n, i) => <motion.span key={i} title={`${n} commits`} initial={{ height: 2 }} whileInView={{ height: Math.max(2, (n / top) * 40) }} transition={{ delay: i * 0.03 }} className="w-1.5 bg-blue/70 hover:bg-orange-500" />)}
      </div>
      <span className="text-xs text-dim">{dates.length === 100 ? '100+' : dates.length} commits</span>
    </div>
  );
}

function Project({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const repo = p.repo.replace(/^https?:\/\/github\.com\//, '').replace(/(\.git)?\/*$/, '');
  const info = useRepo(repo);
  const btn = 'flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-2 text-sm hover:border-blue hover:text-blue';
  return (
    <article ref={ref} className="mb-28 grid items-center gap-8 md:grid-cols-2">
      <motion.div style={{ y }} className={`aspect-[16/11] overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-black/10 ${i % 2 ? 'md:order-2' : ''}`}>
        {p.frame ? <iframe src={p.live} title={p.name} tabIndex={-1} loading="lazy" className="pointer-events-none h-[300%] w-[300%] origin-top-left scale-[0.33334] bg-white" />
          : p.name === 'Kibo' && gif ? <img src={gif} alt="Kibo demo" className="size-full object-cover" />
          : (
            <div className="p-4 font-mono text-xs">
              <p className="mb-2 border-b border-line pb-2 font-semibold">{repo || p.name}</p>
              {!info && <p className="text-dim">Code preview unavailable</p>}
              {info?.files.slice(0, 9).map(f => <p key={f.name} className="flex items-center gap-2 py-1">{f.type === 'dir' ? <FaFolder className="text-blue" /> : <FaFile className="text-dim" />}{f.name}</p>)}
            </div>
          )}
      </motion.div>
      <div>
        <h3 className="text-4xl">{p.name}</h3>
        <p className="mt-3 text-dim">{p.text}</p>
        <p className="mt-3 text-sm">{p.stack}</p>
        {info && info.dates.length > 0 && <Bars dates={info.dates} />}
        <div className="mt-5 flex gap-3">
          {repo && <a className={btn} href={`https://github.com/${repo}`} target="_blank" rel="noreferrer"><FaGithub />Code</a>}
          {p.live && <a className={btn} href={p.live} target="_blank" rel="noreferrer"><FaArrowUpRightFromSquare />Live</a>}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return <>{projects.map((p, i) => <Project key={p.name} p={p} i={i} />)}</>;
}