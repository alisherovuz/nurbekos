import type {Metadata, Viewport} from 'next';
import {Caveat, Inter, Libre_Franklin, Onest, Schibsted_Grotesk} from 'next/font/google';
import './globals.css';

// Franklin Gothic was the typeface of the original Windows XP logo; Libre Franklin is its modern revival.
const inter = Inter({subsets: ['latin', 'cyrillic'], variable: '--font-inter', display: 'swap', preload: false});
const franklin = Libre_Franklin({subsets: ['latin'], weight: ['400', '500', '700', '800'], variable: '--font-display', display: 'swap', preload: false});
// The site: Schibsted Grotesk for headlines, Onest for reading, Caveat for the red-ink notes.
const display = Schibsted_Grotesk({subsets: ['latin', 'latin-ext'], variable: '--font-display-ns', display: 'swap'});
const body = Onest({subsets: ['latin', 'latin-ext'], variable: '--font-body-ns', display: 'swap'});
const hand = Caveat({subsets: ['latin', 'latin-ext'], variable: '--font-hand', display: 'swap'});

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
  themeColor: '#0a1120',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en" className={`${franklin.variable} ${inter.variable} ${display.variable} ${body.variable} ${hand.variable}`}><body>{children}</body></html>;
}
