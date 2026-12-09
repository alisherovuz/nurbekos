'use client';

import {useEffect, useRef, useState} from 'react';
import {track} from '../desktop/track';
import {awards, links, stats, story, storyButtons, storyPhotos, topics, work} from './content';

function Counter({to, prefix, suffix, decimals, run, delay}: {to: number; prefix: string; suffix: string; decimals: number; run: boolean; delay: number}) {
  // k = 1 on the server, so Google and link previews see the real number, not 0.
  const [k, setK] = useState(1);
  const reduce = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => { if (!reduce()) setK(0); }, []);
  useEffect(() => {
    if (!run || reduce()) { if (run) setK(1); return; }
    let id = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const x = Math.max(0, Math.min(1, (now - start) / 1800));
      setK(1 - Math.pow(1 - x, 4));
      if (x < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [run, delay]);
  const value = k >= 1 ? String(to) : (to * k).toFixed(decimals);
  return <span className={k >= 1 ? 'nb-n-done' : ''}>{prefix}{value}{suffix}</span>;
}

function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setRun(true); return; }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setRun(true); io.disconnect(); } }, {threshold: 0.3});
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="nb-stats nb-up nb-d4">
      {stats.map((s, i) => (
        <div key={s.label} className="nb-stat">
          <div className="nb-stat-n"><Counter {...s} run={run} delay={i * 220}/></div>
          <div className="nb-stat-l">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

const Icon = {
  telegram: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>,
  linkedin: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
  cv: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>,
  medal: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b07d12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>,
};

function About() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const last = story.length + 1; // 0 = intro, 1..n = chapters, n+1 = photos
  const go = (to: number) => {
    setDir(to > step ? 1 : -1);
    setStep(to);
    track('click', {path: '/', target: `story:${to}`});
  };
  const next = () => go(step >= last ? 0 : step + 1);
  const chapter = step >= 1 && step <= story.length ? story[step - 1] : null;
  return (
    <section id="about" className="nb-wrap nb-section">
      <div className="nb-about">
        <img className="nb-zoom nb-about-photo" src="/media/site/about-stage.webp" alt="Nurbek speaking on stage" loading="lazy"/>
        <div className="nb-about-text">
          <p className="nb-eyebrow">About me</p>
          <div key={step} className={dir > 0 ? 'nb-slide-r' : 'nb-slide-l'} aria-live="polite">
            {step === 0 && (
              <>
                <blockquote className="nb-quote">“Amazing. There's no way this small thing can actually work.”</blockquote>
                <p className="nb-lead">That's what I thought as a kid, watching my grandpa put things back together. Since then I've taken apart radios, printers and one very unlucky DVD player. Now I build products for students in Central Asia instead. Still early, still a lot to fix, but it's a good feeling.</p>
              </>
            )}
            {chapter && (
              <div className="nb-chapter">
                <span className="nb-chapter-l">{chapter.label}</span>
                <p>{chapter.text}</p>
              </div>
            )}
            {step === last && (
              <div className="nb-photos">
                {storyPhotos.map(p => <img key={p.src} src={p.src} alt={p.alt} loading="lazy"/>)}
              </div>
            )}
          </div>
          <div className="nb-story-nav">
            {step > 0 && <button type="button" className="nb-btn-round" aria-label="Back" onClick={() => go(step - 1)}>←</button>}
            <button type="button" className="nb-btn-dark" onClick={next}>{storyButtons[step]}</button>
            <span className="nb-dots" aria-label={`Part ${step + 1} of ${last + 1}`}>
              {Array.from({length: last + 1}, (_, j) => <span key={j} className={j === step ? 'on' : ''}/>)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkSection() {
  const [tab, setTab] = useState<'all' | 'started' | 'teams'>('all');
  const [all, setAll] = useState(false);
  const list = work.filter(w => tab === 'all' || w.kind === tab);
  const shown = all ? list : list.slice(0, 6);
  const tabs: [typeof tab, string][] = [['all', 'All'], ['started', 'Things I started'], ['teams', 'Teams I joined']];
  return (
    <section id="work" className="nb-band">
      <div className="nb-wrap nb-section">
        <h2 className="nb-h2 nb-center">Work</h2>
        <p className="nb-sub nb-center">Things I started, and teams I've been lucky to build with.</p>
        <div className="nb-tabs" role="tablist">
          {tabs.map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        <div className="nb-cards">
          {shown.map(w => {
            const body = (
              <>
                <div className="nb-card-head">
                  <img src={w.logo} alt={`${w.name} logo`} loading="lazy"/>
                  <div>
                    <h3>{w.name}</h3>
                    <p>{w.role} · {w.when}</p>
                  </div>
                </div>
                <p className="nb-card-text">{w.text}</p>
                <div className="nb-card-stat">{w.stat}</div>
              </>
            );
            return w.url
              ? <a key={w.name} className="nb-card nb-lift" href={w.url} target="_blank" rel="noopener" onClick={() => track('click', {path: '/', target: `work:${w.name}`})}>{body}</a>
              : <div key={w.name} className="nb-card nb-lift">{body}</div>;
          })}
        </div>
        {list.length > 6 && (
          <div className="nb-center" style={{marginTop: 32}}>
            <button type="button" className="nb-btn-line" onClick={() => setAll(!all)}>{all ? 'Show less' : 'Show everything'}</button>
          </div>
        )}
      </div>
    </section>
  );
}

function Awards() {
  const [open, setOpen] = useState<number | null>(null);
  const [i, setI] = useState(0);
  const cur = open === null ? null : awards[open];
  const n = cur ? cur.photos.length : 1;
  useEffect(() => {
    if (!cur) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setI(x => (x + 1) % n);
      if (e.key === 'ArrowLeft') setI(x => (x + n - 1) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cur, n]);
  return (
    <section id="awards" className="nb-wrap nb-section">
      <h2 className="nb-h2 nb-center" style={{marginBottom: 32}}>Awards &amp; recognition</h2>
      <div className="nb-awards">
        {awards.map((a, k) => (
          <div key={a.name} className="nb-award">
            {Icon.medal}
            <div className="nb-award-t"><b>{a.name}</b><span>{a.note}, {a.year}</span></div>
            {a.photos.length > 0 && (
              <button type="button" className="nb-more" aria-label={`See photos: ${a.name}`} onClick={() => { setOpen(k); setI(0); track('click', {path: '/', target: `award:${a.name}`}); }}>
                <img src={a.photos[0]} alt="" loading="lazy"/><span className="nb-more-t">See more</span>
              </button>
            )}
          </div>
        ))}
      </div>
      {cur && (
        <div className="nb-lb" role="dialog" aria-modal="true" aria-label={cur.name}>
          <button type="button" className="nb-lb-bg" aria-label="Close" onClick={() => setOpen(null)}/>
          <div className="nb-lb-box">
            <img src={cur.photos[i]} alt={cur.name}/>
            <div className="nb-lb-bar">
              <div><b>{cur.name}</b><span>{i + 1} of {n}</span></div>
              <div className="nb-lb-btns">
                <button type="button" aria-label="Previous photo" onClick={() => setI((i + n - 1) % n)}>‹</button>
                <button type="button" aria-label="Next photo" onClick={() => setI((i + 1) % n)}>›</button>
                <button type="button" className="close" onClick={() => setOpen(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Contact() {
  const [topic, setTopic] = useState(topics[0]);
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState('sending'); setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: {'content-type': 'application/json'},
        body: JSON.stringify({name: f.get('name'), contact: f.get('contact'), message: f.get('message'), website: f.get('website'), topic}),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || 'Something went wrong. Try Telegram instead?'); setState('idle'); return; }
      setState('sent');
    } catch {
      setError('Could not send. Check your connection, or write me on Telegram.'); setState('idle');
    }
  }
  return (
    <section id="contact" className="nb-dark">
      <div className="nb-wrap nb-section nb-contact">
        <div className="nb-contact-l">
          <p className="nb-eyebrow" style={{color: '#9a9a95'}}>Contact</p>
          <h2 className="nb-h-big">Got an idea? <span className="nb-nowrap">Let's talk.</span></h2>
          <p className="nb-contact-sub">Drop me a message here and it lands straight in my Telegram. Or skip the form:</p>
          <div className="nb-contact-links">
            <a href={links.telegram} target="_blank" rel="noopener">Telegram · @uzalisherov →</a>
            <a href={links.linkedin} target="_blank" rel="noopener">LinkedIn · in/uzalisherov →</a>
            <a href={links.cv}>Resume · download CV →</a>
          </div>
        </div>
        <div className="nb-form-box">
          {state === 'sent' ? (
            <div className="nb-sent nb-up">
              <div className="nb-sent-t">Got it, thank you!</div>
              <p>Your message is in my Telegram now. I'll get back to you soon ;)</p>
              <button type="button" className="nb-btn-ghost" onClick={() => setState('idle')}>Send another</button>
            </div>
          ) : (
            <form className="nb-form" onSubmit={submit}>
              <div className="nb-topics" role="radiogroup" aria-label="Topic">
                {topics.map(t => <button key={t} type="button" role="radio" aria-checked={topic === t} className={topic === t ? 'on' : ''} onClick={() => setTopic(t)}>{t}</button>)}
              </div>
              <div className="nb-form-row">
                <label>Your name<input className="nb-field" name="name" required minLength={2} maxLength={80} placeholder="Aziz Karimov" autoComplete="name"/></label>
                <label>Email or Telegram<input className="nb-field" name="contact" required minLength={3} maxLength={120} placeholder="@username"/></label>
              </div>
              <label>Message<textarea className="nb-field" name="message" required minLength={10} maxLength={4000} rows={5} placeholder="Hi Nurbek, I'm working on..."/></label>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="nb-hp" aria-hidden="true"/>
              {error && <p className="nb-error" role="alert">{error}</p>}
              <button type="submit" className="nb-btn-light" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
            </form>
          )}
        </div>
      </div>
      <div className="nb-wrap nb-foot">© 2026 Nurbek Alisherov</div>
    </section>
  );
}

export default function Home() {
  useEffect(() => {
    track('view', {path: '/', ref: document.referrer || undefined});
  }, []);
  return (
    <div className="nb-home">
      <nav className="nb-nav">
        <div className="nb-wrap nb-nav-in">
          <a href="#top" className="nb-logo">Nurbek Alisherov</a>
          <div className="nb-nav-links">
            <a href="#about" className="nb-hide-sm">About</a>
            <a href="#work" className="nb-hide-sm">Work</a>
            <a href="#awards" className="nb-hide-sm">Awards</a>
            <a href="#contact">Contact</a>
            <a href={links.cv} className="nb-resume" onClick={() => track('click', {path: '/', target: 'nav:cv'})}>Resume</a>
          </div>
        </div>
      </nav>

      <header id="top" className="nb-hero">
        <div className="nb-hero-in">
          <div className="nb-up"><img className="nb-float nb-avatar" src="/profile/nurbek-alisherov.jpg" alt="Nurbek Alisherov"/></div>
          <span className="nb-pill nb-up nb-d1"><span className="nb-dot"/>Building Empira in Tashkent right now</span>
          <h1 className="nb-up nb-d2">Nurbek Alisherov</h1>
          <p className="nb-tag nb-up nb-d3">I build things for young people in Central Asia. Sometimes they break at 3 a.m. Then I fix them ;)</p>
          <div className="nb-icons nb-up nb-d4">
            <a href={links.telegram} aria-label="Telegram" target="_blank" rel="noopener">{Icon.telegram}</a>
            <a href={links.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener">{Icon.linkedin}</a>
            <a href={links.cv} aria-label="Resume">{Icon.cv}</a>
          </div>
        </div>
        <Stats/>
      </header>

      <About/>
      <WorkSection/>
      <Awards/>
      <Contact/>
    </div>
  );
}
