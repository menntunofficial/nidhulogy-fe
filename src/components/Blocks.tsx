import type { ReactNode } from 'react';
import { site } from '@/data/site';
import { whatsappLink } from '@/lib/contact';
import { Arrow, Chat } from './Icons';

/** Brand names scrolling endlessly. The list is doubled so the loop is seamless. */
export function Marquee() {
  const names = site.brands.map((b) => b.short);
  return (
    <div className="marquee" aria-label={`Brands: ${names.join(', ')}`}>
      <div className="marquee-track" aria-hidden="true">
        {[...names, ...names].map((n, i) => (
          <span key={i} className="marquee-item">{n}<i>✦</i></span>
        ))}
      </div>
    </div>
  );
}

/** Animated headline: each word rises in turn. */
export function RiseTitle({ text, accent, as: Tag = 'h1', className = 'h1' }: { text: string; accent?: string; as?: 'h1' | 'h2'; className?: string }) {
  const words = text.split(' ');
  return (
    <Tag className={`${className} rise`}>
      {words.map((w, i) => (
        <span key={i}><span className="rw"><span style={{ ['--i' as string]: i }}>{w}</span></span>{' '}</span>
      ))}
      {accent && (
        <span className="rw"><em style={{ ['--i' as string]: words.length }}>{accent}</em></span>
      )}
    </Tag>
  );
}

export function SectionHead({ kicker, title, accent, intro, id, align }: { kicker: string; title: string; accent?: string; intro?: ReactNode; id?: string; align?: 'center' }) {
  return (
    <div className={`sec-head reveal${align === 'center' ? ' center' : ''}`}>
      <p className="ey">{kicker}</p>
      <h2 id={id} className="h2">{title}{accent && <> <em>{accent}</em></>}</h2>
      {intro && <p className="lead">{intro}</p>}
    </div>
  );
}

export function CtaBand({ title = 'Have a product people should understand?', line = 'Tell us about your brand. We reply within 48 hours with ideas and a clear quote.' }: { title?: string; line?: string }) {
  const wa = whatsappLink();
  return (
    <section className="cta-band reveal" aria-label="Start a collaboration">
      <div className="cta-glow" aria-hidden="true" />
      <p className="ey">Let&apos;s create</p>
      <h2 className="h2">{title}</h2>
      <p className="lead">{line}</p>
      <div className="cta-actions">
        <a className="btn btn-primary" href="/contact/">Start a collaboration <Arrow size={18} /></a>
        {wa ? (
          <a className="btn btn-glass glass" href={wa}><Chat size={18} /> WhatsApp</a>
        ) : (
          <a className="btn btn-glass glass" href="/collaborate/">How it works</a>
        )}
      </div>
    </section>
  );
}
