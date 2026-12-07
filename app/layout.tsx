import type {Metadata, Viewport} from 'next';
import {Inter, Libre_Franklin} from 'next/font/google';
import './globals.css';

// Franklin Gothic was the typeface of the original Windows XP logo; Libre Franklin is its modern revival.
const inter = Inter({subsets: ['latin', 'cyrillic'], variable: '--font-inter', display: 'swap'});
const franklin = Libre_Franklin({subsets: ['latin'], weight: ['400', '500', '700', '800'], variable: '--font-display', display: 'swap'});

const SITE_URL = process.env.SITE_URL || 'https://alisherov.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {default: 'Nurbek Alisherov — Founder & AI builder', template: '%s'},
  description: 'Nurbek Alisherov builds AI and education products for young people in Central Asia: EduGrants, MentorGo, Empira and Archa.',
  applicationName: 'Nurbek Alisherov',
  authors: [{name: 'Nurbek Alisherov', url: SITE_URL}],
  creator: 'Nurbek Alisherov',
  keywords: ['Nurbek Alisherov', 'EduGrants', 'Empira', 'Uzbekistan', 'AI', 'EdTech', 'founder', 'portfolio'],
  robots: {index: true, follow: true},
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en" className={`${franklin.variable} ${inter.variable}`}><body>{children}</body></html>;
}
