import Link from 'next/link';
import './home/site.css';

export const metadata = {title: 'Page not found · Nurbek Alisherov'};

export default function NotFound() {
  return (
    <div className="ns">
      <main className="ns-night ns-404">
        <div className="ns-wrap">
          <h1 className="ns-h2 ns-h2-big">This page has a missing <span className="ns-wire">wire</span>.</h1>
          <p className="ns-sub">It moved, or it never was. Everything I do is on the home page.</p>
          <Link href="/" className="ns-btn-wire" style={{marginTop: 32, display: 'inline-flex'}}>Go home</Link>
        </div>
      </main>
    </div>
  );
}
