import { site } from '@/data/site';
import { mailLink, whatsappLink } from '@/lib/contact';

export default function SiteFooter() {
  const mail = mailLink();
  const wa = whatsappLink();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="for-dark" src="/brand/logo-horizontal-white.svg" alt="nidhulogy" width={210} height={44} loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="for-light" src="/brand/logo-horizontal-plum.svg" alt="nidhulogy" width={210} height={44} loading="lazy" />
          <p>Model, creator and biology teacher. Content that explains, from skincare shelves to Himalayan passes.</p>
        </div>
        <nav aria-label="Pages" className="footer-col">
          <p className="ey">Explore</p>
          {site.nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <nav aria-label="Social and contact" className="footer-col">
          <p className="ey">Follow and reach</p>
          <a href={site.social.instagram} target="_blank" rel="noopener">Instagram · @nidhulogy</a>
          <a href={site.social.youtube} target="_blank" rel="noopener">YouTube · @nidhulogy</a>
          {wa && <a href={wa}>WhatsApp</a>}
          {mail && <a href={mail}>Email</a>}
          <a href="/privacy/">Privacy</a>
        </nav>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} Nidhi Dubey · nidhulogy</span>
        <span>Made with care in India</span>
      </div>
    </footer>
  );
}
