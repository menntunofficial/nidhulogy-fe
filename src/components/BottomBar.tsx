'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Grid, Home, Mail, Spark, User } from './Icons';
import { isActive } from './SiteHeader';

const items = [
  { href: '/', label: 'Home', Icon: Home },
  { href: '/portfolio/', label: 'Portfolio', Icon: Grid },
  { href: '/about/', label: 'About', Icon: User },
  { href: '/collaborate/', label: 'Collab', Icon: Spark },
  { href: '/contact/', label: 'Book', Icon: Mail },
];

/**
 * Thumb-reach navigation on phones. A soft pill sits behind the page you're on
 * and slides to the next one when you tap.
 */
export default function BottomBar() {
  const path = usePathname() || '/';
  const current = items.findIndex((i) => isActive(path, i.href));
  const [pill, setPill] = useState(current);

  useEffect(() => setPill(current), [current]);

  return (
    <nav className="bottombar glass" aria-label="Quick links" style={{ ['--pill' as string]: pill }}>
      {pill >= 0 && <span className="bb-pill" aria-hidden="true" />}
      {items.map(({ href, label, Icon }, i) => (
        <a
          key={href}
          href={href}
          aria-current={i === current ? 'page' : undefined}
          onClick={() => setPill(i)}
        >
          <Icon size={19} />
          {label}
        </a>
      ))}
    </nav>
  );
}
