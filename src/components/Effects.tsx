'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Page-wide effects, set up once per page:
 *  - scroll reveals (.reveal, .reveal-img get the class "in")
 *  - a soft spotlight that follows the pointer across glass cards (desktop)
 *  - "magnetic" primary buttons that lean toward the pointer (desktop)
 * Everything is skipped for visitors who ask for reduced motion.
 */
export default function Effects() {
  // Re-run for each page: pages now change without a full reload.
  const path = usePathname();
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal, .reveal-img'));

    let io: IntersectionObserver | null = null;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io!.unobserve(e.target);
            }
          }
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
      );
      els.forEach((el) => io!.observe(el));
    }

    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce || !fine) return () => io?.disconnect();

    // Spotlight: one listener for the whole page.
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.glass, .spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    // Magnetic buttons.
    const mags = Array.from(document.querySelectorAll<HTMLElement>('.btn-primary, .magnetic'));
    const handlers = mags.map((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
        el.style.translate = `${x}px ${y}px`;
      };
      const leave = () => (el.style.translate = '');
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });

    return () => {
      io?.disconnect();
      document.removeEventListener('pointermove', onMove);
      handlers.forEach((off) => off());
    };
  }, [path]);
  return null;
}
