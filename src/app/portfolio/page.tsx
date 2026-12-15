import type { Metadata } from 'next';
import Masonry from '@/components/Masonry';
import Photo from '@/components/Photo';
import { CtaBand, RiseTitle } from '@/components/Blocks';
import { site } from '@/data/site';
import { byIds } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Nidhi Dubey’s modeling and creator portfolio: mountains, street style, festive and ethnic looks, café moments and beauty close-ups.',
  alternates: { canonical: '/portfolio/' },
};

export default function Portfolio() {
  const series = site.series.map((s) => ({ ...s, list: byIds(s.photos) }));
  const total = series.reduce((n, s) => n + s.list.length, 0);

  return (
    <>
      <section className="wrap page-hero" aria-labelledby="ph-title">
        <p className="ey fade-up" style={{ ['--i' as string]: 0 }}>Portfolio · {total} photographs</p>
        <div id="ph-title" className="title-wrap"><RiseTitle text="Her work," accent="in series" /></div>
        <p className="hand hero-tip fade-up" style={{ ['--i' as string]: 4 }} aria-hidden="true">tap any photo to see it big</p>
        <p className="lead fade-up" style={{ ['--i' as string]: 3 }}>
          Six stories, one face. Each series shows a different side of what Nidhi brings to a brand: the mountains,
          the city, festive wear, quiet café mornings, rivers and the glow after dark. Tap any photo to see it full screen.
        </p>
      </section>

      {/* Series covers: a quick visual index that jumps to each series */}
      <nav className="wrap series-index" aria-label="Series">
        {series.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} className="si-card reveal-img" style={{ ['--d' as string]: `${i * 70}ms` }}>
            <Photo photo={s.list[0]} sizes="(min-width: 960px) 16vw, 42vw" />
            <span className="si-label glass"><b>{s.title}</b><small>{s.list.length} photos</small></span>
          </a>
        ))}
      </nav>

      <div className="wrap stack">
        {series.map((s, i) => (
          <section key={s.id} id={s.id} className="series" aria-labelledby={`${s.id}-t`}>
            <header className="series-head reveal">
              <span className="series-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 id={`${s.id}-t`} className="h2">{s.title}</h2>
                <p className="lead">{s.intro}</p>
              </div>
            </header>
            <Masonry photos={s.list} label={s.title} />
          </section>
        ))}

        <CtaBand title="Like what you see?" line="These looks, your product. Tell us about the shoot or campaign you have in mind." />
      </div>
    </>
  );
}
