import { highlights } from './data';

export default function AboutBoxes() {
  return <div className="mt-8 grid gap-4 sm:grid-cols-2">{highlights.map(h => <div key={h} className="rounded-2xl border border-line bg-card px-4 py-3">{h}</div>)}</div>;
}