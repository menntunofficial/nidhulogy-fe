'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Photo from './Photo';
import { ChevronL, Chevron, Close } from './Icons';
import type { Photo as P } from '@/lib/images';

/** Photos in their natural shape, in columns, with a full-screen viewer. */
export default function Masonry({ photos, label }: { photos: P[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    opener.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, close, step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="masonry">
        {photos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className="m-item reveal"
            style={{ ['--d' as string]: `${(i % 4) * 70}ms` }}
            onClick={(e) => {
              opener.current = e.currentTarget;
              setIndex(i);
            }}
            aria-label={`View larger: ${p.alt}`}
          >
            <Photo photo={p} variant="natural" sizes="(min-width: 1100px) 360px, (min-width: 640px) 31vw, 46vw" />
          </button>
        ))}
      </div>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${label}: photo ${index! + 1} of ${photos.length}`}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <Photo key={current.id} photo={current} variant="full" sizes="100vw" priority className="lb-img" />
          <button type="button" className="icon-btn lb-close" onClick={close} aria-label="Close" autoFocus><Close /></button>
          {photos.length > 1 && (
            <>
              <button type="button" className="icon-btn lb-prev" onClick={() => step(-1)} aria-label="Previous photo"><ChevronL /></button>
              <button type="button" className="icon-btn lb-next" onClick={() => step(1)} aria-label="Next photo"><Chevron /></button>
            </>
          )}
          <p className="lb-cap">{current.alt}<span>{label} · {index! + 1} / {photos.length}</span></p>
        </div>
      )}
    </>
  );
}
