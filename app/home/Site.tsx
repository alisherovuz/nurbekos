'use client';

import {useEffect, useMemo, useRef, useState} from 'react';
import {track} from '../desktop/track';
import {asks, collection, featured, moments, person, speakingTopics, story, talks, tr, ui, type Item, type Kind, type Lang} from './data';

/* Icons: one authored set, 1.75 stroke. */
const Arrow = ({d = 'ne'}: {d?: 'ne' | 'down' | 'up' | 'right'}) => {
  const path = {ne: 'M7 17 17 7M8 7h9v9', down: 'M12 5v14M6 13l6 6 6-6', up: 'M12 19V5M6 11l6-6 6 6', right: 'M5 12h14M13 6l6 6-6 6'}[d];
  return <svg className="ns-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>;
};
const Camera = () => <svg className="ns-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>;

/* A hand-drawn red ink ring around award results. Slightly open, like a pen stroke. */
function Ring({children}: {children: React.ReactNode}) {
  return (
    <span className="ns-ring">
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M24 9C70 1 158 2 188 18c14 8 6 26-30 33-46 9-118 7-146-6C-4 37 2 18 30 11c18-4 44-6 66-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" pathLength={1}/>
      </svg>
      <span>{children}</span>
    </span>
  );
}

function useScrolled(px: number) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(window.scrollY > px);
    f(); window.addEventListener('scroll', f, {passive: true});
    return () => window.removeEventListener('scroll', f);
  }, [px]);
  return on;
}

function Nav({lang}: {lang: Lang}) {
  const solid = useScrolled(80);
  const other = lang === 'en' ? {href: '/uz', label: 'O‘zbekcha', short: 'UZ'} : {href: '/', label: 'English', short: 'EN'};
  return (
    <nav className={`ns-nav${solid ? ' is-solid' : ''}`} aria-label="Main">
      <a href="#top" className="ns-brand">Nurbek Alisherov</a>
      <div className="ns-nav-links">
        <a href="#work" className="ns-hide-sm">{tr(ui.navWork, lang)}</a>
        <a href="#everything" className="ns-hide-sm">{tr(ui.navCollection, lang)}</a>
        <a href="#moments" className="ns-hide-md">{tr(ui.navMoments, lang)}</a>
        <a href="#speaking" className="ns-hide-md">{tr(ui.navSpeaking, lang)}</a>
        <a href="#ask" className="ns-hide-sm">{tr(ui.navTalk, lang)}</a>
        <a href={other.href} hrefLang={lang === 'en' ? 'uz' : 'en'} className="ns-lang" aria-label={other.label}>{other.short}</a>
        <a href="/cv" className="ns-cv" onClick={() => track('click', {path: '/', target: 'nav:cv'})}>{tr(ui.cv, lang)}</a>
      </div>
    </nav>
  );
}

/* The one authored motion: scrolling pulls the camera from the table to the window, and the second line arrives. */
function Hero({lang}: {lang: Lang}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el?.style.setProperty('--p', '1'); return; }
    let raf = 0;
    const set = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    set();
    window.addEventListener('scroll', on, {passive: true});
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  const a = tr(ui.heroA, lang);
  const word = lang === 'en' ? 'wire' : 'sim';
  const at = a.lastIndexOf(word);
  return (
    <header id="top" ref={ref} className="ns-hero">
      <div className="ns-hero-stage">
        <picture>
          <source media="(max-width: 700px)" srcSet="/media/site/hero-m.webp"/>
          <img className="ns-hero-img" src="/media/site/hero.webp" alt={lang === 'en' ? 'Painting: a boy alone at a workbench at night, fixing an opened DVD player by lamplight with a red wire in his hands.' : 'Rasm: bola kechasi yolg‘iz ish stolida, chiroq yorug‘ida ochilgan DVD pleyerni tuzatmoqda, qo‘lida qizil sim.'} fetchPriority="high"/>
        </picture>
        <div className="ns-hero-shade" aria-hidden="true"/>
        <div className="ns-hero-copy">
          <h1 className="ns-hero-a">{at >= 0 ? <>{a.slice(0, at)}<span className="ns-wire">{word}</span>{a.slice(at + word.length)}</> : a}</h1>
          <p className="ns-hero-b">{tr(ui.heroB, lang)}</p>
        </div>
        <a href="#about" className="ns-cue" aria-label={lang === 'en' ? 'Scroll down' : 'Pastga o‘tish'}>
          <svg viewBox="0 0 200 190" aria-hidden="true">
            <defs>
              <linearGradient id="ns-cue-g" gradientUnits="userSpaceOnUse" x1="200" y1="0" x2="118" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0"/>
                <stop offset="1" stopColor="#fff"/>
              </linearGradient>
              <mask id="ns-cue-fade" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="230">
                <rect x="-20" y="-20" width="240" height="230" fill="url(#ns-cue-g)"/>
              </mask>
            </defs>
            <g mask="url(#ns-cue-fade)">
              <path className="ns-cue-wire" d={CUE_PATH} pathLength={400}/>
              <path className="ns-cue-flow" d={CUE_PATH} pathLength={400}/>
            </g>
          </svg>
          <span className="ns-hand">{tr(ui.heroFollow, lang)}</span>
        </a>
        <div className="ns-hero-foot">
          <a href="#work" className="ns-hero-see">{tr(ui.heroSee, lang)} <Arrow d="down"/></a>
        </div>
      </div>
    </header>
  );
}

// The wire from the hero, coming in from the scene, one loop, then down off the screen.
const CUE_PATH = 'M200 30 C 168 34, 140 26, 118 42 C 100 56, 108 84, 128 78 C 148 72, 140 44, 112 48 C 70 54, 20 78, 20 128 L 20 190';

/** The same wire running down through the intro. It draws itself as you scroll,
 *  and the red light at its end comes on when it reaches the work. */
function Wire() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--w', '1'); el.classList.add('is-on'); return; }
    let raf = 0;
    const set = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.72 - r.top) / r.height));
      el.style.setProperty('--w', p.toFixed(4));
      const on = p > 0.985;
      el.classList.toggle('is-on', on);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    set();
    window.addEventListener('scroll', on, {passive: true});
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className="ns-wire-run" aria-hidden="true">
      <svg viewBox="0 0 40 1000" preserveAspectRatio="none">
        <path d="M20 0 C 34 140, 6 260, 20 400 S 34 660, 20 800 S 8 940, 20 1000" pathLength={1}/>
      </svg>
      <span className="ns-led"/>
    </div>
  );
}

function Intro({lang}: {lang: Lang}) {
  const [open, setOpen] = useState(false);
  return (
    <section id="about" className="ns-paper ns-sec ns-has-wire">
      <Wire/>
      <div className="ns-wrap ns-intro">
        <div className="ns-intro-text">
          <h2 className="ns-h2">{tr(ui.introTitle, lang)}</h2>
          <p className="ns-lead">{tr(ui.introLead, lang)}</p>
          <button type="button" className="ns-btn-line" aria-expanded={open} aria-controls="story" onClick={() => { setOpen(!open); if (!open) track('click', {path: '/', target: 'story:open'}); }}>
            {tr(open ? ui.storyClose : ui.storyOpen, lang)} <Arrow d={open ? 'up' : 'down'}/>
          </button>
        </div>
        <figure className="ns-intro-photo">
          <img src="/media/site/about-stage.webp" alt={lang === 'en' ? 'Nurbek speaking on stage' : 'Nurbek sahnada'} loading="lazy"/>
          <figcaption className="ns-hand">{tr(ui.introCaption, lang)}</figcaption>
        </figure>
      </div>
      <div id="story" className={`ns-wrap ns-story${open ? ' is-open' : ''}`} hidden={!open}>
        <ol>
          {story.map(s => (
            <li key={s.label.en}>
              <h3>{tr(s.label, lang)}</h3>
              <p>{tr(s.text, lang)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Work({lang}: {lang: Lang}) {
  return (
    <section id="work" className="ns-paper ns-sec ns-sec-top0">
      <div className="ns-wrap">
        <div className="ns-head">
          <h2 className="ns-h2">{tr(ui.workTitle, lang)}</h2>
          <p className="ns-sub">{tr(ui.workSub, lang)}</p>
        </div>
        <div className="ns-feats">
          {featured.map((f, i) => (
            <article key={f.id} className={`ns-feat${i % 2 ? ' is-flip' : ''}`}>
              <a className="ns-shot" href={f.url} target="_blank" rel="noopener" onClick={() => track('click', {path: '/', target: `work:${f.id}`})}>
                <img src={f.shot} alt={`${f.name}: ${lang === 'en' ? 'the live site' : 'jonli sayt'}`} loading="lazy"/>
              </a>
              <div className="ns-feat-text">
                <h3 className="ns-feat-name">{f.name}</h3>
                <p className="ns-feat-role">{tr(f.role, lang)} · {f.when}</p>
                <p className="ns-feat-num"><b>{f.number}</b> <span>{tr(f.numberLabel, lang)}</span></p>
                <p className="ns-feat-line">{tr(f.line, lang)}</p>
                <div className="ns-receipts">
                  <span className="ns-receipts-l">{tr(ui.proof, lang)}</span>
                  <ul>
                    {f.receipts.map(r => (
                      <li key={r.href + r.label.en}>
                        <a href={r.href} target="_blank" rel="noopener" onClick={() => track('click', {path: '/', target: `receipt:${f.id}`})}>{tr(r.label, lang)} <Arrow/></a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lightbox({photos, title, start, onClose}: {photos: string[]; title: string; start: number; onClose: () => void}) {
  const [i, setI] = useState(start);
  const n = photos.length;
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setI(x => (x + 1) % n);
      if (e.key === 'ArrowLeft') setI(x => (x + n - 1) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); prev?.focus(); };
  }, [n, onClose]);
  return (
    <div className="ns-lb" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" className="ns-lb-bg" aria-label="Close" onClick={onClose}/>
      <div className="ns-lb-box" ref={box} tabIndex={-1}>
        <img src={photos[i]} alt={title}/>
        <div className="ns-lb-bar">
          <span><b>{title}</b>{n > 1 && <> · {i + 1}/{n}</>}</span>
          <span className="ns-lb-btns">
            {n > 1 && <button type="button" aria-label="Previous photo" onClick={() => setI((i + n - 1) % n)}>‹</button>}
            {n > 1 && <button type="button" aria-label="Next photo" onClick={() => setI((i + 1) % n)}>›</button>}
            <button type="button" onClick={onClose}>Close</button>
          </span>
        </div>
      </div>
    </div>
  );
}

function Everything({lang}: {lang: Lang}) {
  const [kind, setKind] = useState<'all' | Kind>('all');
  const [lb, setLb] = useState<Item | null>(null);
  const kinds: ('all' | Kind)[] = ['all', 'started', 'teams', 'community', 'awards'];
  const years = useMemo(() => {
    const list = collection.filter(c => kind === 'all' || c.kind === kind).sort((a, b) => b.year - a.year);
    const by = new Map<number, Item[]>();
    for (const c of list) { const y = Math.floor(c.year); by.set(y, [...(by.get(y) || []), c]); }
    return [...by.entries()];
  }, [kind]);
  return (
    <section id="everything" className="ns-paper2 ns-sec">
      <div className="ns-wrap">
        <div className="ns-head ns-head-row">
          <div>
            <h2 className="ns-h2">{tr(ui.collectionTitle, lang)}</h2>
            <p className="ns-sub">{tr(ui.collectionSub, lang)}</p>
          </div>
          <div className="ns-chips" role="group" aria-label="Filter">
            {kinds.map(k => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{tr(ui.filters[k], lang)}</button>
            ))}
          </div>
        </div>
        <div className="ns-years">
          {years.map(([y, items]) => (
            <div key={y} className="ns-year">
              <h3 className="ns-year-n">{y}</h3>
              <ul className="ns-items">
                {items.map(c => (
                  <li key={c.name} className="ns-item">
                    <div className="ns-item-top">
                      {c.href
                        ? <a className="ns-item-name" href={c.href} target="_blank" rel="noopener">{c.name} <Arrow/></a>
                        : <span className="ns-item-name">{c.name}</span>}
                      {c.when !== String(y) && <span className="ns-item-when">{c.when}</span>}
                    </div>
                    <p className="ns-item-note">{tr(c.note, lang)}</p>
                    <div className="ns-item-foot">
                      {c.ring && <Ring>{tr(c.ring, lang)}</Ring>}
                      {c.photos && c.photos.length > 0 && (
                        <button type="button" className="ns-item-photos" onClick={() => { setLb(c); track('click', {path: '/', target: `photos:${c.name}`}); }}>
                          <Camera/> {tr(ui.photos, lang)}
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {lb && lb.photos && <Lightbox photos={lb.photos} title={lb.name} start={0} onClose={() => setLb(null)}/>}
    </section>
  );
}

function Moments({lang}: {lang: Lang}) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="moments" className="ns-paper ns-sec">
      <div className="ns-wrap">
        <div className="ns-head">
          <h2 className="ns-h2">{tr(ui.momentsTitle, lang)}</h2>
          <p className="ns-sub">{tr(ui.momentsSub, lang)}</p>
        </div>
        <ul className="ns-wall">
          {moments.map((m, i) => (
            <li key={m.src} className={m.tall ? 'is-tall' : ''} style={{'--r': `${[-1.6, 1.2, -0.6, 1.8, -1.2, 0.8, -1.8, 1.4, -0.4, 1][i % 10]}deg`} as React.CSSProperties}>
              <button type="button" onClick={() => setOpen(i)} aria-label={tr(m.caption, lang)}>
                <img src={m.src} alt="" loading="lazy"/>
                <span className="ns-hand">{tr(m.caption, lang)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && <Lightbox photos={moments.map(m => m.src)} title={tr(moments[open].caption, lang)} start={open} onClose={() => setOpen(null)}/>}
    </section>
  );
}

function Speaking({lang}: {lang: Lang}) {
  return (
    <section id="speaking" className="ns-paper ns-sec ns-sec-top0">
      <div className="ns-wrap">
        <div className="ns-head">
          <h2 className="ns-h2">{tr(ui.speakingTitle, lang)}</h2>
          <p className="ns-sub">{tr(ui.speakingSub, lang)}</p>
        </div>
        <div className="ns-speak">
          <ul className="ns-talks">
            {talks.map(x => (
              <li key={x.name.en}>
                <span className="ns-talk-when">{x.when}</span>
                <span><b>{tr(x.name, lang)}</b><span className="ns-talk-where">{tr(x.where, lang)}</span></span>
              </li>
            ))}
          </ul>
          <div className="ns-speak-side">
            <h3 className="ns-h3">{tr(ui.topicsTitle, lang)}</h3>
            <ul className="ns-topics">{speakingTopics.map(s => <li key={s.en}>{tr(s, lang)}</li>)}</ul>
            <a className="ns-press" href="/press" onClick={() => track('click', {path: '/', target: 'press'})}>
              <b>{tr(ui.pressTitle, lang)}</b>
              <span>{tr(ui.pressText, lang)}</span>
              <span className="ns-press-go">{tr(ui.pressOpen, lang)} <Arrow d="right"/></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ask({lang}: {lang: Lang}) {
  const [q, setQ] = useState<number | null>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState('sending'); setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: {'content-type': 'application/json'},
        body: JSON.stringify({name: f.get('name'), contact: f.get('contact'), message: f.get('message'), website: f.get('website'), topic: 'Question'}),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(lang === 'en' && data.error ? data.error : tr(ui.askError, lang)); setState('idle'); return; }
      setState('sent');
    } catch {
      setError(tr(ui.askError, lang)); setState('idle');
    }
  }
  const cur = q === null ? null : asks[q];
  return (
    <section id="ask" className="ns-night ns-sec">
      <div className="ns-wrap ns-ask">
        <div>
          <h2 className="ns-h2 ns-h2-big">{tr(ui.askTitle, lang)}</h2>
          <p className="ns-sub">{tr(ui.askSub, lang)}</p>
          <div className="ns-qs" role="group" aria-label="Questions">
            {asks.map((a, i) => (
              <button key={a.q.en} type="button" aria-pressed={q === i} onClick={() => { setQ(q === i ? null : i); track('click', {path: '/', target: `ask:${i}`}); }}>{tr(a.q, lang)}</button>
            ))}
          </div>
          <div className="ns-answer" aria-live="polite">
            {cur && (
              <div key={q} className="ns-answer-in">
                <p>{tr(cur.a, lang)}</p>
                {cur.links && <p className="ns-answer-links">{cur.links.map(l => <a key={l.href} href={l.href} target={l.href.startsWith('/') ? undefined : '_blank'} rel="noopener">{tr(l.label, lang)} <Arrow/></a>)}</p>}
              </div>
            )}
          </div>
        </div>
        <div className="ns-form-wrap">
          {state === 'sent' ? (
            <div className="ns-sent">
              <p>{tr(ui.askSent, lang)}</p>
              <button type="button" className="ns-btn-ghost" onClick={() => setState('idle')}>{lang === 'en' ? 'Send another' : 'Yana yozish'}</button>
            </div>
          ) : (
            <form className="ns-form" onSubmit={submit}>
              <label className="ns-sr" htmlFor="ns-msg">{tr(ui.askPlaceholder, lang)}</label>
              <textarea id="ns-msg" name="message" required minLength={10} maxLength={4000} rows={4} placeholder={tr(ui.askPlaceholder, lang)}/>
              <div className="ns-form-row">
                <label><span>{tr(ui.askName, lang)}</span><input name="name" required minLength={2} maxLength={80} autoComplete="name"/></label>
                <label><span>{tr(ui.askContact, lang)}</span><input name="contact" required minLength={3} maxLength={120} placeholder="@username"/></label>
              </div>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="ns-hp" aria-hidden="true"/>
              {error && <p className="ns-error" role="alert">{error}</p>}
              <button type="submit" className="ns-btn-wire" disabled={state === 'sending'}>{tr(state === 'sending' ? ui.askSending : ui.askSend, lang)} <Arrow d="right"/></button>
            </form>
          )}
          <p className="ns-direct">
            <span>{tr(ui.orWrite, lang)}</span>
            <a href={person.telegram} target="_blank" rel="noopener">Telegram {person.telegramHandle}</a>
            <a href={person.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </p>
        </div>
      </div>
      <footer className="ns-wrap ns-foot">
        <span>© 2026 Nurbek Alisherov · {tr(ui.footer, lang)}</span>
        <a href="#top">{tr(ui.backTop, lang)} <Arrow d="up"/></a>
      </footer>
    </section>
  );
}

export default function Site({lang}: {lang: Lang}) {
  useEffect(() => { track('view', {path: lang === 'en' ? '/' : '/uz', ref: document.referrer || undefined}); }, [lang]);
  return (
    <div className="ns" lang={lang}>
      <a href="#work" className="ns-skip">{lang === 'en' ? 'Skip to the work' : 'Loyihalarga o‘tish'}</a>
      <Nav lang={lang}/>
      <Hero lang={lang}/>
      <main>
        <Intro lang={lang}/>
        <Work lang={lang}/>
        <Everything lang={lang}/>
        <Moments lang={lang}/>
        <Speaking lang={lang}/>
        <Ask lang={lang}/>
      </main>
    </div>
  );
}
