import type {Metadata} from 'next';
import {notFound, redirect} from 'next/navigation';
import Home from '../home/Home';
import '../home/home.css';

type Props = {params: Promise<{path?: string[]}>};

// Old nurbekOS links still shared around: send them to the matching section.
const OLD_PATHS: Record<string, string> = {
  projects: '/#work', experience: '/#work', achievements: '/#awards', about: '/#about', contact: '/#contact',
  pictures: '/#about', documents: '/cv', archive: '/#work', games: '/', welcome: '/',
};

const TITLE = 'Nurbek Alisherov — Founder & AI builder';
const DESCRIPTION = 'I build things for young people in Central Asia: EduGrants, MentorGo, Empira and Archa. Based in Tashkent.';

export async function generateMetadata(): Promise<Metadata> {
  const og = `/og?${new URLSearchParams({t: 'Nurbek Alisherov', s: 'I build things for young people in Central Asia.', k: 'Founder & AI builder'})}`;
  return {
    title: {absolute: TITLE},
    description: DESCRIPTION,
    alternates: {canonical: '/'},
    openGraph: {title: TITLE, description: DESCRIPTION, url: '/', type: 'profile', siteName: 'Nurbek Alisherov', images: [{url: og, width: 1200, height: 630, alt: 'Nurbek Alisherov'}]},
    twitter: {card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [og]},
  };
}

export default async function Page({params}: Props) {
  const {path = []} = await params;
  if (path.length) {
    const target = OLD_PATHS[path[0]];
    if (target) redirect(target);
    notFound();
  }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Nurbek Alisherov',
    url: 'https://alisherov.com',
    image: 'https://alisherov.com/profile/nurbek-alisherov.jpg',
    jobTitle: 'Founder & AI builder',
    description: DESCRIPTION,
    address: {'@type': 'PostalAddress', addressLocality: 'Tashkent, Uzbekistan'},
    sameAs: ['https://www.linkedin.com/in/uzalisherov/', 'https://t.me/uzalisherov'],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}}/>
      <Home/>
    </>
  );
}
