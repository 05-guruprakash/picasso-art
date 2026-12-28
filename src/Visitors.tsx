import { useEffect, useState } from 'react';

const DB = 'projects/portfolio-5dd32/databases/(default)/documents';
const API = `https://firestore.googleapis.com/v1/${DB}`;
type Latest = { country: string; lat: number; lon: number };

// rough continents: [lon, lat, lon radius, lat radius]
const land = [[-100, 48, 45, 20], [-88, 22, 14, 12], [-60, -10, 22, 22], [-66, -38, 9, 18], [-40, 74, 18, 10], [18, 10, 28, 24], [25, -20, 14, 16], [15, 52, 28, 14], [90, 52, 70, 22], [80, 22, 11, 15], [108, 22, 18, 16], [47, 25, 13, 12], [134, -25, 19, 12]];
const dots: [number, number][] = [];
for (let lon = -176; lon < 180; lon += 5) for (let lat = 80; lat > -55; lat -= 5)
  if (land.some(([x, y, rx, ry]) => ((lon - x) / rx) ** 2 + ((lat - y) / ry) ** 2 <= 1)) dots.push([lon, lat]);

async function record() {
  if (sessionStorage.getItem('visited')) return;
  sessionStorage.setItem('visited', '1');
  const day = new Date().toISOString().slice(0, 10);
  const post = (write: object) => fetch(`${API}:commit`, { method: 'POST', body: JSON.stringify({ writes: [write] }) });
  await post({ transform: { document: `${DB}/views/${day}`, fieldTransforms: [{ fieldPath: 'n', increment: { integerValue: '1' } }] } });
  const g = await (await fetch('https://get.geojs.io/v1/ip/geo.json')).json();
  await post({ update: { name: `${DB}/meta/latest`, fields: { country: { stringValue: g.country ?? 'Unknown' }, lat: { doubleValue: Number(g.latitude) || 0 }, lon: { doubleValue: Number(g.longitude) || 0 } } } });
}

export default function Visitors() {
  const [days, setDays] = useState<{ date: string; n: number }[]>([]);
  const [latest, setLatest] = useState<Latest | null>(null);
  useEffect(() => {
    (async () => {
      await record().catch(() => {});
      const dates = Array.from({ length: 7 }, (_, i) => new Date(Date.now() - (6 - i) * 86400000).toISOString().slice(0, 10));
      setDays(await Promise.all(dates.map(async date => {
        const r = await fetch(`${API}/views/${date}`);
        if (!r.ok && r.status !== 404) throw new Error();
        return { date, n: r.ok ? Number((await r.json()).fields.n.integerValue) : 0 };
      })));
      const r = await fetch(`${API}/meta/latest`);
      if (r.ok) { const f = (await r.json()).fields; setLatest({ country: f.country.stringValue, lat: f.lat.doubleValue, lon: f.lon.doubleValue }); }
    })().catch(() => {});
  }, []);
  const top = Math.max(1, ...days.map(d => d.n));
  const pts = days.map((d, i) => `${i * 50},${95 - (d.n / top) * 85}`).join(' ');
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-3xl border border-line bg-card p-7">
        <p className="text-sm text-dim">Views, last 7 days</p>
        <p className="my-2 text-4xl">{days.length ? days.reduce((s, d) => s + d.n, 0).toLocaleString('en-IN') : '…'}</p>
        <svg viewBox="-4 0 308 100" className="w-full text-blue">
          {days.length > 0 && <><polygon points={`0,100 ${pts} 300,100`} fill="currentColor" opacity="0.15" /><polyline points={pts} fill="none" stroke="currentColor" strokeWidth="2" /></>}
        </svg>
        <div className="flex justify-between text-xs text-dim"><span>{days[0]?.date.slice(5)}</span><span>{days[6] && `${days[6].n} today`}</span></div>
      </div>
      <div className="flex flex-col justify-between rounded-3xl border border-line bg-card p-7">
        <p className="text-sm text-dim">Latest visit</p>
        <svg viewBox="0 0 360 140" className="my-3 w-full">
          {dots.map(([x, y]) => <circle key={`${x},${y}`} cx={x + 180} cy={85 - y} r="1.6" className="fill-dim/40" />)}
          {latest && <circle cx={latest.lon + 180} cy={85 - latest.lat} r="4" className="animate-pulse fill-blue" />}
        </svg>
        <p>{latest?.country ?? 'No data yet'}</p>
      </div>
    </div>
  );
}