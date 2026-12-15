'use client';

import { useEffect, useState } from 'react';
import { Close, Menu, Moon, Sun } from './Icons';

const links = [
  { href: '#work', label: 'Portfolio' },
  { href: '#brands', label: 'Brands' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [theme, setTheme] = useState<'dark' | 'light' | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as 'dark' | 'light') || 'dark');
  }, []);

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
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    setTheme(next);
  };

  return (
    <>
      <header className="topbar glass">
        <a href="#top" className="logo" aria-label="nidhulogy, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="for-dark" src="/brand/logo-horizontal-white.svg" alt="" width={760} height={160} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="for-light" src="/brand/logo-horizontal-plum.svg" alt="" width={760} height={160} />
        </a>
        <nav className="nav-desktop" aria-label="Main">
          {links.slice(0, 4).map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="top-actions">
          <button
            type="button"
            className="icon-btn soft"
            onClick={toggle}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon /> : <Sun />}
          </button>
          <button type="button" className="icon-btn soft menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <Menu />
          </button>
          <a href="#contact" className="btn btn-primary">Work with me</a>
        </div>
      </header>

      {open && (
        <>
          <div className="sheet-backdrop" onClick={() => setOpen(false)} />
          <nav className="sheet glass" aria-label="Menu">
            <div className="sheet-head">
              <span className="ey">Menu</span>
              <button type="button" className="icon-btn soft" onClick={() => setOpen(false)} aria-label="Close menu">
                <Close />
              </button>
            </div>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
          </nav>
        </>
      )}
    </>
  );
}
