import type { Metadata } from 'next';
import { ld, pageGraph, pageMeta } from '@/lib/seo';
import TreatMenu from '@/components/TreatMenu';
import { RiseTitle } from '@/components/Blocks';
import { Heart, Polaroid } from '@/components/Decor';
import { Gift } from '@/components/Icons';
import { treats } from '@/data/site';
import { byId } from '@/lib/images';

const seo = {
  title: 'Send a Treat',
  description: 'Loved a video by Nidhi Dubey (@nidhulogy)? Send her a little treat, from a cutting chai to the next mountain trip, straight over UPI.',
  path: '/treat/',
  shareTitle: 'Buy Nidhi a chai ☕',
  shareDescription: 'Loved a video? Send her a little treat over UPI, from a ₹51 chai to the next mountain trip.',
  image: 'treat',
  imageAlt: 'Nidhi Dubey with chai on a balcony',
};

export const metadata: Metadata = pageMeta(seo);

const steps = [
  { t: 'Pick a treat', d: 'A chai, a slice of cake, or any amount you like.' },
  { t: 'Scan or tap', d: 'Scan the code with any UPI app, or tap to pay on your phone.' },
  { t: 'Say hi, if you like', d: 'Add a note so she knows who it’s from. Or stay a mystery.' },
];

export default function Treat() {
  return (
    <div className="wrap treat-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageGraph({ path: seo.path, name: 'Send a treat', type: 'WebPage', description: seo.description }))} />
      <header className="treat-head">
        <div className="th-copy">
          <p className="ey fade-up" style={{ ['--i' as string]: 0 }}>Send a treat</p>
          <div><RiseTitle text="Buy Nidhi" accent="a chai." /></div>
          <p className="lead fade-up" style={{ ['--i' as string]: 3 }}>
            If a video made you smile, helped you crack a biology chapter or planned your next trip, you can send her a little treat. It goes straight to her over UPI.
          </p>
          <p className="hand th-aside fade-up" style={{ ['--i' as string]: 4 }}>totally optional · a kind note means just as much <Heart size={14} /></p>
        </div>
        <div className="th-photo" aria-hidden="true">
          <Polaroid photo={byId('pink-coord-chai-balcony')} caption={<>chai break? <Heart size={14} /></>} tilt={5} tape="peach" sizes="(min-width: 960px) 22vw, 50vw" />
        </div>
      </header>

      <TreatMenu />

      <section className="treat-steps" aria-label="How it works">
        {steps.map((s, i) => (
          <div key={s.t} className={`step glass tint-${i + 1} reveal`} style={{ ['--d' as string]: `${i * 80}ms` }}>
            <span className="step-n">{i + 1}</span>
            <div><b>{s.t}</b><p>{s.d}</p></div>
          </div>
        ))}
      </section>

      {treats.wishlistUrl && (
        <a className="wishlist glass reveal" href={treats.wishlistUrl} target="_blank" rel="noopener">
          <Gift size={22} />
          <span><b>Rather send a real gift?</b> Pick something from her wishlist. Her address stays private.</span>
        </a>
      )}

      <p className="muted small treat-fine">
        Treats are personal gifts to Nidhi, not payment for any service, and can&apos;t be refunded. Brands and agencies: for paid work, please use the <a href="/contact/">collaboration form</a>.
      </p>
    </div>
  );
}
