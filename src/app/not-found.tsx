import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page could not be found on nidhulogy.in.',
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <div className="prose" style={{ textAlign: 'center', minHeight: '70vh', alignContent: 'center' }}>
      <p className="ey">404</p>
      <h1>This page went trekking.</h1>
      <p>It may have moved, or the link may be mistyped.</p>
      <p><a className="btn btn-primary" href="/">Back to nidhulogy.in</a></p>
    </div>
  );
}
