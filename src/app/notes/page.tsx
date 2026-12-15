import type { Metadata } from 'next';
import { ld, pageGraph, pageMeta } from '@/lib/seo';
import FanNoteForm from '@/components/FanNoteForm';
import { RiseTitle } from '@/components/Blocks';
import { Doodle, Heart, Polaroid, Sparkle } from '@/components/Decor';
import { byId } from '@/lib/images';

const seo = {
  title: 'Anonymous Fan Notes',
  description: 'Send Nidhi Dubey (@nidhulogy) an anonymous note, photo or short video: a compliment, a question, a video idea or a biology doubt. No sign-up, no email.',
  path: '/notes/',
  shareTitle: 'Leave Nidhi a little note 💌',
  shareDescription: 'Send Nidhi an anonymous note, photo or short video. No sign-up, no email: it goes straight to her.',
  image: 'notes',
  imageAlt: 'Nidhi Dubey in a pink dress under an arch',
};

export const metadata: Metadata = pageMeta(seo);

const promises = [
  { t: 'Really anonymous', d: 'No sign-up, no email, no phone number. Add a name only if you want to.' },
  { t: 'She reads them herself', d: 'Notes go straight to Nidhi, not to a brand inbox.' },
  { t: 'Kind notes only', d: 'Hurtful or spammy notes are simply deleted.' },
];

export default function Notes() {
  return (
    <div className="wrap notes-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageGraph({ path: seo.path, name: 'Fan notes', type: 'WebPage', description: seo.description }))} />
      <section className="notes-side" aria-labelledby="nt-title">
        <p className="ey fade-up" style={{ ['--i' as string]: 0 }}>Fan mail · photos &amp; videos too</p>
        <div id="nt-title"><RiseTitle text="Leave Nidhi a" accent="little note." /></div>
        <p className="lead fade-up" style={{ ['--i' as string]: 3 }}>
          Loved a video? Have a doubt from biology class, an idea for a reel, or just want to say hi? Write it here, and add a photo or a short video if you like. You don&apos;t have to say who you are.
        </p>

        <div className="nt-photo">
          <Polaroid photo={byId('kedarnath-beanie-smile')} caption={<>i read every one <Heart size={14} /></>} tilt={4} tape="lilac" sizes="(min-width: 960px) 26vw, 60vw" />
          <p className="hand nt-hello">psst… it&apos;s safe here <Doodle className="nt-doodle" /></p>
        </div>

        <ul className="promise-list">
          {promises.map((p, i) => (
            <li key={p.t} className={`glass tint-${i + 1} reveal`} style={{ ['--d' as string]: `${i * 80}ms` }}>
              <Sparkle size={14} />
              <div><b>{p.t}</b><span>{p.d}</span></div>
            </li>
          ))}
        </ul>

        <a className="treat-sticky reveal" href="/treat/">
          <span className="ts-emoji" aria-hidden="true">☕</span>
          <span><b>Want to say thanks with a treat?</b><small>A chai, a book for her class, or the next trip. Over UPI, in a tap.</small></span>
        </a>
      </section>

      <section className="notes-form fade-up" style={{ ['--i' as string]: 4 }} aria-label="Write a note">
        <FanNoteForm />
        <p className="muted small notes-fine">
          Brands and agencies: please use the <a href="/contact/">collaboration form</a> so your enquiry reaches the right team.
        </p>
      </section>
    </div>
  );
}
