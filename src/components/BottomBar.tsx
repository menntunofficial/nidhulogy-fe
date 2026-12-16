'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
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

const isTyping = (el: Element | null) =>
  !!el && (el.matches('textarea, select, [contenteditable="true"]') ||
    (el.matches('input') && !['checkbox', 'radio', 'button', 'submit', 'range', 'file', 'color'].includes((el as HTMLInputElement).type)));

/**
 * Phone tab bar. Pages switch instantly (no reload), a soft pill slides to the page
 * you're on, and the raised heart in the middle opens Fan notes.
 * It tucks away while you scroll down through photos or type in a form (Android keeps
 * fixed bars above the keyboard, where they'd cover the field), and comes back on the
 * way up, near the end of a page, or when you leave the field.
 */
export default function BottomBar() {
  const path = usePathname() || '/';
  const current = items.findIndex((i) => isActive(path, i.href));
  const [pill, setPill] = useState(current);
  const [hidden, setHidden] = useState(false);
  const [typing, setTyping] = useState(false);
  const lastY = useRef(0);

  useEffect(() => setPill(current), [current]);
  // A new page opens at its top, instantly (the site's smooth scrolling is for in-page links).
  const firstPath = useRef(path);
  useEffect(() => {
    setHidden(false);
    if (firstPath.current === path) return;
    firstPath.current = path;
    if (!location.hash) {
      const root = document.documentElement;
      const prev = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      scrollTo(0, 0);
      root.style.scrollBehavior = prev;
    }
    lastY.current = 0;
  }, [path]);

  useEffect(() => {
    lastY.current = scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        const dy = y - lastY.current;
        const nearEnd = innerHeight + y >= document.documentElement.scrollHeight - 160;
        if (y < 80 || nearEnd || dy < -6) setHidden(false);
        else if (dy > 10) setHidden(true);
        if (Math.abs(dy) > 6) lastY.current = y;
        ticking = false;
      });
    };
    const onFocusIn = (e: FocusEvent) => setTyping(isTyping(e.target as Element));
    const onFocusOut = () => setTimeout(() => setTyping(isTyping(document.activeElement)), 0);
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      removeEventListener('scroll', onScroll);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const showPill = pill >= 0 && !items[pill]?.star;

  return (
    <nav
      className={`bottombar${hidden || typing ? ' tucked' : ''}`}
      aria-label="Quick links"
      style={{ ['--pill' as string]: pill }}
    >
      {showPill && <span className="bb-pill" aria-hidden="true" />}
      {items.map(({ href, label, Icon, star }, i) => (
        <Link
          key={href}
          href={href}
          prefetch={false}
          className={star ? 'bb-star' : undefined}
          aria-current={i === current ? 'page' : undefined}
          onClick={() => setPill(i)}
          tabIndex={hidden || typing ? -1 : undefined}
        >
          {star ? <span className="bb-heart"><Icon size={22} /></span> : <Icon size={20} />}
          <span className="bb-label">{label}</span>
        </Link>
      ))}
    </nav>
  );
}
