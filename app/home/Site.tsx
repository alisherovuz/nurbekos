'use client';

import {useEffect, useMemo, useRef, useState} from 'react';
import {track} from '../desktop/track';
import {asks, collection, featured, itemArt, moments, person, story, tr, ui, type Icon, type Item, type Kind, type Lang} from './data';

/* Icons: one authored set, 1.75 stroke. */
const Arrow = ({d = 'ne'}: {d?: 'ne' | 'down' | 'up' | 'right' | 'left'}) => {
  const path = {ne: 'M7 17 17 7M8 7h9v9', down: 'M12 5v14M6 13l6 6 6-6', up: 'M12 19V5M6 11l6-6 6 6', right: 'M5 12h14M13 6l6 6-6 6', left: 'M19 12H5M11 6l-6 6 6 6'}[d];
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

// Drawn icons, one stroke weight, for items without a logo.
type Glyph = Icon;
const GLYPHS: Record<Glyph, React.ReactNode> = {
  trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5.5a2.5 2.5 0 0 0 2.6 3.6M16 6h2.5a2.5 2.5 0 0 1-2.6 3.6"/><path d="M12 13v4M8.5 20h7M10 17h4"/></>,
  bolt: <path d="M13.5 3 5 13.5h6.2L10.5 21 19 10.5h-6.2z"/>,
  coin: <><circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.2c-.5-.8-1.5-1.3-2.6-1.3-1.5 0-2.6.8-2.6 2s1.1 1.7 2.6 2.1c1.6.4 2.7.9 2.7 2.2s-1.2 2-2.7 2c-1.2 0-2.2-.5-2.7-1.4M12 6.4v1.5M12 16.2v1.4"/></>,
  cap: <><path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.6c0 1.4 2.5 2.9 5.5 2.9s5.5-1.5 5.5-2.9V11M21.5 9v5"/></>,
  star: <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>,
  medal: <><circle cx="12" cy="15" r="5"/><path d="M8.6 11.3 6 3.5h4l2 5 2-5h4l-2.6 7.8M12 13v4"/></>,
  rocket: <><path d="M12 3c3 2.2 4.6 5.4 4.6 9.2L15 16H9l-1.6-3.8C7.4 8.4 9 5.2 12 3z"/><circle cx="12" cy="10" r="1.6"/><path d="M9 16l-1.8 4 3-1.2M15 16l1.8 4-3-1.2"/></>,
  chat: <path d="M4.5 5h15v10.5H10L5.5 19.5v-4h-1z"/>,
};
function Glyph({name}: {name: Glyph}) {
  return <svg className="ns-glyph" viewBox="0 0 24 24" aria-hidden="true">{GLYPHS[name]}</svg>;
}
/** A logo tile, or a drawn icon tile when there is no logo. */
function Tile({name, red}: {name: string; red?: boolean}) {
  const art = itemArt[name];
  if (art && 'logo' in art) return <span className="ns-tile is-logo"><img src={art.logo} alt="" loading="lazy"/></span>;
  return <span className={`ns-tile${red ? ' is-red' : ''}`}><Glyph name={art && 'icon' in art ? art.icon : 'star'}/></span>;
}
/** Wraps the one key phrase of a text in a hand-drawn red underline. */
function Marked({text, mark}: {text: string; mark: string}) {
  const i = text.indexOf(mark);
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<mark className="ns-mark">{mark}</mark>{text.slice(i + mark.length)}</>;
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
        <a href="#ask" className="ns-hide-sm">{tr(ui.navTalk, lang)}</a>
        <a href={other.href} hrefLang={lang === 'en' ? 'uz' : 'en'} className="ns-lang" aria-label={other.label}>{other.short}</a>
        <a href="/cv" className="ns-cv" onClick={() => track('click', {path: '/', target: 'nav:cv'})}>{tr(ui.cv, lang)}</a>
      </div>
    </nav>
  );
}

/* The one authored motion: scrolling pulls the camera from the table to the window, and the second line arrives. */
// Where the DVD player's red light sits in each hero picture (fractions of its width and height).
const LED = {desk: {w: 2400, h: 1350, x: .799, y: .781}, mob: {w: 720, h: 1200, x: .735, y: .781}};

function Hero({lang}: {lang: Lang}) {
  const ref = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current, box = media.current;
    if (!el || !box) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Pin the light to the LED in the picture, whatever the crop.
    const place = () => {
      const m = window.matchMedia('(max-width: 700px)').matches ? LED.mob : LED.desk;
      const w = box.clientWidth, h = box.clientHeight, k = Math.max(w / m.w, h / m.h);
      box.style.setProperty('--lx', `${((w - m.w * k) / 2 + m.x * m.w * k).toFixed(1)}px`);
      box.style.setProperty('--ly', `${((h - m.h * k) / 2 + m.y * m.h * k).toFixed(1)}px`);
    };
    place();
    // The light comes on: dark room, the LED flickers, then its red glow fills the scene.
    const timers: number[] = [];
    if (still || window.scrollY > 40) el.classList.add('is-lit', 'is-now');
    else {
      const img = box.querySelector('img');
      let started = false;
      const go = () => {
        if (started) return; started = true;
        timers.push(window.setTimeout(() => el.classList.add('is-flick'), 350));
        timers.push(window.setTimeout(() => el.classList.add('is-lit'), 1250));
      };
      if (img && !img.complete) { img.addEventListener('load', go, {once: true}); timers.push(window.setTimeout(go, 2500)); } else go();
    }
    if (still) { el.style.setProperty('--p', '1'); window.addEventListener('resize', place); return () => window.removeEventListener('resize', place); }
    let raf = 0;
    const set = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
      if (p > .02) el.classList.add('is-lit');
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    const resize = () => { place(); on(); };
    set();
    window.addEventListener('scroll', on, {passive: true});
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', resize); cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, []);
  const a = tr(ui.heroA, lang);
  const word = lang === 'en' ? 'wire' : 'sim';
  const at = a.lastIndexOf(word);
  return (
    <header id="top" ref={ref} className="ns-hero">
      <noscript><style>{'.ns-hero-dark,.ns-hero-led{display:none}'}</style></noscript>
      <div className="ns-hero-stage">
        <div ref={media} className="ns-hero-media">
          <picture>
            <source media="(max-width: 700px)" srcSet="/media/site/hero-m.webp"/>
            <img className="ns-hero-img" src="/media/site/hero.webp" width={2400} height={1350} alt={lang === 'en' ? 'Painting: at night a boy leans over an opened DVD player, holding the red wire he just reconnected; its red light has come on and lights up his face.' : 'Rasm: kechasi bola ochilgan DVD pleyer ustiga engashgan, qo‘lida hozirgina ulagan qizil sim; pleyerning qizil chirog‘i yonib, yuzini yoritmoqda.'} fetchPriority="high"/>
          </picture>
          <div className="ns-hero-dark" aria-hidden="true"/>
          <span className="ns-hero-led" aria-hidden="true"/>
        </div>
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

/** The wire from the hero runs down the margin of the whole page. It draws itself as you
 *  scroll, and passes a red light beside each section title; each light comes on as the wire
 *  reaches it. The last one sits next to "Ask me anything." Reduced motion: drawn and lit. */
const WIRE_STOPS = ['work', 'everything', 'moments', 'ask'];

function wirePath(stops: number[], end: number) {
  // An S-bend between each pair of points, always passing through x=20 at a light.
  let d = 'M20 0', y = 0, k = 0;
  for (const to of [...stops, end]) {
    const n = Math.max(1, Math.round((to - y) / 520)), h = (to - y) / n;
    for (let i = 0; i < n; i++, k++) {
      const a = k % 2 ? -13 : 13, y0 = y + i * h;
      d += ` C ${20 + a} ${(y0 + h / 3).toFixed(1)}, ${20 - a} ${(y0 + 2 * h / 3).toFixed(1)}, 20 ${(y0 + h).toFixed(1)}`;
    }
    y = to;
  }
  return d;
}

function Wire() {
  const ref = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<{h: number; stops: number[]} | null>(null);
  useEffect(() => {
    const el = ref.current, host = el?.parentElement;
    if (!el || !host) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stops: number[] = [], h = 0;
    const measure = () => {
      const top = host.getBoundingClientRect().top;
      stops = WIRE_STOPS.map(id => {
        const t = document.querySelector<HTMLElement>(`#${id} .ns-h2`);
        if (!t) return 0;
        const r = t.getBoundingClientRect();
        return Math.round(r.top - top + Math.min(r.height / 2, 34));
      }).filter(Boolean);
      h = stops[stops.length - 1] || 0;
      setGeo({h, stops});
    };
    let raf = 0;
    const set = () => {
      raf = 0;
      if (!h) return;
      const drawn = still ? h : Math.min(h, Math.max(0, window.innerHeight * 0.62 - host.getBoundingClientRect().top));
      el.style.setProperty('--y', `${drawn.toFixed(0)}px`);
      el.querySelectorAll<HTMLElement>('.ns-led').forEach((led, i) => led.classList.toggle('is-on', drawn >= stops[i] - 2));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    const resize = () => { measure(); on(); };
    measure();
    // Fonts, images and the story card change the page height after load: measure again.
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    window.addEventListener('scroll', on, {passive: true});
    window.addEventListener('resize', resize);
    return () => { ro.disconnect(); window.removeEventListener('scroll', on); window.removeEventListener('resize', resize); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    // Lights are rendered after measuring: re-run the draw once they exist.
    window.dispatchEvent(new Event('scroll'));
  }, [geo]);
  return (
    <div ref={ref} className="ns-wire-run" aria-hidden="true" style={geo ? {height: geo.h} : undefined}>
      {geo && geo.h > 0 && (
        <>
          <svg viewBox={`0 0 40 ${geo.h}`} width="40" height={geo.h}>
            <path d={wirePath(geo.stops.slice(0, -1), geo.h)}/>
          </svg>
          {geo.stops.map(y => <span key={y} className="ns-led" style={{top: y}}/>)}
        </>
      )}
    </div>
  );
}

/** How it started: one chapter at a time. Next/previous, swipe, arrow keys,
 *  or tap a point on the little wire below; the wire fills up to where you are. */
function Story({lang}: {lang: Lang}) {
  const [i, setI] = useState(0);
  const x0 = useRef<number | null>(null);
  const n = story.length;
  const go = (k: number) => {
    const next = Math.max(0, Math.min(n - 1, k));
    if (next !== i) { setI(next); track('click', {path: '/', target: `story:${next + 1}`}); }
  };
  const en = lang === 'en';
  return (
    <div id="story" className="ns-wrap ns-story" role="region" aria-roledescription="carousel" aria-label={tr(ui.storyTitle, lang)}
      onKeyDown={e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); }}>
      <div className="ns-story-top">
        <h2 className="ns-h3 ns-story-title">{tr(ui.storyTitle, lang)}</h2>
        <div className="ns-story-btns">
          <span className="ns-story-count" aria-hidden="true">{i + 1} / {n}</span>
          <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label={en ? 'Previous' : 'Oldingi'}><Arrow d="left"/></button>
          <button type="button" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label={en ? 'Next' : 'Keyingi'}><Arrow d="right"/></button>
        </div>
      </div>
      <div className="ns-story-stage"
        onPointerDown={e => { x0.current = e.clientX; }}
        onPointerUp={e => { if (x0.current === null) return; const dx = e.clientX - x0.current; x0.current = null; if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1); }}>
        {story.map((c, k) => (
          <article key={c.label.en} className={`ns-story-card${k === i ? ' is-on' : ''}`} aria-hidden={k !== i} aria-label={`${k + 1} / ${n}`}>
            <h3 className="ns-ch-h">{tr(c.label, lang)}</h3>
            <p className="ns-ch-body"><Marked text={tr(c.text, lang)} mark={tr(c.mark, lang)}/></p>
            {k < n - 1 && <button type="button" className="ns-story-next" tabIndex={k === i ? 0 : -1} onClick={() => go(k + 1)}>{tr(story[k + 1].label, lang)} <Arrow d="right"/></button>}
          </article>
        ))}
      </div>
      <ol className="ns-story-track" style={{'--f': i / (n - 1)} as React.CSSProperties}>
        {story.map((c, k) => (
          <li key={c.label.en}>
            <button type="button" className={k <= i ? 'is-lit' : ''} aria-current={k === i ? 'step' : undefined} onClick={() => go(k)}>
              <span className="ns-story-dot" aria-hidden="true"/>
              <span className="ns-story-lab">{tr(c.label, lang)}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Intro({lang}: {lang: Lang}) {
  return (
    <section id="about" className="ns-paper ns-sec">
      <div className="ns-wrap ns-intro">
        <div className="ns-intro-text">
          <h2 className="ns-h2">{tr(ui.introTitle, lang)}</h2>
          <p className="ns-lead">{tr(ui.introLead, lang)}</p>
        </div>
        <figure className="ns-intro-photo">
          <img src="/media/site/about-stage.webp" alt={lang === 'en' ? 'Nurbek on stage' : 'Nurbek sahnada'} loading="lazy"/>
        </figure>
      </div>
      <Story lang={lang}/>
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
  const kinds: ('all' | Kind)[] = ['all', 'teams', 'community', 'awards'];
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
                    <Tile name={c.name} red={c.kind === 'awards'}/>
                    <div className="ns-item-main">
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

const SOCIAL = [
  {id: 'telegram', name: 'Telegram', handle: person.telegramHandle, href: person.telegram, line: ui.socialTelegram},
  {id: 'linkedin', name: 'LinkedIn', handle: 'uzalisherov', href: person.linkedin, line: ui.socialLinkedin},
  {id: 'instagram', name: 'Instagram', handle: person.instagramHandle, href: person.instagram, line: ui.socialInstagram},
] as const;

/** Simplified brand marks, drawn in one stroke weight to match the rest of the icons. */
function SocialIcon({id}: {id: 'telegram' | 'linkedin' | 'instagram'}) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {id === 'telegram' && <><path d="M21 4.5 2.8 11.4c-.9.4-.9 1.1.1 1.4l4.6 1.4 1.8 5.4c.2.6.9.8 1.4.4l2.6-2.2 4.7 3.5c.7.5 1.5.2 1.7-.7L22.6 5.8c.2-1-.6-1.7-1.6-1.3z"/><path d="m7.6 14.2 9.6-6.3-7.3 7.2"/></>}
      {id === 'linkedin' && <><rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M7.5 10.5v6M7.5 7.4v.1M11.5 16.5v-6M11.5 13.2c0-1.6 1.1-2.7 2.5-2.7s2.5 1 2.5 2.7v3.3"/></>}
      {id === 'instagram' && <><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.3 6.8v.1"/></>}
    </svg>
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
    <section id="ask" className="ns-paper2 ns-sec">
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
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </p>
        </div>
      </div>
      <div className="ns-wrap ns-social">
        <h3 className="ns-h3">{tr(ui.follow, lang)}</h3>
        <ul>
          {SOCIAL.map(x => (
            <li key={x.id}>
              <a href={x.href} target="_blank" rel="noopener" onClick={() => track('click', {path: '/', target: `social:${x.id}`})}>
                <span className="ns-social-ic"><SocialIcon id={x.id}/></span>
                <span className="ns-social-txt"><b>{x.name}</b><span>{x.handle}</span><em>{tr(x.line, lang)}</em></span>
                <Arrow/>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <footer className="ns-wrap ns-foot">
        <span>© 2026 Nurbek Alisherov · {tr(ui.footer, lang)}</span>
        <span className="ns-foot-social">
          {SOCIAL.map(x => <a key={x.id} href={x.href} target="_blank" rel="noopener" aria-label={x.name} onClick={() => track('click', {path: '/', target: `social:${x.id}`})}><SocialIcon id={x.id}/></a>)}
        </span>
        <a href="#top">{tr(ui.backTop, lang)} <Arrow d="up"/></a>
      </footer>
    </section>
  );
}

export default function Site({lang}: {lang: Lang}) {
  useEffect(() => { track('view', {path: lang === 'en' ? '/' : '/uz', ref: document.referrer || undefined}); }, [lang]);
  // How far people get: each section is recorded once per visit to the page when it comes into view.
  useEffect(() => {
    const seen = new Set<string>();
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        const id = (e.target as HTMLElement).id;
        if (!e.isIntersecting || seen.has(id)) continue;
        seen.add(id); io.unobserve(e.target);
        track('open', {path: `section:${id}`});
      }
    }, {rootMargin: '0px 0px -40% 0px'});
    for (const id of ['about', 'work', 'everything', 'moments', 'ask']) { const el = document.getElementById(id); if (el) io.observe(el); }
    return () => io.disconnect();
  }, []);
  return (
    <div className="ns" lang={lang}>
      <a href="#work" className="ns-skip">{lang === 'en' ? 'Skip to the work' : 'Loyihalarga o‘tish'}</a>
      <Nav lang={lang}/>
      <Hero lang={lang}/>
      <main className="ns-has-wire">
        <Wire/>
        <Intro lang={lang}/>
        <Work lang={lang}/>
        <Everything lang={lang}/>
        <Moments lang={lang}/>
        <Ask lang={lang}/>
      </main>
    </div>
  );
}
