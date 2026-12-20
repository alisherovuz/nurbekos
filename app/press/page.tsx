import type {Metadata} from 'next';
import {bios, moments, person, speakingTopics, talks} from '../home/data';
import {Facts} from '../home/Facts';
import {CopyButton, PageTop, TrackView} from '../home/Inner';
import '../home/site.css';

export const metadata: Metadata = {
  title: 'Press kit · Nurbek Alisherov',
  description: 'Bios in English and Uzbek, photos, logos and a fact sheet where every number has a source.',
  alternates: {canonical: '/press'},
};

const LOGOS = [
  {name: 'EduGrants', src: '/media/site/edugrants.png'},
  {name: 'Empira', src: '/media/site/empira.png'},
  {name: 'MentorGo', src: '/media/site/mentorgo.png'},
  {name: 'Archa', src: '/media/site/archa.svg'},
];

export default function Press() {
  const photos = [{src: person.photo, caption: 'Headshot'}, ...moments.slice(0, 7).map(m => ({src: m.src, caption: m.caption.en}))];
  const bioList = [
    {id: 'short-en', title: 'Short bio · English', text: bios.short.en},
    {id: 'short-uz', title: 'Qisqa bio · O‘zbekcha', text: bios.short.uz},
    {id: 'long-en', title: 'Long bio · English', text: bios.long.en},
    {id: 'long-uz', title: 'To‘liq bio · O‘zbekcha', text: bios.long.uz},
  ];
  return (
    <div className="ns" lang="en">
      <TrackView path="/press"/>
      <PageTop path="/press"/>
      <main className="ns-wrap ns-page">
        <h1 className="ns-h2 ns-h2-big">Press kit</h1>
        <p className="ns-lead">For organizers, journalists and anyone introducing me on stage. Copy a bio, download a photo, and check any number against its source.</p>
        <div className="ns-actions">
          <a className="ns-btn-line" href="/cv">Download CV (PDF)</a>
          <a className="ns-btn-line" href={`mailto:${person.email}?subject=Speaking%20invite`}>Invite me to speak</a>
        </div>

        <section className="ns-block" aria-labelledby="facts">
          <h2 id="facts" className="ns-h3">The numbers, with sources</h2>
          <Facts path="/press"/>
        </section>

        <section className="ns-block" aria-labelledby="bios">
          <h2 id="bios" className="ns-h3">Bios</h2>
          {bioList.map(b => (
            <div className="ns-bio" key={b.id} lang={b.id.endsWith('uz') ? 'uz' : 'en'}>
              <div className="ns-bio-h"><span>{b.title}</span><CopyButton id={b.id} text={b.text} label={b.id.endsWith('uz') ? 'Nusxa olish' : 'Copy'} done={b.id.endsWith('uz') ? 'Olindi' : 'Copied'}/></div>
              <p>{b.text}</p>
            </div>
          ))}
        </section>

        <section className="ns-block" aria-labelledby="photos">
          <h2 id="photos" className="ns-h3">Photos</h2>
          <p className="ns-sub ns-sub-tight">Real photos, free to use with credit. Click one to download it at full size.</p>
          <ul className="ns-assets">
            {photos.map(p => (
              <li key={p.src}><a href={p.src} download><img src={p.src} alt={p.caption} loading="lazy"/><span>{p.caption}</span></a></li>
            ))}
          </ul>
        </section>

        <section className="ns-block" aria-labelledby="logos">
          <h2 id="logos" className="ns-h3">Logos</h2>
          <ul className="ns-assets">
            {LOGOS.map(l => (
              <li key={l.name}><a className="is-logo" href={l.src} download><img src={l.src} alt={`${l.name} logo`} loading="lazy"/><span>{l.name}</span></a></li>
            ))}
          </ul>
        </section>

        <section className="ns-block ns-two" aria-labelledby="talks">
          <div>
            <h2 id="talks" className="ns-h3">Talks so far</h2>
            <ul className="ns-talks">
              {talks.map(t => (
                <li key={t.name.en}><span className="ns-talk-when">{t.when}</span><span><b>{t.name.en}</b><span className="ns-talk-where">{t.where.en}</span></span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="ns-h3">What I can talk about</h2>
            <ul className="ns-topics">{speakingTopics.map(s => <li key={s.en}>{s.en}</li>)}</ul>
          </div>
        </section>

        <section className="ns-block" aria-labelledby="contact">
          <h2 id="contact" className="ns-h3">Contact</h2>
          <p className="ns-contact-line">
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <a href={person.telegram} target="_blank" rel="noopener">Telegram {person.telegramHandle}</a>
            <a href={person.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          </p>
        </section>
      </main>
    </div>
  );
}
