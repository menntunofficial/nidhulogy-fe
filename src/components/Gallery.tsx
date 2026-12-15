'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Photo from './Photo';
import { ChevronL, Chevron, Close } from './Icons';
import { CATEGORY_LABELS, categories, gallery } from '@/lib/images';

const FIRST = 12;

export default function Gallery() {
  const [filter, setFilter] = useState<string>('all');
  const [showAll, setShowAll] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const list = useMemo(() => (filter === 'all' ? gallery : gallery.filter((p) => p.category === filter)), [filter]);
  const visible = showAll || filter !== 'all' ? list : list.slice(0, FIRST);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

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

  const current = index === null ? null : list[index];

  return (
    <>
      <div className="hscroll" role="group" aria-label="Filter photos">
        <button type="button" className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All</button>
        {categories.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {CATEGORY_LABELS[c]}
          </button>
        ))}
      </div>

      <div className="grid">
        {visible.map((p) => (
          <button key={p.id} type="button" className="card" onClick={() => setIndex(list.indexOf(p))} aria-label={`Open photo: ${p.alt}`}>
            <Photo photo={p} sizes="(min-width: 960px) 280px, (min-width: 640px) 30vw, 44vw" />
            <span className="lbl glass">{CATEGORY_LABELS[p.category]}</span>
          </button>
        ))}
      </div>

      {filter === 'all' && !showAll && list.length > FIRST && (
        <button type="button" className="btn btn-glass glass more" onClick={() => setShowAll(true)}>
          See all {list.length} photos
        </button>
      )}

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <Photo photo={current} variant="full" priority />
          <button type="button" className="icon-btn lb-close" onClick={close} aria-label="Close photo" autoFocus><Close /></button>
          <button type="button" className="icon-btn lb-prev" onClick={() => step(-1)} aria-label="Previous photo"><ChevronL /></button>
          <button type="button" className="icon-btn lb-next" onClick={() => step(1)} aria-label="Next photo"><Chevron /></button>
          <p className="lb-cap">{current.alt} · {index! + 1} / {list.length}</p>
        </div>
      )}
    </>
  );
}
