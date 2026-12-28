import { useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { me } from './data';
import { feel } from './mood';

// Free key from https://web3forms.com, sent to your email
const ACCESS_KEY = 'a2d38e8c-6605-4900-b3bf-44912dd081e8';

export default function Contact() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true); setError('');
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), access_key: ACCESS_KEY, subject: 'New message from your portfolio' }) });
      const j = await r.json();
      if (!r.ok || String(j.success) !== 'true') throw new Error(j.message);
      form.reset(); setSent(true); feel('love');
    } catch (err) { setError(`${err instanceof Error && err.message ? err.message : 'Couldn’t send.'} You can also email ${me.email}.`); feel('cry'); }
    setBusy(false);
  };
  const field = 'w-full rounded-2xl border border-line bg-paper px-4 py-3 outline-none focus:border-blue';
  return (
    <form onSubmit={send} className="mb-6 space-y-3 rounded-3xl border border-line bg-card p-7">
      <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className={field} />
      <textarea name="message" required rows={4} placeholder="Your message" aria-label="Your message" data-lenis-prevent className={field} />
      <button disabled={busy} className="cursor-pointer rounded-full bg-blue px-6 py-2.5 text-sm text-white disabled:opacity-60">{busy ? 'Sending…' : 'Send message'}</button>
      <p aria-live="polite" className="text-sm text-dim">{error}</p>
      {sent && createPortal(
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/50 p-6" onClick={() => setSent(false)}>
          <motion.div role="alertdialog" aria-label="Message sent" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }} className="rounded-3xl border-2 border-blue bg-card p-8 text-center text-ink shadow-2xl">
            <p className="text-5xl">🌸</p><p className="mt-3 text-2xl">Mail sent!</p><p className="mt-1 text-dim">Thank you, I’ll get back to you.</p>
            <button type="button" autoFocus className="mt-5 cursor-pointer rounded-full bg-blue px-6 py-2 text-sm text-white">Close</button>
          </motion.div>
        </div>, document.body)}
    </form>
  );
}