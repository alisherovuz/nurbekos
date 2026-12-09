import Link from 'next/link';
import './home/home.css';

export const metadata = {title: 'Page not found · Nurbek Alisherov'};

export default function NotFound() {
  return (
    <div className="nb-home">
      <main className="nb-hero" style={{minHeight: '100vh', display: 'flex', alignItems: 'center'}}>
        <div className="nb-hero-in">
          <p className="nb-eyebrow">404</p>
          <h1>This page doesn't exist.</h1>
          <p className="nb-tag">Maybe it moved, maybe it never was. Everything I do is on the home page.</p>
          <Link href="/" className="nb-btn-dark" style={{display: 'inline-flex', alignItems: 'center', color: '#fff'}}>Go home →</Link>
        </div>
      </main>
    </div>
  );
}
