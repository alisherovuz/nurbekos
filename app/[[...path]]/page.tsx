import type {Metadata} from 'next';
import {notFound, redirect} from 'next/navigation';
import Site from '../home/Site';
import {bios, person, type Lang} from '../home/data';
import '../home/site.css';

type Props = {params: Promise<{path?: string[]}>};

// Old nurbekOS links still shared around: send them to the matching section.
const OLD_PATHS: Record<string, string> = {
  projects: '/#work', experience: '/#everything', achievements: '/#everything', awards: '/#everything', about: '/#about', contact: '/#ask',
  pictures: '/#moments', documents: '/cv', archive: '/#everything', games: '/', welcome: '/', press: '/', speaking: '/',
};

const META: Record<Lang, {title: string; description: string; tagline: string}> = {
  en: {title: 'Nurbek Alisherov: founder from Uzbekistan', description: 'Archa reached 6M players in 10 days with no ads. EduGrants serves 300,000+ students. Empira has paying teachers. Every number here links to its proof.', tagline: 'It started with one missing wire.'},
  uz: {title: 'Nurbek Alisherov: O‘zbekistonlik asoschi', description: 'Archa reklamasiz 10 kunda 6M o‘yinchiga yetdi. EduGrants 300 000+ talabaga xizmat qiladi. Empira’dan o‘qituvchilar pul to‘lab foydalanadi. Har bir raqam o‘z isbotiga olib boradi.', tagline: 'Hammasi bitta uzilgan simdan boshlangan.'},
};

function langOf(path: string[]): Lang | null {
  if (!path.length) return 'en';
  if (path.length === 1 && path[0] === 'uz') return 'uz';
  return null;
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {path = []} = await params;
  const lang = langOf(path) || 'en';
  const m = META[lang];
  const og = `/og?${new URLSearchParams({t: 'Nurbek Alisherov', s: m.tagline, k: lang === 'en' ? 'Founder · Uzbekistan' : 'Asoschi · O‘zbekiston'})}`;
  const url = lang === 'en' ? '/' : '/uz';
  return {
    title: {absolute: m.title},
    description: m.description,
    alternates: {canonical: url, languages: {en: '/', uz: '/uz'}},
    openGraph: {title: m.title, description: m.description, url, type: 'profile', siteName: 'Nurbek Alisherov', locale: lang === 'en' ? 'en_US' : 'uz_UZ', images: [{url: og, width: 1200, height: 630, alt: 'Nurbek Alisherov'}]},
    twitter: {card: 'summary_large_image', title: m.title, description: m.description, images: [og]},
  };
}

export default async function Page({params}: Props) {
  const {path = []} = await params;
  const lang = langOf(path);
  if (!lang) {
    const target = OLD_PATHS[path[0]];
    if (target) redirect(target);
    notFound();
  }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    url: 'https://alisherov.com',
    image: `https://alisherov.com${person.photo}`,
    jobTitle: 'Founder',
    description: bios.short.en,
    address: {'@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ'},
    alumniOf: {'@type': 'CollegeOrUniversity', name: 'British Management University'},
    sameAs: [person.linkedin, person.telegram, person.instagram],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}}/>
      <Site lang={lang}/>
    </>
  );
}
