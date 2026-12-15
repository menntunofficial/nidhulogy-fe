'use client';

import { usePathname } from 'next/navigation';
import { Grid, Home, Mail, User } from './Icons';
import { isActive } from './SiteHeader';

const items = [
  { href: '/', label: 'Home', Icon: Home },
  { href: '/portfolio/', label: 'Portfolio', Icon: Grid },
  { href: '/about/', label: 'About', Icon: User },
];

/** Thumb-reach navigation on phones. */
export default function BottomBar() {
  const path = usePathname() || '/';
  return (
    <nav className="bottombar glass" aria-label="Quick links">
      {items.map(({ href, label, Icon }) => (
        <a key={href} href={href} aria-current={isActive(path, href) ? 'page' : undefined}>
          <Icon size={18} />
          {label}
        </a>
      ))}
      <a href="/contact/" className="book" aria-current={isActive(path, '/contact/') ? 'page' : undefined}>
        <Mail size={18} />
        Book
      </a>
    </nav>
  );
}
