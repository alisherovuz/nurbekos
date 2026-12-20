// The fact sheet: each number, what it means, and the links that prove it. Used by /press and /for/<program>.
import {collection, featured} from './data';
import {TrackedLink} from './Inner';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function Facts({path, awardsOnly = false}: {path: string; awardsOnly?: boolean}) {
  const awards = collection.filter(c => c.ring && c.href && (!awardsOnly || c.kind === 'awards'));
  return (
    <ul className="ns-facts">
      {featured.map(f => (
        <li key={f.id}>
          <b>{f.number}</b>
          <div>
            <p><strong><a href={f.url} target="_blank" rel="noopener">{f.name}</a></strong> <span className="ns-facts-meta">{f.role.en} · {f.when}</span></p>
            <p>{cap(f.numberLabel.en)}</p>
            <p className="ns-facts-src">{f.receipts.map(r => <TrackedLink key={r.href + r.label.en} href={r.href} path={path} target={`receipt:${f.id}`} external>{r.label.en} ↗</TrackedLink>)}</p>
          </div>
        </li>
      ))}
      {awards.map(a => (
        <li key={a.name}>
          <b>{a.ring!.en}</b>
          <div>
            <p><strong>{a.name}</strong> <span className="ns-facts-meta">{Math.floor(a.year)}</span></p>
            <p>{cap(a.note.en)}.</p>
            <p className="ns-facts-src"><TrackedLink href={a.href!} path={path} target={`receipt:${a.name}`} external>Source ↗</TrackedLink></p>
          </div>
        </li>
      ))}
    </ul>
  );
}
