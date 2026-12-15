import type { ReactNode } from 'react';
import { site } from '@/data/site';
import { whatsappLink } from '@/lib/contact';
import { Arrow, Chat } from './Icons';
import { Heart, Sparkle, Squiggle } from './Decor';

/** Brand names scrolling endlessly. The list is doubled so the loop is seamless. */
export function Marquee() {
  const names = site.brands.map((b) => b.short);
  return (
    <div className="marquee" aria-label={`Brands: ${names.join(', ')}`}>
      <div className="marquee-track" aria-hidden="true">
        {[...names, ...names].map((n, i) => (
          <span key={i} className="marquee-item">{n}{i % 2 ? <Heart size={16} /> : <Sparkle size={16} />}</span>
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
        <span className="rw"><em className="squig" style={{ ['--i' as string]: words.length }}>{accent}<Squiggle /></em></span>
      )}
    </Tag>
  );
}

export function SectionHead({ kicker, title, accent, intro, id, align, note }: { kicker: string; title: string; accent?: string; intro?: ReactNode; id?: string; align?: 'center'; note?: string }) {
  return (
    <div className={`sec-head reveal${align === 'center' ? ' center' : ''}`}>
      <p className="ey">{kicker}</p>
      {note && <p className="hand sec-note" aria-hidden="true">{note}</p>}
      <h2 id={id} className="h2">{title}{accent && <> <em className="squig">{accent}<Squiggle /></em></>}</h2>
      {intro && <p className="lead">{intro}</p>}
    </div>
  );
}

export function CtaBand({ title = 'Have a product people should understand?', line = 'Tell us about your brand. We reply within 48 hours with ideas and a clear quote.' }: { title?: string; line?: string }) {
  const wa = whatsappLink();
  return (
    <section className="cta-band reveal" aria-label="Start a collaboration">
      <div className="cta-glow" aria-hidden="true" />
      <Sparkle size={22} className="tw" style={{ top: '18%', left: '12%' }} />
      <Sparkle size={14} className="tw" style={{ top: '30%', right: '14%', ['--tw' as string]: '1.2s' }} />
      <Sparkle size={18} className="tw" style={{ bottom: '18%', left: '22%', ['--tw' as string]: '0.6s' }} />
      <Sparkle size={12} className="tw" style={{ bottom: '24%', right: '24%', ['--tw' as string]: '1.8s' }} />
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
