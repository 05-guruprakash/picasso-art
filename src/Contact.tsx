import { useState, type FormEvent } from 'react';
import { me } from './data';

export default function Contact() {
  const [status, setStatus] = useState<'' | 'sending' | 'sent' | 'failed'>('');
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${me.email}`, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!r.ok || String((await r.json()).success) !== 'true') throw new Error();
      form.reset(); setStatus('sent');
    } catch { setStatus('failed'); }
  };
  const field = 'w-full rounded-2xl border border-line bg-paper px-4 py-3 outline-none focus:border-blue';
  return (
    <form onSubmit={send} className="mb-6 space-y-3 rounded-3xl border border-line bg-card p-7">
      <input type="hidden" name="_subject" value="New message from your portfolio" />
      <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className={field} />
      <textarea name="message" required rows={4} placeholder="Your message" aria-label="Your message" data-lenis-prevent className={field} />
      <button disabled={status === 'sending'} className="cursor-pointer rounded-full bg-blue px-6 py-2.5 text-sm text-white disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p aria-live="polite" className="text-sm text-dim">{status === 'sent' ? 'Message sent. Thank you!' : status === 'failed' ? `Couldn’t send. Please email ${me.email} instead.` : ''}</p>
    </form>
  );
}