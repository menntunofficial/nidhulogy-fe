'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';
import { Close, HeartFill, Menu, Moon, Sun } from './Icons';

export const isActive = (path: string, href: string) =>
  href === '/' ? path === '/' : path === href || path === href.replace(/\/$/, '');

export default function SiteHeader() {
  const path = usePathname() || '/';
  const [theme, setTheme] = useState<'dark' | 'light' | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as 'dark' | 'light') || 'dark');
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pages change without a reload now, so close the menu when the page changes.
  useEffect(() => setOpen(false), [path]);

  // Keep the phone's browser bar (Android Chrome, iOS Safari) the same colour as the page.
  // Next.js rewrites these tags on each page change, so set them again after it does.
  useEffect(() => {
    if (!theme) return;
    const c = theme === 'light' ? '#FBF4F1' : '#130A17';
    const apply = () => document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', c));
    apply();
    const t = setTimeout(apply, 120);
    return () => clearTimeout(t);
  }, [theme, path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch {}
      setTheme(next);
    };
    // Smooth cross-fade between themes where the browser supports it.
    const d = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (d.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(apply);
    else apply();
  };

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className={`topbar glass${scrolled ? ' scrolled' : ''}`}>
        <Link prefetch={false} href="/" className="logo" aria-label="nidhulogy home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="for-dark" src="/brand/logo-horizontal-white.svg" alt="" width={760} height={160} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="for-light" src="/brand/logo-horizontal-plum.svg" alt="" width={760} height={160} />
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          {site.nav.slice(1, 4).map((l) => (
            <Link prefetch={false} key={l.href} href={l.href} aria-current={isActive(path, l.href) ? 'page' : undefined}>{l.label}</Link>
          ))}
          <Link prefetch={false} href="/notes/" className="nav-note" aria-current={isActive(path, '/notes/') ? 'page' : undefined}>
            <HeartFill size={14} /> Fan notes
          </Link>
        </nav>
        <div className="top-actions">
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label="Dark mode"
            className="theme-switch"
            onClick={toggle}
            data-state={theme ?? 'dark'}
          >
            <span className="ts-track" aria-hidden="true"><Sun size={14} /><Moon size={14} /></span>
            <span className="ts-knob" aria-hidden="true">{theme === 'light' ? <Sun size={14} /> : <Moon size={14} />}</span>
          </button>
          <button type="button" className="icon-btn soft menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <Menu />
          </button>
          <Link prefetch={false} href="/contact/" className="btn btn-primary">Work with me</Link>
        </div>
      </header>

      {open && (
        <>
          <div className="sheet-backdrop" onClick={() => setOpen(false)} />
          <nav className="sheet glass" aria-label="Menu">
            <div className="sheet-head">
              <span className="ey">Menu</span>
              <button type="button" className="icon-btn soft" onClick={() => setOpen(false)} aria-label="Close menu"><Close /></button>
            </div>
            {site.nav.map((l, i) => (
              <Link prefetch={false} key={l.href} href={l.href} style={{ ['--i' as string]: i }} aria-current={isActive(path, l.href) ? 'page' : undefined}>
                {l.label}
                {l.href === '/notes/' && <span className="new-tag">photos too</span>}
              </Link>
            ))}
            <div className="sheet-social">
              <a href={site.social.instagram} target="_blank" rel="noopener">Instagram</a>
              <a href={site.social.youtube} target="_blank" rel="noopener">YouTube</a>
            </div>
          </nav>
        </>
      )}
    </>
  );
}
