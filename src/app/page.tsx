import Header from '@/components/Header';
import Photo from '@/components/Photo';
import Gallery from '@/components/Gallery';
import Services from '@/components/Services';
import EnquiryForm from '@/components/EnquiryForm';
import YouTube from '@/components/YouTube';
import Reveal from '@/components/Reveal';
import { Chat, Download, Grid, Home as HomeIcon, Mail, Play, Spark } from '@/components/Icons';
import { site } from '@/data/site';
import { byId, byPick } from '@/lib/images';
import { mailLink, whatsappLink } from '@/lib/contact';

export default function Page() {
  const hero = byPick('hero-mobile')!;
  const aboutFace = byPick('about-avatar')!;
  const aboutPhoto = byPick('hero-desktop')!;
  const reelCover = byPick('reel-cover')!;
  const wa = whatsappLink();
  const mail = mailLink();
  const { stats } = site;
  const measurements = Object.entries(site.measurements).filter(([, v]) => v);
  const about = site.about.paragraphs.length ? site.about.paragraphs : site.about.fallback;

  const reelCards = site.reels.length
    ? site.reels.map((r) => ({ href: r.url, title: r.title, photo: byId(r.cover) }))
    : [
        { href: site.social.instagram, title: 'Kedarnath, in a beanie', photo: byId('kedarnath-beanie-smile') },
        { href: site.social.instagram, title: 'Ghats and blue prints', photo: byId('ghat-boat-ethnic-portrait') },
        { href: site.social.instagram, title: 'Lantern-lit evenings', photo: byId('orange-fringe-dress-night') },
        { href: site.social.instagram, title: 'Red anarkali days', photo: byId('red-anarkali-car-sunglasses') },
      ];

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
      <a className="skip" href="#main">Skip to content</a>
      <div className="orbs" aria-hidden="true"><span /><span /><span /></div>
      <Header />
      <Reveal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main id="main" className="wrap">
        {/* ---------- Hero ---------- */}
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="hero-media">
            <Photo photo={hero} priority sizes="(min-width: 960px) 45vw, 100vw" />
            <div className="badge glass"><i />{site.openForCollabs}</div>
            <div className="hero-panel glass">
              <p className="ey">{site.roles.join(' · ')}</p>
              <p className="h1" aria-hidden="true">Nidhi <em>Dubey</em></p>
              <div className="stat-row">
                <a className="stat soft" href={site.social.instagram} target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>
                  <small>Instagram</small>
                  <b>{stats.instagramFollowers ?? '@nidhulogy'}</b>
                </a>
                <a className="stat soft" href={site.social.youtube} target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>
                  <small>YouTube</small>
                  <b>{stats.youtubeSubscribers ?? '@nidhulogy'}</b>
                </a>
              </div>
            </div>
          </div>
          <div className="hero-copy">
            <p className="ey hero-desk-title">{site.roles.join(' · ')}</p>
            <h1 id="hero-title" className="h1 hero-title">Nidhi <em>Dubey</em><span className="sr-only">, model, creator and biology teacher</span></h1>
            <p className="lead">{site.tagline}</p>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">Book a collab</a>
              {wa ? (
                <a href={wa} className="icon-btn glass" aria-label="Chat on WhatsApp"><Chat size={22} /></a>
              ) : (
                <a href="#work" className="btn btn-glass glass">View portfolio</a>
              )}
            </div>
          </div>
        </section>

        {/* ---------- Brands ---------- */}
        <section id="brands" className="reveal" aria-labelledby="brands-title">
          <div className="sec-head">
            <h2 id="brands-title" className="ey">Trusted by</h2>
          </div>
          <ul className="hscroll brand-list" style={{ listStyle: 'none' }}>
            {site.brands.map((b) => (
              <li key={b.name} className="brand-pill glass">{b.short}</li>
            ))}
          </ul>
        </section>

        {/* ---------- At a glance ---------- */}
        <section className="reveal" aria-labelledby="glance-title">
          <div className="sec-head">
            <p className="ey">At a glance</p>
            <h2 id="glance-title" className="h2">One creator, <em>four worlds</em></h2>
          </div>
          <div className="bento">
            <a className="tile tall media" href={site.social.instagram} target="_blank" rel="noopener">
              <Photo photo={reelCover} variant="story" sizes="(min-width: 960px) 25vw, 50vw" />
              <span className="cap glass"><Play size={14} />Latest on Instagram</span>
            </a>
            {stats.engagementRate ? (
              <div className="tile glass"><span className="k">Engagement</span><span className="v">{stats.engagementRate}</span></div>
            ) : (
              <div className="tile glass"><span className="k">Pillars</span><span className="v" style={{ fontSize: 22 }}>Beauty · Travel · Teaching · Food</span></div>
            )}
            {stats.topCities.length ? (
              <div className="tile glass"><span className="k">Top cities</span><span style={{ fontSize: 15, lineHeight: 1.4 }}>{stats.topCities.join(' · ')}</span></div>
            ) : (
              <a className="tile glass" href={site.social.youtube} target="_blank" rel="noopener" style={{ textDecoration: 'none' }}><span className="k">YouTube</span><span className="v" style={{ fontSize: 22 }}>Vlogs, Shorts and live sessions</span></a>
            )}
            <div className="tile wide span3 glass"><span className="k">Teacher by day</span><span className="quote">Explains the science behind a product, so your audience trusts it.</span></div>
            <div className="tile wide span1 glass"><span className="k">Recent treks</span><span style={{ fontSize: 17, fontWeight: 600 }}>{site.treks.join(' · ')}</span></div>
          </div>
        </section>

        {/* ---------- Portfolio ---------- */}
        <section id="work" className="reveal" aria-labelledby="work-title">
          <div className="sec-head">
            <p className="ey">Portfolio</p>
            <h2 id="work-title" className="h2">Selected <em>work</em></h2>
          </div>
          <Gallery />
        </section>

        {/* ---------- Reels and videos ---------- */}
        <section className="reveal" aria-labelledby="reels-title">
          <div className="sec-head">
            <p className="ey">Reels and videos</p>
            <h2 id="reels-title" className="h2">Stories in <em>motion</em></h2>
          </div>
          <div className="hscroll reels">
            {reelCards.map((r) => (
              <a key={r.title} className="reel" href={r.href} target="_blank" rel="noopener">
                <span className="frame">
                  <Photo photo={r.photo} variant="story" sizes="240px" />
                  <span className="play glass"><Play /></span>
                </span>
                <span>{r.title}</span>
              </a>
            ))}
          </div>
          {site.youtube.length > 0 ? (
            <div className="yt-list">
              {site.youtube.map((v) => <YouTube key={v.id} id={v.id} title={v.title} />)}
            </div>
          ) : (
            <a className="btn btn-glass glass more" href={site.social.youtube} target="_blank" rel="noopener">Watch on YouTube</a>
          )}
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="about glass reveal" aria-labelledby="about-title">
          <div className="about-photo"><Photo photo={aboutPhoto} sizes="40vw" /></div>
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="about-head">
              <Photo photo={aboutFace} variant="square" sizes="76px" />
              <div>
                <p className="ey">About</p>
                <h2 id="about-title" className="h2" style={{ fontSize: 30 }}>{site.about.greeting}</h2>
              </div>
            </div>
            {about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {site.about.chips.map((c) => <span key={c} className="tag soft">{c}</span>)}
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="reveal" aria-labelledby="services-title">
          <div className="sec-head">
            <p className="ey">Services</p>
            <h2 id="services-title" className="h2">How we can <em>work together</em></h2>
          </div>
          <Services />
        </section>

        {/* ---------- Comp card (shows once measurements are filled in) ---------- */}
        {measurements.length > 0 && (
          <section className="comp glass reveal" aria-labelledby="comp-title">
            <h2 id="comp-title" className="ey">Comp card</h2>
            <dl>
              {measurements.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            {(site.compCardPdf || site.mediaKitPdf) && (
              <div className="actions">
                {site.compCardPdf && <a className="btn soft" href={site.compCardPdf} download><Download size={18} />Comp card PDF</a>}
                {site.mediaKitPdf && <a className="btn soft" href={site.mediaKitPdf} download><Download size={18} />Media kit PDF</a>}
              </div>
            )}
          </section>
        )}

        {/* ---------- Enquiry ---------- */}
        <section id="contact" className="enquiry glass reveal" aria-labelledby="contact-title">
          <div style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
            <p className="ey">Let&apos;s create</p>
            <h2 id="contact-title" className="h2">Tell me about <em>your brand</em></h2>
            <p className="muted" style={{ margin: 0 }}>Modeling, ad shoots, Instagram and YouTube collabs, and paid ads. {site.replyPromise}</p>
            {(wa || mail) && (
              <div className="contact-alt">
                {wa && <a className="btn soft" href={wa}><Chat size={18} />WhatsApp</a>}
                {mail && <a className="btn soft" href={mail}><Mail size={18} />Email</a>}
              </div>
            )}
          </div>
          <EnquiryForm />
        </section>
      </main>

      <footer className="site">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="for-dark" src="/brand/logo-horizontal-white.svg" alt="nidhulogy" width={190} height={40} loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="for-light" src="/brand/logo-horizontal-plum.svg" alt="nidhulogy" width={190} height={40} loading="lazy" />
        <nav aria-label="Social">
          <a href={site.social.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={site.social.youtube} target="_blank" rel="noopener">YouTube</a>
          {mail && <a href={mail}>Email</a>}
          <a href="/privacy/">Privacy</a>
        </nav>
        <p style={{ margin: 0 }}>© {new Date().getFullYear()} Nidhi Dubey · nidhulogy</p>
      </footer>

      <nav className="bottombar glass" aria-label="Quick links">
        <a href="#top"><HomeIcon size={18} />Home</a>
        <a href="#work"><Grid size={18} />Work</a>
        <a href="#services"><Spark size={18} />Services</a>
        <a href="#contact" className="book"><Mail size={18} />Book</a>
      </nav>
    </>
  );
}
