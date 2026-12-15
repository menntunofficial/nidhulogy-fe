import type { Metadata } from 'next';
import { ld, pageGraph, pageMeta, PERSON_ID } from '@/lib/seo';
import Photo from '@/components/Photo';
import { CtaBand, RiseTitle, SectionHead } from '@/components/Blocks';
import { Heart, Polaroid, Sparkle } from '@/components/Decor';
import { site } from '@/data/site';
import { byId, byPick } from '@/lib/images';

const seo = {
  title: 'About · Creator & Biology Teacher',
  description: 'Meet Nidhi Dubey (@nidhulogy): a biology teacher turned content creator and model who explains beauty, travel and lifestyle in a way people remember.',
  path: '/about/',
  shareTitle: 'Meet Nidhi Dubey',
  shareDescription: 'Biology teacher, creator, traveller and model: the person behind @nidhulogy.',
  image: 'about',
  imageAlt: 'Nidhi Dubey smiling in the mountains',
};

export const metadata: Metadata = pageMeta(seo);

export default function About() {
  const a = site.about;
  const portrait = byPick('about-avatar')!;
  const measurements = Object.entries(site.measurements).filter(([, v]) => v);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageGraph({ path: seo.path, name: 'About Nidhi Dubey', type: 'AboutPage', description: seo.description, main: { mainEntity: { '@id': PERSON_ID } } }))} />
      <section className="wrap about-hero" aria-labelledby="ab-title">
        <div className="ah-copy">
          <p className="ey fade-up" style={{ ['--i' as string]: 0 }}>About · The study of Nidhi</p>
          <div id="ab-title"><RiseTitle text="Hi, I’m" accent="Nidhi." /></div>
          <p className="lead fade-up" style={{ ['--i' as string]: 3 }}>{a.lead}</p>
          <div className="chip-row fade-up" style={{ ['--i' as string]: 4 }}>
            {a.chips.map((c) => <span key={c} className="tag soft">{c}</span>)}
          </div>
        </div>
        <div className="ah-photo">
          <Polaroid photo={portrait} variant="square" priority caption={<>city lights &amp; me <Heart size={14} /></>} tilt={3} tape="lilac" sizes="(min-width: 960px) 36vw, 86vw" className="in" />
          <Sparkle size={24} className="tw" style={{ top: '4%', left: '-2%' }} />
          <Sparkle size={14} className="tw" style={{ bottom: '16%', right: '-3%', ['--tw' as string]: '1s' }} />
        </div>
      </section>

      <div className="wrap stack">
        {a.chapters.map((c, i) => (
          <section key={c.title} className={`chapter${i % 2 ? ' flip' : ''}`} aria-labelledby={`ch-${i}`}>
            <div className="ch-photo">
              <Polaroid photo={byId(c.photo)} caption={c.kicker.toLowerCase()} tilt={i % 2 ? 3 : -3} tape={(['pink', 'lilac', 'peach', 'pink'] as const)[i]} sizes="(min-width: 960px) 38vw, 86vw" />
            </div>
            <div className="ch-text reveal">
              <p className="ey">{String(i + 1).padStart(2, '0')} · {c.kicker}</p>
              <h2 id={`ch-${i}`} className="h2">{c.title}</h2>
              {c.body.map((p) => <p key={p.slice(0, 20)} className="body-lg">{p}</p>)}
            </div>
          </section>
        ))}

        <section aria-labelledby="treks-title" className="treks glass reveal">
          <p className="ey">On the trail</p>
          <h2 id="treks-title" className="h2">Places that shaped the <em>content</em></h2>
          <ol className="trail">
            {['Delhi → Mussoorie', ...site.treks].map((t, i) => (
              <li key={t} style={{ ['--d' as string]: `${i * 120}ms` }}><span className="dot" aria-hidden="true" />{t}</li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="values-title">
          <SectionHead kicker="How she works" title="What brands can" accent="count on" id="values-title" />
          <div className="values">
            {a.values.map((v, i) => (
              <article key={v.title} className={`value glass reveal tint-${i + 1}`} style={{ ['--d' as string]: `${i * 80}ms` }}>
                <h3>{v.title}</h3>
                <p>{v.line}</p>
              </article>
            ))}
          </div>
        </section>

        {measurements.length > 0 && (
          <section className="comp glass reveal" aria-labelledby="comp-title">
            <h2 id="comp-title" className="ey">Comp card</h2>
            <dl>
              {measurements.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
            {(site.compCardPdf || site.mediaKitPdf) && (
              <div className="actions">
                {site.compCardPdf && <a className="btn soft" href={site.compCardPdf} download>Comp card PDF</a>}
                {site.mediaKitPdf && <a className="btn soft" href={site.mediaKitPdf} download>Media kit PDF</a>}
              </div>
            )}
          </section>
        )}

        <CtaBand title="Want Nidhi to explain your product?" />
      </div>
    </>
  );
}
