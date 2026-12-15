import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/data/site';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import BottomBar from '@/components/BottomBar';
import Effects from '@/components/Effects';
import './globals.css';

const fraunces = localFont({
  src: [
    { path: '../fonts/Fraunces.woff2', style: 'normal', weight: '300 600' },
    { path: '../fonts/Fraunces-Italic.woff2', style: 'italic', weight: '300 600' },
  ],
  variable: '--font-display',
  display: 'swap',
});

const caveat = localFont({
  src: [{ path: '../fonts/Caveat.woff2', style: 'normal', weight: '500 700' }],
  variable: '--font-hand',
  display: 'swap',
});

const manrope = localFont({
  src: [{ path: '../fonts/Manrope.woff2', style: 'normal', weight: '200 800' }],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Model, creator and biology teacher | nidhulogy`,
    template: `%s · Nidhi Dubey | nidhulogy`,
  },
  description: site.description,
  keywords: ['Nidhi Dubey', 'nidhulogy', 'model', 'Indian creator', 'influencer', 'brand collaboration', 'biology teacher', 'travel creator'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: 'nidhulogy',
    title: `${site.name} · Model, creator and biology teacher`,
    description: site.description,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Nidhi Dubey, nidhulogy' }],
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', images: ['/og-image.jpg'] },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: '48x48' }],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  authors: [{ name: 'Menntun Technologies Private Limited' }],
  creator: 'Menntun Technologies Private Limited',
  publisher: 'Menntun Technologies Private Limited',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#130A17' },
    { media: '(prefers-color-scheme: light)', color: '#FBF4F1' },
  ],
  width: 'device-width',
  initialScale: 1,
};

// Sets the theme before the page paints: saved choice, else the phone's own setting.
const themeScript = `(function(){document.documentElement.classList.remove('no-js');try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`no-js ${fraunces.variable} ${manrope.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="orbs" aria-hidden="true"><span /><span /><span /></div>
        <div className="grain" aria-hidden="true" />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <BottomBar />
        <Effects />
      </body>
    </html>
  );
}
