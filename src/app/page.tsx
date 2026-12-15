import Photo from '@/components/Photo';
import { CtaBand, Marquee, RiseTitle, SectionHead } from '@/components/Blocks';
import { Doodle, Heart, Polaroid, Sparkle } from '@/components/Decor';
import { Arrow, Camera, Chat, HeartFill, Play } from '@/components/Icons';
import { fanNotes, site } from '@/data/site';
import { byId, byIds, byPick } from '@/lib/images';
import { whatsappLink } from '@/lib/contact';

export default function Home() {
  const hero = byPick('hero-mobile')!;
  const heroAlt = byId('pink-maxi-arch');
  const reelCover = byPick('reel-cover')!;
  const featured = byIds(site.home.featured);
  const wa = whatsappLink();
  const { stats } = site;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    alternateName: site.handle,
    url: site.url,
    image: `${site.url}${hero.files.portrait!.src}`,
    jobTitle: site.roles.join(', '),
    description: site.description,
    sameAs: [site.social.instagram, site.social.youtube],
    ...(site.contact.email ? { email: site.contact.email } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ---------- Hero ---------- */}
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="ey fade-up" style={{ ['--i' as string]: 0 }}>{site.roles.join(' · ')}</p>
          <div id="hero-title" className="title-wrap">
            <RiseTitle text="Nidhi" accent="Dubey" />
            <Sparkle size={26} className="tw" style={{ top: '-6%', right: '8%' }} />
            <Sparkle size={14} className="tw" style={{ top: '38%', right: '-2%', ['--tw' as string]: '1.1s' }} />
          </div>
          <p className="lead fade-up" style={{ ['--i' as string]: 3 }}>{site.tagline}</p>
          <div className="hero-cta fade-up" style={{ ['--i' as string]: 4 }}>
            <a href="/contact/" className="btn btn-primary">Book a collab <Arrow size={18} /></a>
            {wa ? (
              <a href={wa} className="btn btn-glass glass"><Chat size={18} /> WhatsApp</a>
            ) : (
              <a href="/portfolio/" className="btn btn-glass glass">See her work</a>
            )}
          </div>
          <a href="/notes/" className="fan-chip fade-up" style={{ ['--i' as string]: 5 }}>
            <span className="fc-heart"><HeartFill size={16} /></span>
            <span><b>Fan?</b> Send Nidhi an anonymous note, photo or video</span>
            <Arrow size={16} />
          </a>
          <div className="hero-handles fade-up" style={{ ['--i' as string]: 6 }}>
            <a href={site.social.instagram} target="_blank" rel="noopener">
              <small>Instagram</small><b>{stats.instagramFollowers ?? '@nidhulogy'}</b>
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener">
              <small>YouTube</small><b>{stats.youtubeSubscribers ?? '@nidhulogy'}</b>
            </a>
          </div>
        </div>
        <div className="hero-stage">
          <div className="hero-media main">
            <Photo photo={hero} priority sizes="(min-width: 960px) 40vw, 92vw" />
            <div className="badge sticker"><i />{site.openForCollabs}</div>
          </div>
          <div className="hero-float" aria-hidden="true">
            <Polaroid photo={heroAlt} caption={<>pink days <Heart size={14} /></>} tilt={-6} tape="lilac" sizes="220px" className="in" />
          </div>
          <p className="hero-hello hand" aria-hidden="true">hi, it&apos;s me!<Doodle /></p>
          <div className="hero-note glass" aria-hidden="true">
            <span className="ey">Now booking</span>
            <span>Shoots · Reels · YouTube</span>
          </div>
        </div>
      </section>

      <Marquee />

      <div className="wrap stack">
        {/* ---------- Intro ---------- */}
        <section className="intro" aria-labelledby="intro-title">
          <div className="intro-text reveal">
            <p className="ey">{site.home.intro.kicker}</p>
            <h2 id="intro-title" className="h2">{site.home.intro.title}</h2>
            {site.home.intro.body.map((p) => <p key={p.slice(0, 20)} className="body-lg">{p}</p>)}
            <a className="link-arrow" href="/about/">Read her story <Arrow size={16} /></a>
          </div>
          <div className="intro-photos" aria-hidden="true">
            <Polaroid photo={byId('floral-dress-sky-balcony')} caption="chasing clouds" tilt={-4} tape="pink" sizes="(min-width: 960px) 22vw, 45vw" className="ip1" />
            <Polaroid photo={byId('red-anarkali-balcony')} caption={<>festive feels <Heart size={13} /></>} tilt={5} tape="peach" sizes="(min-width: 960px) 22vw, 45vw" className="ip2" delay="140ms" />
          </div>
        </section>

        {/* ---------- Fan notes: highlighted feature ---------- */}
        <section className="notes-teaser glass tint-1 reveal" aria-labelledby="fan-title">
          <Sparkle size={16} className="tw" style={{ top: 22, right: 28 }} />
          <Sparkle size={10} className="tw" style={{ bottom: 30, left: '46%', ['--tw' as string]: '1.4s' }} />
          <div className="nt-copy">
            <span className="badge sticker nt-new"><i />New · for her fans</span>
            <h2 className="h2" id="fan-title">Say hi to Nidhi, <em>anonymously.</em></h2>
            <p className="muted">A compliment, a question, a biology doubt or an idea for her next video. Add a photo or a short video if you like. No sign-up, no email: your note goes straight to her.</p>
            <div className="nt-actions">
              <a className="btn btn-primary" href="/notes/">Write a note <HeartFill size={16} /></a>
              <span className="nt-media"><Camera size={16} /> photos &amp; videos welcome</span>
            </div>
            <a className="nt-treat hand" href="/treat/">…or buy her a chai ☕</a>
          </div>
          <a className="mini-letter" href="/notes/" aria-hidden="true" tabIndex={-1}>
            <span className="tape tape-pink" />
            <span className="ml-dear hand">Dear Nidhi,</span>
            <span className="ml-line hand"><span className="ml-type">your kedarnath vlog was so pretty…</span></span>
            <span className="ml-line" /><span className="ml-line" />
            <span className="ml-from hand">— a secret admirer</span>
            <span className="ml-heart"><HeartFill size={14} /></span>
            <span className="ml-heart h2b"><HeartFill size={10} /></span>
            <span className="ml-heart h3b"><HeartFill size={12} /></span>
          </a>
          <div className="stickies" aria-hidden="true">
            {fanNotes.prompts.map((p, i) => <span key={p.label} className={`sticky s${i % 4}`}>{p.label}</span>)}
          </div>
        </section>

        {/* ---------- Pillars ---------- */}
        <section aria-labelledby="pillars-title">
          <SectionHead kicker="What she creates" title="One creator," accent="four worlds" id="pillars-title" />
          <div className="pillars">
            {site.home.pillars.map((p, i) => (
              <article key={p.title} className={`pillar glass reveal tint-${i + 1}`} style={{ ['--d' as string]: `${i * 80}ms` }}>
                <span className="pillar-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.line}</p>
              </article>
            ))}
            <a className="pillar media reveal" href={site.social.instagram} target="_blank" rel="noopener" style={{ ['--d' as string]: '320ms' }}>
              <Photo photo={reelCover} variant="story" sizes="(min-width: 960px) 22vw, 92vw" />
              <span className="cap glass"><Play size={14} /> Watch her latest on Instagram</span>
            </a>
          </div>
        </section>

        {/* ---------- Featured work ---------- */}
        <section aria-labelledby="featured-title">
          <SectionHead kicker="Portfolio" title="Selected" accent="work" id="featured-title" note="a few of my favourites"
            intro="Beauty close-ups, festive looks, street style and the mountains: a few favourites from her portfolio." />
          <div className="featured">
            {featured.map((p, i) => (
              <a key={p.id} href="/portfolio/" className={`f-item f${i + 1} reveal-img`} style={{ ['--d' as string]: `${(i % 4) * 90}ms` }}>
                <Photo photo={p} sizes="(min-width: 960px) 30vw, 46vw" />
                <span className="f-cap">{p.alt.split(',')[0]}</span>
              </a>
            ))}
          </div>
          <div className="center-row reveal">
            <a className="btn btn-glass glass" href="/portfolio/">View the full portfolio <Arrow size={18} /></a>
          </div>
        </section>

        {/* ---------- Brands ---------- */}
        <section aria-labelledby="brands-title">
          <SectionHead kicker="Trusted by" title="Brands she has" accent="worked with" id="brands-title" />
          <ul className="brand-grid">
            {site.brands.map((b, i) => (
              <li key={b.name} className="brand-card glass reveal" style={{ ['--d' as string]: `${i * 60}ms` }}>
                <b>{b.name}</b>
                {b.line && <span>{b.line}</span>}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Services preview ---------- */}
        <section aria-labelledby="svc-title">
          <SectionHead kicker="Services" title="How we can" accent="work together" id="svc-title" />
          <div className="svc-list">
            {site.services.map((s, i) => (
              <a key={s.id} href={`/collaborate/#${s.id}`} className="svc-row reveal" style={{ ['--d' as string]: `${i * 50}ms` }}>
                <span className="svc-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="svc-t">{s.title}</span>
                <span className="svc-l">{s.line}</span>
                <Arrow size={20} />
              </a>
            ))}
          </div>
        </section>

        <CtaBand />
      </div>
    </>
  );
}
