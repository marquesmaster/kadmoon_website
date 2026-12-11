'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { contactOptions, needBySlug } from '@/lib/content';
import { siteConfig } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-[16px] text-white placeholder:text-white/35 outline-none transition-colors focus:border-accent-soft focus:bg-white/10';
const label = 'mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-dim';

/** `compact` is the short version used in the floating panel: no size or need fields. */
export function ContactForm({ compact = false }: { compact?: boolean }) {
  const id = compact ? 'q' : 'f';
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const startedRef = useRef<number>(0);
  const [need, setNeed] = useState('');
  useEffect(() => {
    startedRef.current = Date.now();
    // /contact?service=<slug> preselects the matching option.
    const slug = new URLSearchParams(window.location.search).get('service');
    if (slug && needBySlug[slug]) setNeed(needBySlug[slug]);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    // Honeypot: a filled hidden field means a bot. Show success, send nothing.
    if (data.company_website) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    setError('');
    try {
      const res = await fetch(siteConfig.contactApi, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, startedAt: startedRef.current }),
      });
      if (res.status === 429) {
        setError('Too many requests. Please wait a moment and try again.');
        setStatus('error');
        return;
      }
      if (!res.ok) throw new Error('Request failed');
      // The lead is stored. Web3Forms only accepts submissions from a browser,
      // so the notification email is sent from here with the key the API
      // returned. Best-effort: a failure here never changes what the visitor sees.
      const body = (await res.json().catch(() => null)) as { web3forms?: string } | null;
      if (body?.web3forms) {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: body.web3forms,
            subject: `New lead: ${data.company} (${data.need || 'inquiry'})`,
            from_name: 'Kadmoon Website',
            name: data.name,
            email: data.email,
            replyto: data.email,
            company: data.company,
            size: data.size || '(not provided)',
            need: data.need || '(not provided)',
            message: data.message,
          }),
          signal: AbortSignal.timeout(10_000),
        }).catch(() => {});
      }
      setStatus('sent');
      form.reset();
      setNeed('');
    } catch {
      setError(`Something went wrong. Email us directly at ${siteConfig.email}.`);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className={`flex flex-col items-start justify-center ${compact ? 'min-h-[200px]' : 'min-h-[320px]'}`} role="status">
        <h3 className={`font-light tracking-tight text-white ${compact ? 'text-2xl' : 'text-3xl'}`}>Thanks. Your message is on its way.</h3>
        <p className="mt-4 max-w-md text-[17px] font-light leading-relaxed text-muted">
          We reply within one business day with a scoped plan.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-[15px] text-accent-soft underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>Name</label>
          <input id={`${id}-name`} name="name" required autoComplete="name" className={field} placeholder="Jane Doe" />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>Work email</label>
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={field} placeholder="jane@acme.com" />
        </div>
      </div>
      <div className={`grid gap-5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor={`${id}-company`} className={label}>Company</label>
          <input id={`${id}-company`} name="company" required autoComplete="organization" className={field} placeholder="Acme Corp" />
        </div>
        {compact ? null : (
        <div>
          <label htmlFor={`${id}-size`} className={label}>Company size</label>
          <select id={`${id}-size`} name="size" className={field} defaultValue="">
            <option value="" disabled>Select</option>
            {contactOptions.size.map((o) => (
              <option key={o} value={o} className="bg-raised">{o}</option>
            ))}
          </select>
        </div>
        )}
      </div>
      {compact ? null : (
      <div>
        <label htmlFor={`${id}-need`} className={label}>What you need</label>
        <select id={`${id}-need`} name="need" className={field} value={need} onChange={(e) => setNeed(e.target.value)}>
          <option value="" disabled>Select</option>
          {contactOptions.need.map((o) => (
            <option key={o} value={o} className="bg-raised">{o}</option>
          ))}
        </select>
      </div>
      )}
      <div>
        <label htmlFor={`${id}-message`} className={label}>Message</label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={compact ? 3 : 5}
          required
          className={`${field} resize-none`}
          placeholder="Tell us about the system, the process it supports, and where it hurts today."
        />
      </div>

      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center rounded-full bg-accent px-7 py-4 text-[17px] font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending' : 'Send project brief'}
      </button>

      {status === 'error' && error ? (
        <p role="alert" className="text-[15px] text-accent-soft">{error}</p>
      ) : null}
    </form>
  );
}
