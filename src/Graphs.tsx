import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FaGithub } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';

const USERS = { GitHub: '05-guruprakash', LeetCode: 'zappyy' };
type Tab = keyof typeof USERS;
type Day = { date: string; count: number };

async function load(tab: Tab): Promise<Day[]> {
  if (tab === 'GitHub') return (await (await fetch(`https://github-contributions-api.jogruber.de/v4/${USERS.GitHub}?y=last`)).json()).contributions;
  const raw = (await (await fetch(`https://leetcode-api-faisalshohag.vercel.app/${USERS.LeetCode}`)).json()).submissionCalendar;
  const cal: Record<string, number> = typeof raw === 'string' ? JSON.parse(raw) : raw;
  const first = Math.floor(Date.now() / 86400000) - 364;
  return Array.from({ length: 365 }, (_, i) => ({ date: new Date((first + i) * 86400000).toISOString().slice(0, 10), count: cal[(first + i) * 86400] ?? 0 }));
}

const tone = (n: number) => !n ? 'bg-line' : n < 3 ? 'bg-blue/30' : n < 6 ? 'bg-blue/60' : n < 10 ? 'bg-blue' : 'bg-orange-500';

export default function Graphs() {
  const [tab, setTab] = useState<Tab>('GitHub');
  const [data, setData] = useState<Partial<Record<Tab, Day[]>>>({});
  const [tip, setTip] = useState<{ d: Day; x: number; y: number } | null>(null);
  useEffect(() => { load(tab).then(v => setData(d => ({ ...d, [tab]: v }))).catch(() => {}); }, [tab]);
  const days = data[tab] ?? [];
  let run = 0;
  const longest = Math.max(0, ...days.map(d => (run = d.count ? run + 1 : 0)));
  const pad = days.length ? new Date(days[0].date).getUTCDay() : 0;
  return (
    <div>
      <div className="mb-6 flex gap-2">
        {(['GitHub', 'LeetCode'] as Tab[]).map(t => (
          <button key={t} onClick={() => { setTab(t); setTip(null); }} className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm ${t === tab ? 'border-blue bg-blue text-white' : 'border-line text-dim'}`}>
            {t === 'GitHub' ? <FaGithub /> : <SiLeetcode />}{t}
          </button>
        ))}
      </div>
      {!days.length && <p className="text-dim">Loading {tab}…</p>}
      <div className="overflow-x-auto py-2">
        <div key={tab} className="grid min-w-[600px] grid-flow-col grid-rows-7 gap-[3px]" onPointerLeave={() => setTip(null)}>
          {Array.from({ length: pad }, (_, i) => <span key={`p${i}`} />)}
          {days.map(d => <span key={d.date} onPointerMove={e => setTip({ d, x: e.clientX, y: e.clientY })} className={`aspect-square rounded-[3px] transition-transform hover:scale-150 ${tone(d.count)}`} />)}
        </div>
      </div>
      <p className="mt-4 text-sm text-dim">{days.reduce((s, d) => s + d.count, 0)} in the last year · longest streak {longest} days</p>
      {tip && createPortal(
        <div className="pointer-events-none fixed z-[70] border-2 border-blue bg-card px-3 py-1.5 text-xs whitespace-nowrap text-ink shadow-xl" style={{ left: Math.min(tip.x + 14, innerWidth - 190), top: tip.y + 16 }}>
          <b>{tip.d.count} {tab === 'GitHub' ? 'contributions' : 'submissions'}</b><br />{new Date(tip.d.date).toLocaleDateString('en-IN', { dateStyle: 'medium', timeZone: 'UTC' })}
        </div>, document.body)}
    </div>
  );
}