import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {bios, person, programs} from '../../home/data';
import {Facts} from '../../home/Facts';
import {PageTop, ProgramContact, TrackView, TrackedLink} from '../../home/Inner';
import '../../home/site.css';

// One private page per application: /for/yc, /for/appworks… Every open is recorded
// in the admin with its path, so he can see when a program actually read it.
export const dynamicParams = false;
export function generateStaticParams() { return programs.map(p => ({slug: p.slug})); }

type Props = {params: Promise<{slug: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const p = programs.find(x => x.slug === slug);
  return {
    title: p ? `For ${p.name} · Nurbek Alisherov` : 'Nurbek Alisherov',
    robots: {index: false, follow: false},
  };
}

export default async function ForProgram({params}: Props) {
  const {slug} = await params;
  const p = programs.find(x => x.slug === slug);
  if (!p) notFound();
  const path = `/for/${p.slug}`;
  return (
    <div className="ns" lang="en">
      <TrackView path={path}/>
      <PageTop path={path}/>
      <main className="ns-wrap ns-page">
        <h1 className="ns-h2 ns-h2-big">Hi, {p.name} team.</h1>
        <p className="ns-lead">{p.note.en || bios.short.en}</p>
        <div className="ns-actions">
          <TrackedLink className="ns-btn-wire" href="/cv" path={path} target="for:cv">Download my CV (PDF)</TrackedLink>
          <TrackedLink className="ns-btn-line" href="/" path={path} target="for:site">The full story</TrackedLink>
          <TrackedLink className="ns-btn-line" href="/press" path={path} target="for:press">Press kit</TrackedLink>
        </div>

        <section className="ns-block" aria-labelledby="proof">
          <h2 id="proof" className="ns-h3">What I’ve built, with proof</h2>
          <Facts path={path} awardsOnly/>
        </section>

        <section className="ns-block" aria-labelledby="talk">
          <h2 id="talk" className="ns-h3">Want to talk?</h2>
          <p className="ns-sub ns-sub-tight">This goes straight to my Telegram. Or write to <a className="ns-inline" href={`mailto:${person.email}`}>{person.email}</a>.</p>
          <ProgramContact program={p.name} path={path}/>
        </section>
      </main>
    </div>
  );
}
