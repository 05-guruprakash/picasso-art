import { useEffect, useState, type FormEvent, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { feel, sentiment } from './mood';

const API = 'https://firestore.googleapis.com/v1/projects/portfolio-5dd32/databases/(default)/documents/tiles';
const colors = ['#2E2EFF', '#E0245E', '#F28C28', '#00876F', '#7A3FD1', '#1F4D40'];
type Tile = { id: string; name: string; text: string; color: string };
type Doc = { name: string; fields: Partial<Record<'name' | 'text' | 'color', { stringValue: string }>> };

// Fixed flower garden: every cell is one slot for a review, filled from each bloom's centre outwards
const hues = ['#f28c28', '#e4572e', '#e8798f', '#f6c945', '#8fb8d8', '#f3c6b4'];
const blooms = [[0, 0], [11, 2], [-11, 2], [5, -10], [-6, -10], [6, 11], [-6, 11], [17, -8], [-17, -8], [17, 12], [-17, 12]];
const ends: number[] = []; // slot count after each bloom
const slots = (() => {
  const map = new Map<string, { x: number; y: number; ghost: string }>();
  blooms.forEach(([cx, cy], i) => {
    const cells: { x: number; y: number; d: number; ghost: string }[] = [];
    for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) {
      const d = Math.hypot(x, y), a = Math.atan2(y, x);
      const petal = d <= 5 * (0.72 + 0.28 * Math.cos(5 * a + i));
      const leaf = !petal && d <= 6.2 && (x * 7 + y * 3 + 60) % 4 < 2;
      if (petal || leaf) cells.push({ x: cx + x, y: cy + y, d, ghost: leaf ? '#3f7a5c' : d < 1.5 ? '#7a3f1d' : d < 2.6 ? '#ffd77a' : hues[i % 6] });
    }
    cells.sort((p, q) => p.d - q.d).forEach(c => { const k = `${c.x},${c.y}`; if (!map.has(k)) map.set(k, c); });
    ends.push(map.size);
  });
  return [...map.values()];
})();
type Tip = { tile: Tile; x: number; y: number };
const LIMIT = 3; // reviews per browser

export default function Billboard() {
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [tip, setTip] = useState<Tip | null>(null);
  const [pinned, setPinned] = useState<Tip | null>(null);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [color, setColor] = useState(colors[0]);
  const [used, setUsed] = useState(() => Number(localStorage.getItem('tile')) || 0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API}?pageSize=300&orderBy=at%20desc`).then(r => r.json()).then(j => setTiles((j.documents ?? []).map((d: Doc) => ({ id: d.name, name: d.fields.name?.stringValue ?? 'Anonymous', text: d.fields.text?.stringValue ?? '', color: d.fields.color?.stringValue ?? colors[0] })))).catch(() => {});
  }, []);

  const ordered = [...tiles].reverse();
  const box = pinned ?? tip;
  // show only as many blooms as the reviews need, so the board grows with them
  const shown = slots.slice(0, ends.find(e => e > tiles.length) ?? slots.length);
  const xs = shown.map(s => s.x), ys = shown.map(s => s.y);
  const left = Math.min(...xs) * 12 - 4, top = Math.min(...ys) * 12 - 4;
  const w = (Math.max(...xs) + 1) * 12 + 4 - left, h = (Math.max(...ys) + 1) * 12 + 4 - top;
  useEffect(() => {
    if (!pinned) return;
    const close = () => setPinned(null);
    addEventListener('scroll', close, { once: true });
    return () => removeEventListener('scroll', close);
  }, [pinned]);

  const add = async (e: FormEvent) => {
    e.preventDefault();
    const tile = { name: name.trim(), text: text.trim(), color };
    if (!tile.name || !tile.text || busy || used >= LIMIT) return;
    setBusy(true); setError('');
    try {
      const fields = { name: { stringValue: tile.name }, text: { stringValue: tile.text }, color: { stringValue: color }, at: { timestampValue: new Date().toISOString() } };
      const r = await fetch(API, { method: 'POST', body: JSON.stringify({ fields }) });
      if (!r.ok) throw new Error();
      localStorage.setItem('tile', String(used + 1)); setUsed(used + 1); setText(''); feel(sentiment(tile.text));
      setTiles(t => [{ id: String(Date.now()), ...tile }, ...t]);
    } catch { setError('Couldn’t add your tile. Please try again.'); }
    setBusy(false);
  };

  const field = 'rounded-full border border-line bg-paper px-4 py-2.5 outline-none focus:border-blue';
  return (
    <div className="rounded-3xl border border-line bg-card p-6">
      {used >= LIMIT ? <p className="mb-5 text-dim">You’ve added all {LIMIT} of your reviews. Thank you!</p> : (
        <form onSubmit={add} className="mb-5 space-y-3">
          <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
            <input value={name} onChange={e => setName(e.target.value)} maxLength={30} required placeholder="Your name" aria-label="Your name" className={field} />
            <input value={text} onChange={e => setText(e.target.value)} maxLength={15} required placeholder="Review, up to 15 letters" aria-label="Your review" className={field} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {colors.map(c => <button type="button" key={c} aria-label={`Colour ${c}`} aria-pressed={c === color} onClick={() => setColor(c)} style={{ background: c }} className={`size-7 cursor-pointer rounded-md ${c === color ? 'ring-2 ring-ink ring-offset-2 ring-offset-card' : ''}`} />)}
            <button disabled={busy} className="ml-auto cursor-pointer rounded-full bg-blue px-5 py-2 text-sm text-white disabled:opacity-60">{busy ? 'Adding…' : 'Add tile'}</button>
          </div>
          <p aria-live="polite" className="text-sm text-dim">{error || `${LIMIT - used} of ${LIMIT} reviews left`}</p>
        </form>
      )}
      <div className="py-2" onScroll={() => { setTip(null); setPinned(null); }}>
        <svg viewBox={`${left} ${top} ${w} ${h}`} style={{ width: w }} className="mx-auto block h-auto max-w-full" onPointerLeave={() => setTip(null)}>
          {shown.map((s, i) => {
            const t = ordered[i];
            const show = (e: PointerEvent) => t && { tile: t, x: e.clientX, y: e.clientY };
            return <rect key={i} x={s.x * 12} y={s.y * 12} width="11" height="11" rx="2" fill={t ? t.color : s.ghost} opacity={t ? 1 : 0.22}
              onPointerMove={e => setTip(show(e) || null)} onClick={e => setPinned(t ? { tile: t, x: e.clientX, y: e.clientY } : null)}
              className={t ? 'origin-center cursor-pointer transition-transform [transform-box:fill-box] hover:scale-150' : ''} />;
          })}
        </svg>
      </div>
      <p className="text-sm text-dim">{tiles.length} reviews in the garden. Hover for the name, click for the review.</p>
      {box && createPortal(
        <div onClick={() => setPinned(null)} className={`fixed z-[70] border-2 border-blue bg-card px-3 py-1.5 text-xs whitespace-nowrap text-ink shadow-xl ${pinned ? 'cursor-pointer' : 'pointer-events-none'}`} style={{ left: Math.min(box.x + 14, innerWidth - 190), top: box.y + 16 }}>
          <b>{box.tile.name}</b>{pinned && <><br />{box.tile.text}</>}
        </div>, document.body)}
    </div>
  );
}