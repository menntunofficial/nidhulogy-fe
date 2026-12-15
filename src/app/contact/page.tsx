import type { Metadata } from 'next';
import { ld, pageGraph, pageMeta } from '@/lib/seo';
import EnquiryForm from '@/components/EnquiryForm';
import Photo from '@/components/Photo';
import { RiseTitle } from '@/components/Blocks';
import { Heart, Polaroid } from '@/components/Decor';
import { Chat, Mail } from '@/components/Icons';
import { site } from '@/data/site';
import { byId } from '@/lib/images';
import { mailLink, whatsappLink } from '@/lib/contact';

const seo = {
  title: 'Book a Brand Collab',
  description: 'Send a collaboration enquiry to Nidhi Dubey (@nidhulogy) for modeling, ad shoots, Instagram and YouTube campaigns. Replies within 48 hours.',
  path: '/contact/',
  shareTitle: 'Book a collab with Nidhi Dubey',
  shareDescription: 'Tell us about your brand and your idea. Replies within 48 hours.',
  image: 'contact',
  imageAlt: 'Nidhi Dubey with chai at a café',
};

export const metadata: Metadata = pageMeta(seo);

const after = [
  'Your enquiry reaches Nidhi’s team straight away.',
  'We read your brief and come back with questions or ideas.',
  'You get a clear plan and quote, usually within 48 hours.',
];

export default function Contact() {
  const wa = whatsappLink();
  const mail = mailLink();
  return (
    <div className="wrap contact-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageGraph({ path: seo.path, name: 'Contact and booking', type: 'ContactPage', description: seo.description }))} />
      <section className="contact-side" aria-labelledby="ct-title">
        <p className="ey fade-up" style={{ ['--i' as string]: 0 }}>Contact</p>
        <div id="ct-title"><RiseTitle text="Tell me about" accent="your brand." /></div>
        <p className="lead fade-up" style={{ ['--i' as string]: 3 }}>
          Modeling, ad shoots, Instagram and YouTube collaborations or paid ads. Share as much or as little as you have; a rough idea is a fine place to start.
        </p>

        <div className="ct-photo">
          <Polaroid photo={byId('chai-cafe-pink')} caption={<>let&apos;s talk over chai <Heart size={14} /></>} tilt={-3} tape="peach" sizes="(min-width: 960px) 30vw, 80vw" />
        </div>

        <div className="after glass reveal">
          <p className="ey">What happens next</p>
          <ol>
            {after.map((a, i) => <li key={a}><span className="step-n">{i + 1}</span>{a}</li>)}
          </ol>
        </div>

        {(wa || mail) && (
          <div className="contact-alt reveal">
            {wa && <a className="btn soft" href={wa}><Chat size={18} />WhatsApp</a>}
            {mail && <a className="btn soft" href={mail}><Mail size={18} />Email</a>}
          </div>
        )}
        <p className="muted small reveal">
          Prefer DMs? Find her on <a href={site.social.instagram} target="_blank" rel="noopener">Instagram</a> and{' '}
          <a href={site.social.youtube} target="_blank" rel="noopener">YouTube</a> as @nidhulogy.
        </p>
      </section>

      <section id="form" className="enquiry glass fade-up" style={{ ['--i' as string]: 4 }} aria-label="Enquiry form">
        <EnquiryForm />
      </section>
    </div>
  );
}
