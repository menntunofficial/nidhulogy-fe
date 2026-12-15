import type { Metadata } from 'next';
import { ld, pageGraph, pageMeta, PERSON_ID } from '@/lib/seo';
import Photo from '@/components/Photo';
import { CtaBand, RiseTitle, SectionHead } from '@/components/Blocks';
import { Arrow, Check, Plus } from '@/components/Icons';
import { site } from '@/data/site';
import { byId } from '@/lib/images';

const seo = {
  title: 'Brand Collaborations & Services',
  description: 'Work with Nidhi Dubey on modeling, ad shoots, Instagram and YouTube collabs and paid ads. Services, how it works, brands she\'s worked with and FAQs.',
  path: '/collaborate/',
  shareTitle: 'Work with Nidhi Dubey',
  shareDescription: 'Modeling, ad shoots and Instagram and YouTube campaigns. Replies within 48 hours.',
  image: 'collaborate',
  imageAlt: 'Nidhi Dubey in a red anarkali',
};

export const metadata: Metadata = pageMeta(seo);

export default function Collaborate() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: site.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageGraph({ path: seo.path, name: 'Brand collaborations', description: seo.description, extra: [{ '@type': 'ItemList', name: 'Collaboration services', itemListElement: site.services.map((sv, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: sv.title, description: sv.detail, serviceType: sv.title, provider: { '@id': PERSON_ID }, areaServed: { '@type': 'Country', name: 'India' } } })) }] }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqLd)} />

      <section className="wrap page-hero" aria-labelledby="co-title">
        <p className="ey fade-up" style={{ ['--i' as string]: 0 }}>Collaborate</p>
        <div id="co-title"><RiseTitle text="Let’s make your product" accent="make sense." /></div>
        <p className="lead fade-up" style={{ ['--i' as string]: 3 }}>
          Modeling, ad shoots, creator content and full campaigns across Instagram and YouTube. Every collaboration starts
          the same way: understanding your product well enough to explain it honestly.
        </p>
        <div className="chip-row fade-up" style={{ ['--i' as string]: 4 }}>
          {site.services.map((s) => <a key={s.id} href={`#${s.id}`} className="tag soft">{s.title}</a>)}
        </div>
      </section>

      <div className="wrap stack">
        {/* ---------- Services in detail ---------- */}
        <section aria-label="Services" className="services-detail">
          {site.services.map((s, i) => (
            <article key={s.id} id={s.id} className={`svc-card${i % 2 ? ' flip' : ''}`}>
              <div className="svc-photo reveal-img">
                <Photo photo={byId(s.photo)} sizes="(min-width: 960px) 34vw, 92vw" />
              </div>
              <div className="svc-body reveal">
                <p className="ey">{String(i + 1).padStart(2, '0')} · Service</p>
                <h2 className="h2">{s.title}</h2>
                <p className="body-lg">{s.detail}</p>
                <ul className="ticks">
                  {s.deliverables.map((d) => <li key={d}><Check size={16} />{d}</li>)}
                </ul>
                <a className="btn btn-primary" href={`/contact/?service=${s.id}`}>Enquire about this <Arrow size={18} /></a>
              </div>
            </article>
          ))}
        </section>

        {/* ---------- Brands ---------- */}
        <section aria-labelledby="brands-title">
          <SectionHead kicker="Trusted by" title="Brands she has" accent="worked with" id="brands-title"
            intro="From Korean skincare to Ayurveda, mindful jewellery to an AI app: brands that wanted their product explained, not just shown." />
          <ul className="brand-grid">
            {site.brands.map((b, i) => (
              <li key={b.name} className="brand-card glass reveal" style={{ ['--d' as string]: `${i * 60}ms` }}>
                <b>{b.name}</b>
                {b.line && <span>{b.line}</span>}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Process ---------- */}
        <section aria-labelledby="process-title">
          <SectionHead kicker="How it works" title="From brief to" accent="published" id="process-title" />
          <ol className="process">
            {site.process.map((p, i) => (
              <li key={p.title} className={`step glass reveal tint-${i + 1}`} style={{ ['--d' as string]: `${i * 90}ms` }}>
                <span className="step-n">{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.line}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- FAQ ---------- */}
        <section aria-labelledby="faq-title" className="faq-wrap">
          <SectionHead kicker="Questions" title="Good to" accent="know" id="faq-title" />
          <div className="faq">
            {site.faqs.map((f) => (
              <details key={f.q} className="faq-item glass reveal">
                <summary>{f.q}<Plus size={18} /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <CtaBand />
      </div>
    </>
  );
}
