import { useEffect, useState } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';

const USERS = { GitHub: '05-guruprakash', LeetCode: 'zappyy' };
type Tab = keyof typeof USERS;
type Day = { date: string; count: number };

async function load(tab: Tab): Promise<Day[]> {
  if (tab === 'GitHub') {
    const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${USERS.GitHub}?y=last`);
    if (!r.ok) throw new Error();
    return (await r.json()).contributions;
  }
  const raw = (await (await fetch(`https://leetcode-api-faisalshohag.vercel.app/${USERS.LeetCode}`)).json()).submissionCalendar;
  if (!raw) throw new Error();
  const cal: Record<string, number> = typeof raw === 'string' ? JSON.parse(raw) : raw;
  const today = Math.floor(Date.now() / 86400000);
  return Array.from({ length: 365 }, (_, i) => ({ date: new Date((today - 364 + i) * 86400000).toISOString().slice(0, 10), count: cal[(today - 364 + i) * 86400] ?? 0 }));
}

const tone = (n: number) => !n ? 'bg-line' : n < 3 ? 'bg-blue/30' : n < 6 ? 'bg-blue/60' : n < 10 ? 'bg-blue' : 'bg-orange-500';

export default function Graphs() {
  const [tab, setTab] = useState<Tab>('GitHub');
  const [data, setData] = useState<Partial<Record<Tab, Day[] | 'error'>>>({});
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => {
    load(tab).then(v => setData(d => ({ ...d, [tab]: v }))).catch(() => setData(d => ({ ...d, [tab]: 'error' })));
  }, [tab]);
  const got = data[tab], days = Array.isArray(got) ? got : [];
  let run = 0;
  const streaks = days.map(d => (run = d.count ? run + 1 : 0));
  const total = days.reduce((s, d) => s + d.count, 0);
  const best = Math.max(0, ...days.map(d => d.count));
  const pad = days.length ? new Date(days[0].date).getUTCDay() : 0;
  const h = hover === null ? null : days[hover];
  const start = hover === null ? 0 : Math.max(0, hover - ((hover + pad) % 7));

  return (
    <div>
      <div className="mb-6 flex gap-2">
        {(['GitHub', 'LeetCode'] as Tab[]).map(t => (
          <button key={t} onClick={() => { setTab(t); setHover(null); }} className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${t === tab ? 'border-blue bg-blue text-paper' : 'border-line text-dim'}`}>
            {t === 'GitHub' ? <FaGithub /> : <SiLeetcode />}{t}
          </button>
        ))}
      </div>
      {!got && <p className="text-dim">Loading…</p>}
      {got === 'error' && <p className="text-dim">Couldn't load {tab} right now.</p>}
      {days.length > 0 && (
        <div key={tab} className="transition duration-500 starting:translate-x-6 starting:opacity-0">
          <div className="overflow-x-auto py-2">
            <div className="grid min-w-[600px] grid-flow-col grid-rows-7 gap-[3px]" onMouseLeave={() => setHover(null)}>
              {Array.from({ length: pad }, (_, i) => <span key={`p${i}`} />)}
              {days.map((d, i) => <button key={d.date} aria-label={`${d.count} on ${d.date}`} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} className={`aspect-square rounded-[3px] transition-transform hover:scale-150 ${tone(d.count)}`} />)}
            </div>
          </div>
          <p aria-live="polite" className="mt-3 min-h-16 rounded-xl border border-line bg-card p-4 text-sm">
            {h && hover !== null
              ? <><b>{new Date(h.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' })}</b>: {h.count} {tab === 'GitHub' ? 'contributions' : 'submissions'}. Streak {streaks[hover]} days, {days.slice(start, start + 7).reduce((s, d) => s + d.count, 0)} that week{h.count === best && best > 0 ? ', your best day of the year' : ''}.</>
              : <span className="text-dim">Hover a square for insights.</span>}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3 text-center">
            {[['Total', total], ['Longest streak', Math.max(0, ...streaks)], ['Best day', best]].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-line p-3"><div className="font-display text-3xl">{v}</div><div className="text-xs text-dim">{k}</div></div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}