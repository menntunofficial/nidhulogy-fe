import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/data/site';
import { ld, pageMeta, siteGraph } from '@/lib/seo';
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
  applicationName: 'nidhulogy',
  keywords: ['Nidhi Dubey', 'nidhulogy', 'Indian model', 'content creator', 'Instagram influencer', 'YouTube creator', 'brand collaboration', 'biology teacher', 'travel creator', 'beauty creator'],
  ...pageMeta({
    title: '',
    description: site.description,
    path: '/',
    shareTitle: `${site.name} · Model, creator and biology teacher`,
    shareDescription: 'Beauty, travel and lifestyle content that explains your product the way a teacher would. Brand collabs open.',
    image: 'home',
    imageAlt: 'Nidhi Dubey in the mountains, nidhulogy',
  }),
  // Set after the spread so the home page keeps the full title and the template applies to other pages.
  title: {
    default: `${site.name} · Model, Creator & Biology Teacher | nidhulogy`,
    template: `%s · Nidhi Dubey | nidhulogy`,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  ...(site.googleSiteVerification ? { verification: { google: site.googleSiteVerification } } : {}),
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico', sizes: '48x48' }],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  authors: [{ name: 'Menntun Technologies Private Limited' }],
  creator: 'Menntun Technologies Private Limited',
  publisher: 'Menntun Technologies Private Limited',
  category: 'Entertainment',
};


export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#130A17' },
    { media: '(prefers-color-scheme: light)', color: '#FBF4F1' },
  ],
  width: 'device-width',
  initialScale: 1,
  // Lets the layout use the iPhone's safe areas (home indicator, notch in landscape).
  viewportFit: 'cover',
};

// Sets the theme before the page paints: saved choice, else the phone's own setting.
const themeScript = `(function(){document.documentElement.classList.remove('no-js');try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t;var c=t==='light'?'#FBF4F1':'#130A17';document.querySelectorAll('meta[name=theme-color]').forEach(function(m){m.setAttribute('content',c)})}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`no-js ${fraunces.variable} ${manrope.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(siteGraph())} />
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
