'use client';
// Small client pieces shared by /press, /for/<program> and /resume.
import {useEffect, useState} from 'react';
import {track} from '../desktop/track';

/** Records one page view, so opens of /for/<program> and /press show up in the admin. */
export function TrackView({path}: {path: string}) {
  useEffect(() => { track('view', {path, ref: document.referrer || undefined}); }, [path]);
  return null;
}

export function CopyButton({text, label = 'Copy', done = 'Copied', id}: {text: string; label?: string; done?: string; id: string}) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" className="ns-copy" onClick={async () => {
      try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1800); track('click', {path: '/press', target: `copy:${id}`}); } catch { /* clipboard blocked: the text is on the page to select */ }
    }}>
      <span aria-live="polite">{ok ? done : label}</span>
    </button>
  );
}

export function TrackedLink({href, path, target, className, children, external}: {href: string; path: string; target: string; className?: string; children: React.ReactNode; external?: boolean}) {
  return (
    <a href={href} className={className} {...(external ? {target: '_blank', rel: 'noopener'} : {})} onClick={() => track('click', {path, target})}>{children}</a>
  );
}

export function PrintButton({label}: {label: string}) {
  return <button type="button" className="ns-btn-line" onClick={() => window.print()}>{label}</button>;
}

/** A short form that lands in his Telegram, tagged with the program it came from. */
export function ProgramContact({program, path}: {program: string; path: string}) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState('sending'); setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: {'content-type': 'application/json'},
        body: JSON.stringify({name: f.get('name'), contact: f.get('contact'), message: `[${program}] ${f.get('message') || ''}`, website: f.get('website'), topic: 'Program'}),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || 'Could not send. Write me on Telegram instead.'); setState('idle'); return; }
      setState('sent'); track('click', {path, target: 'program:message'});
    } catch {
      setError('Could not send. Write me on Telegram instead.'); setState('idle');
    }
  }
  if (state === 'sent') return <p className="ns-for-note" role="status">Got it. It’s in my Telegram already, and I’ll reply within a day.</p>;
  return (
    <form className="ns-pform" onSubmit={submit}>
      <label className="ns-sr" htmlFor="pf-message">Message</label>
      <textarea id="pf-message" name="message" rows={4} required minLength={10} placeholder="A question, an interview slot, anything you need from me."/>
      <div className="ns-pform-row">
        <div>
          <label htmlFor="pf-name">Your name</label>
          <input id="pf-name" name="name" required minLength={2} autoComplete="name"/>
        </div>
        <div>
          <label htmlFor="pf-contact">Email or Telegram</label>
          <input id="pf-contact" name="contact" required minLength={3} autoComplete="email"/>
        </div>
      </div>
      <input className="ns-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
      {error && <p className="ns-error" role="alert">{error}</p>}
      <button className="ns-btn-wire" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send'}</button>
    </form>
  );
}

export function PageTop({path}: {path: string}) {
  return (
    <header className="ns-page-top">
      <a href="/" className="ns-brand">Nurbek Alisherov</a>
      <nav aria-label="Main">
        <a href="/#work">Work</a>
        <a href="/press" aria-current={path === '/press' ? 'page' : undefined}>Press kit</a>
        <a href="/resume" aria-current={path === '/resume' ? 'page' : undefined}>CV</a>
      </nav>
    </header>
  );
}
