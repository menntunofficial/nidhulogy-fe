'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Grid, HeartFill, Home, Mail, Spark } from './Icons';
import { isActive } from './SiteHeader';

const items = [
  { href: '/', label: 'Home', Icon: Home },
  { href: '/portfolio/', label: 'Portfolio', Icon: Grid },
  { href: '/notes/', label: 'Fan note', Icon: HeartFill, star: true },
  { href: '/collaborate/', label: 'Collab', Icon: Spark },
  { href: '/contact/', label: 'Book', Icon: Mail },
];

/**
 * Thumb-reach navigation on phones. A soft pill sits behind the page you're on
 * and slides to the next one when you tap. Fan notes is the raised heart in the middle.
 */
export default function BottomBar() {
  const path = usePathname() || '/';
  const current = items.findIndex((i) => isActive(path, i.href));
  const [pill, setPill] = useState(current);

  useEffect(() => setPill(current), [current]);
  const showPill = pill >= 0 && !items[pill]?.star;

  return (
    <nav className="bottombar glass" aria-label="Quick links" style={{ ['--pill' as string]: pill }}>
      {showPill && <span className="bb-pill" aria-hidden="true" />}
      {items.map(({ href, label, Icon, star }, i) => (
        <a
          key={href}
          href={href}
          className={star ? 'bb-star' : undefined}
          aria-current={i === current ? 'page' : undefined}
          onClick={() => setPill(i)}
        >
          {star ? <span className="bb-heart"><Icon size={22} /></span> : <Icon size={19} />}
          {label}
        </a>
      ))}
    </nav>
  );
}
