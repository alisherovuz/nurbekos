import type {Metadata} from 'next';
import {Crimson_Text} from 'next/font/google';
import {cv, person} from '../home/data';
import {PageTop, PrintButton, TrackView} from '../home/Inner';
import '../home/site.css';
import './resume.css';

// The CV, rendered from the same data as the site. `npm run cv` prints this page to public/cv.pdf.
export const metadata: Metadata = {
  title: 'CV · Nurbek Alisherov',
  description: 'Nurbek Alisherov: education, experience, leadership, honors and skills.',
  alternates: {canonical: '/resume'},
};

const crimson = Crimson_Text({subsets: ['latin'], weight: ['400', '600'], style: ['normal', 'italic'], variable: '--font-cv', display: 'swap'});

const Row = ({l, r}: {l: React.ReactNode; r: React.ReactNode}) => <div className="cv-row"><span>{l}</span><span>{r}</span></div>;

export default function Resume() {
  return (
    <div className={`ns ns-resume ${crimson.variable}`} lang="en">
      <TrackView path="/resume"/>
      <div className="cv-screen-only">
        <PageTop path="/resume"/>
        <div className="ns-wrap cv-tools">
          <a className="ns-btn-wire" href="/cv">Download PDF</a>
          <PrintButton label="Print"/>
        </div>
      </div>
      <article className="cv-sheet">
        <header className="cv-head">
          <h1>{person.name}</h1>
          <p>{person.city.en} <i>|</i> <a href={`mailto:${person.email}`}>{person.email}</a> <i>|</i> <a href={`https://${person.site}`}>{person.site}</a> <i>|</i> <a href={person.linkedin}>linkedin.com/in/uzalisherov</a></p>
        </header>

        <section>
          <h2>Education</h2>
          {cv.education.map(e => (
            <div className="cv-item" key={e.org}>
              <Row l={<b>{e.org}</b>} r={e.place}/>
              <Row l={<em>{e.what}</em>} r={<em>{e.when}</em>}/>
              <ul><li>{e.note}</li></ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Experience</h2>
          {cv.experience.map(e => (
            <div className="cv-item" key={e.org}>
              <Row l={<b>{e.org}</b>} r={e.link}/>
              <Row l={<em>{e.role}</em>} r={<em>{e.when}</em>}/>
              <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Leadership &amp; community</h2>
          {cv.leadership.map(e => (
            <div className="cv-item" key={e.org}>
              <Row l={<><b>{e.org}</b>, <em>{e.role}</em></>} r={<em>{e.when}</em>}/>
              <ul><li>{e.text}</li></ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Projects</h2>
          {cv.projects.map(e => (
            <div className="cv-item" key={e.org}>
              <Row l={<><b>{e.org}</b>, {e.what}</>} r={<em>{e.when}</em>}/>
              <ul><li>{e.text}</li></ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Honors</h2>
          <ul className="cv-flat">
            {cv.honors.map(h => <li key={h.name}><Row l={<><b>{h.name}</b>: {h.text}</>} r={h.when}/></li>)}
          </ul>
        </section>

        <section>
          <h2>Skills &amp; interests</h2>
          <ul className="cv-flat">
            {cv.skills.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}
          </ul>
        </section>
      </article>
    </div>
  );
}
