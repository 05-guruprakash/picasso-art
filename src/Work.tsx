import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { FaArrowUpRightFromSquare, FaFile, FaFolder, FaGithub } from 'react-icons/fa6';
import { projects } from './data';

// FILL THESE as 'owner/repo' (public repos only)
const REPOS: Record<string, string> = {
  'FinGrid': 'https://github.com/05-guruprakash/production-grade-bank-app',
  'CleanMaxx': 'https://github.com/05-guruprakash/Social-Oriented-project',
  'Clubby Club': 'https://github.com/05-guruprakash/clubby-club',
  'Tournament of Strategies': '',
};
const LIVE: Record<string, string> = { 'Tournament of Strategies': 'https://tosedition5.web.app' };

type Info = { files: { name: string; type: string }[]; dates: number[] };

function useRepo(repo: string) {
  const [info, setInfo] = useState<Info | 'error' | null>(null);
  useEffect(() => {
    if (!repo) return;
    const key = `repo:${repo}`;
    const get = async (path: string) => {
      const r = await fetch(`https://api.github.com/repos/${repo}/${path}`);
      if (!r.ok) throw new Error();
      return r.json();
    };
    const load = async (): Promise<Info> => {
      const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
      if (saved && Date.now() - saved.at < 3600000) return saved.info;
      const [files, commits] = await Promise.all([get('contents'), get('commits?per_page=100')]);
      const next: Info = {
        files: files.map((f: { name: string; type: string }) => ({ name: f.name, type: f.type })),
        dates: commits.map((c: { commit: { author: { date: string } } }) => Date.parse(c.commit.author.date)),
      };
      localStorage.setItem(key, JSON.stringify({ at: Date.now(), info: next }));
      return next;
    };
    load().then(setInfo).catch(() => setInfo('error'));
  }, [repo]);
  return info;
}

function Spark({ dates }: { dates: number[] }) {
  const min = Math.min(...dates), span = Math.max(...dates) - min || 1;
  const bins = Array<number>(16).fill(0);
  dates.forEach(d => bins[Math.min(15, Math.floor(((d - min) / span) * 16))]++);
  const top = Math.max(...bins, 1);
  const line = bins.map((n, i) => `${i ? 'L' : 'M'}${i * 20} ${44 - (n / top) * 40}`).join(' ');
  return (
    <div className="mt-5">
      <svg viewBox="0 0 300 48" className="h-12 w-full overflow-visible">
        <motion.path d={line} fill="none" stroke="var(--blue)" strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
      </svg>
      <p className="text-xs text-dim">{dates.length === 100 ? 'Last 100' : dates.length} commits</p>
    </div>
  );
}

function Project({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const slow = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const repo = (REPOS[p.name] ?? '').replace(/^https?:\/\/github\.com\//, '').replace(/(\.git)?\/*$/, ''), live = LIVE[p.name] || p.live;
  const info = useRepo(repo);
  const data = info && info !== 'error' ? info : null;
  return (
    <article ref={ref} className="mb-28 grid items-center gap-8 md:grid-cols-2">
      <motion.div style={{ y }} className={`aspect-[16/11] overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-black/10 ${i % 2 ? 'md:order-2' : ''}`}>
        {LIVE[p.name] ? (
          <a href={live} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`} className="relative block size-full overflow-hidden">
            <iframe src={LIVE[p.name]} title={p.name} tabIndex={-1} loading="lazy" className="pointer-events-none h-[300%] w-[300%] origin-top-left scale-[0.33334] bg-white" />
          </a>
        ) : (
          <a href={repo ? `https://github.com/${repo}` : undefined} target="_blank" rel="noreferrer" className="block size-full p-4 font-mono text-xs">
            <p className="mb-2 flex items-center gap-2 border-b border-line pb-2 font-semibold"><FaGithub />{repo || p.name}</p>
            {!data && <p className="text-dim">{!repo ? 'Add the repo in Work.tsx' : info === 'error' ? 'Repo unavailable right now' : 'Loading code…'}</p>}
            {data?.files.slice(0, 9).map((f, k) => (
              <motion.p key={f.name} initial={{ x: -20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: k * 0.06 }} className="flex items-center gap-2 py-1 hover:text-blue">
                {f.type === 'dir' ? <FaFolder className="text-blue" /> : <FaFile className="text-dim" />}{f.name}
              </motion.p>
            ))}
          </a>
        )}
      </motion.div>
      <motion.div style={{ y: slow }}>
        <h3 className="text-4xl">{p.name}</h3>
        <p className="mt-3 text-dim">{p.summary} {p.detail}</p>
        <p className="mt-3 text-sm">{p.stack}</p>
        {data && data.dates.length > 0 && <Spark dates={data.dates} />}
        <div className="mt-5 flex gap-3">
          {repo && <a href={`https://github.com/${repo}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm"><FaGithub />Repo</a>}
          {live && <a href={live} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm"><FaArrowUpRightFromSquare />Live</a>}
        </div>
      </motion.div>
    </article>
  );
}

export default function Work() {
  return <>{projects.map((p, i) => <Project key={p.name} p={p} i={i} />)}</>;
}