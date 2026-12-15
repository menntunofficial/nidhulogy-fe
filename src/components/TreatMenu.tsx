'use client';

import { useEffect, useState } from 'react';
import { treats } from '@/data/site';
import { rupees } from '@/lib/upi';
import { GiftCard, choiceOf } from './TreatCard';

/** Café-style menu: pick a treat and the gift card beside it updates its QR and amount. */
export default function TreatMenu() {
  const [id, setId] = useState(treats.menu[0].id);

  // /treat/?t=book opens with that treat chosen.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('t');
    if (t && (t === 'any' || treats.menu.some((m) => m.id === t))) setId(t);
  }, []);

  return (
    <div className="treat-layout">
      <div className="menu-card" role="radiogroup" aria-labelledby="menu-title">
        <span className="tape tape-lilac" aria-hidden="true" />
        <p className="menu-title hand" id="menu-title">nidhi&apos;s treat menu</p>
        <p className="menu-sub">pick one, or choose your own amount</p>
        {treats.menu.map((t) => (
          <button key={t.id} type="button" role="radio" aria-checked={id === t.id} className="menu-item" onClick={() => setId(t.id)}>
            <span className="mi-emoji" aria-hidden="true">{t.emoji}</span>
            <span className="mi-text"><b>{t.name}</b><small>{t.line}</small></span>
            <span className="mi-dots" aria-hidden="true" />
            <span className="mi-price">{rupees(t.amount)}</span>
          </button>
        ))}
        <button type="button" role="radio" aria-checked={id === 'any'} className="menu-item" onClick={() => setId('any')}>
          <span className="mi-emoji" aria-hidden="true">💝</span>
          <span className="mi-text"><b>Your own amount</b><small>any treat, big or small</small></span>
          <span className="mi-dots" aria-hidden="true" />
          <span className="mi-price">₹ you choose</span>
        </button>
      </div>

      <div className="treat-side">
        <GiftCard choice={choiceOf(id)} />
        <a className="sent-one glass" href={`/notes/?treat=${id}`}>
          <span className="hand">sent one?</span>
          <span>Leave her a note with it, signed or anonymous →</span>
        </a>
      </div>
    </div>
  );
}
