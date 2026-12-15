'use client';

import { useEffect, useState } from 'react';
import { treats } from '@/data/site';
import { rupees, upiLink } from '@/lib/upi';
import { Heart, Sparkle } from './Decor';
import { Check, Copy, Download } from './Icons';
import UpiQr, { qrMatrix } from './UpiQr';

export type TreatChoice = { id: string; label: string; amount: number | null };

export const choiceOf = (id: string): TreatChoice => {
  const m = treats.menu.find((t) => t.id === id);
  return m ? { id: m.id, label: `${m.emoji} ${m.name}`, amount: m.amount } : { id: 'any', label: '💝 Any amount', amount: null };
};

/** Draws a shareable PNG of the QR so phone users can scan it from their gallery in any UPI app. */
async function saveQrPng(link: string, caption: string) {
  const { n, dark } = qrMatrix(link);
  const cell = 14, q = 4, qrPx = (n + q * 2) * cell, pad = 48, W = qrPx + pad * 2, H = qrPx + pad * 2 + 120;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#fbd9e6'); grad.addColorStop(1, '#e5dcfb');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(pad - 16, pad - 16, qrPx + 32, qrPx + 32, 28); g.fill();
  g.fillStyle = '#2a1230';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (dark[r][c]) g.fillRect(pad + (c + q) * cell, pad + (r + q) * cell, cell, cell);
  const b = Math.round(n * 0.2), o = pad + (q + (n - b) / 2) * cell;
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(o - cell / 2, o - cell / 2, (b + 1) * cell, (b + 1) * cell, 22); g.fill();
  g.fillStyle = '#c2477f'; g.beginPath(); g.roundRect(o + cell * 0.4, o + cell * 0.4, (b - 0.8) * cell, (b - 0.8) * cell, 18); g.fill();
  g.fillStyle = '#fff'; g.font = `${b * cell * 0.5}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('♥', o + (b * cell) / 2, o + (b * cell) / 2 + 2);
  g.fillStyle = '#3b1838'; g.font = '600 34px system-ui, sans-serif';
  g.fillText(caption, W / 2, qrPx + pad + 46);
  g.fillStyle = '#7a5a6e'; g.font = '24px system-ui, sans-serif';
  g.fillText(`${treats.upiId} · nidhulogy.in`, W / 2, qrPx + pad + 90);
  const a = document.createElement('a');
  a.href = cv.toDataURL('image/png');
  a.download = 'treat-for-nidhi.png';
  a.click();
}

/**
 * The gift card: chosen treat, its UPI QR, and the right buttons for the device.
 * Phones get "Pay in UPI app" (opens GPay, PhonePe, Paytm…) and "Save QR";
 * computers get the QR to scan with a phone.
 */
export function GiftCard({ choice, compact = false }: { choice: TreatChoice; compact?: boolean }) {
  const [phone, setPhone] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setPhone(matchMedia('(pointer: coarse)').matches), []);
  const link = upiLink(choice.amount);
  const caption = choice.amount ? `${choice.label} · ${rupees(choice.amount)}` : 'A little treat for Nidhi';

  const copy = async () => {
    try { await navigator.clipboard.writeText(treats.upiId); } catch { return; }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`gift-card${compact ? ' compact' : ''}`}>
      <span className="tape tape-peach" aria-hidden="true" />
      <p className="gc-for hand">a little treat for Nidhi <Heart size={14} /></p>
      <p className="gc-choice" aria-live="polite">
        <span>{choice.label}</span>
        <b>{choice.amount ? rupees(choice.amount) : 'you choose'}</b>
      </p>
      <div className="gc-qr" key={link}>
        <UpiQr value={link} label={`UPI QR code to send ${choice.amount ? rupees(choice.amount) : 'any amount'} to ${treats.payeeName}`} />
        <Sparkle size={14} className="tw" style={{ top: -8, right: -8 }} />
      </div>
      <p className="gc-scan">Scan with any UPI app · GPay, PhonePe, Paytm, BHIM</p>
      <div className="gc-actions">
        {phone && (
          <a className="btn btn-primary" href={link}>
            Pay {choice.amount ? rupees(choice.amount) : ''} in UPI app
          </a>
        )}
        <button type="button" className="btn soft" onClick={() => saveQrPng(link, caption)}>
          <Download size={16} /> Save QR{phone ? '' : ' image'}
        </button>
        <button type="button" className="btn soft" onClick={copy} aria-live="polite">
          {copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> {treats.upiId}</>}
        </button>
      </div>
      {!compact && (
        <p className="gc-check">Your UPI app will show <b>{treats.payeeName}</b>, so you know it&apos;s really her.</p>
      )}
    </div>
  );
}

/** Amount chips used inside the fan-note letter and on the gift card. */
export function TreatChips({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <div className="treat-chips" role="radiogroup" aria-label="Choose a treat">
      {treats.menu.map((t) => (
        <button key={t.id} type="button" role="radio" aria-checked={value === t.id} className="tchip" onClick={() => onChange(t.id)}>
          <span aria-hidden="true">{t.emoji}</span> {rupees(t.amount)}
        </button>
      ))}
      <button type="button" role="radio" aria-checked={value === 'any'} className="tchip" onClick={() => onChange('any')}>
        <span aria-hidden="true">💝</span> Any
      </button>
    </div>
  );
}
