'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';
import { mailLink, whatsappLink } from '@/lib/contact';
import { isActive } from './SiteHeader';
import { Heart, Sparkle } from './Decor';

export const company = 'Menntun Technologies Private Limited';

export default function SiteFooter() {
  const path = usePathname() || '/';
  const mail = mailLink();
  const wa = whatsappLink();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="for-dark" src="/brand/logo-horizontal-white.svg" alt="nidhulogy" width={210} height={44} loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="for-light" src="/brand/logo-horizontal-plum.svg" alt="nidhulogy" width={210} height={44} loading="lazy" />
          <p>Model, creator and biology teacher. Content that explains, from skincare shelves to Himalayan passes.</p>
          <p className="hand footer-sign">with love, Nidhi <Heart size={16} /></p>
        </div>
        <nav aria-label="Pages" className="footer-col">
          <p className="ey">Explore</p>
          {site.nav.map((l) => (
            <Link key={l.href} href={l.href} prefetch={false} aria-current={isActive(path, l.href) ? 'page' : undefined}>{l.label}</Link>
          ))}
        </nav>
        <nav aria-label="Social and contact" className="footer-col">
          <p className="ey">Follow and reach</p>
          <a href={site.social.instagram} target="_blank" rel="noopener">Instagram · @nidhulogy</a>
          <a href={site.social.youtube} target="_blank" rel="noopener">YouTube · @nidhulogy</a>
          {wa && <a href={wa}>WhatsApp</a>}
          {mail && <a href={mail}>Email</a>}
          <Link href="/privacy/" prefetch={false} aria-current={isActive(path, '/privacy/') ? 'page' : undefined}>Privacy</Link>
        </nav>
      </div>

      <div className="wrap footer-base">
        <p className="made-by">
          <Sparkle size={12} />
          <span>Designed and developed by <b>{company}</b></span>
        </p>
        <p>© {year} {company}. All rights reserved.</p>
      </div>
    </footer>
  );
}
