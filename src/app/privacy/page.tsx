import type { Metadata } from 'next';
import { ld, pageGraph, pageMeta } from '@/lib/seo';
import { site } from '@/data/site';

const seo = {
  title: 'Privacy Policy',
  description: 'How nidhulogy.in handles brand enquiries, anonymous fan notes, photos and UPI treats: what is collected, where it goes and how to have it deleted.',
  path: '/privacy/',
  shareTitle: 'Privacy · nidhulogy',
  image: 'home',
  imageAlt: 'nidhulogy',
};

export const metadata: Metadata = pageMeta(seo);

export default function Privacy() {
  return (
    <div className="prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(pageGraph({ path: seo.path, name: 'Privacy policy', type: 'WebPage', description: seo.description, image: 'home' }))} />
      <a href="/" className="ey" style={{ textDecoration: 'none' }}>← Back to nidhulogy.in</a>
      <h1>Privacy note</h1>
      <p>This site has two forms: the brand enquiry form and the anonymous fan-notes form. Here is what happens to what you send.</p>
      <h2>What we collect</h2>
      <p>Only what you type into the form: your name, brand, email or WhatsApp number, the services you are interested in, your budget, dates and message. The site does not use advertising cookies or trackers.</p>
      <h2>Fan notes</h2>
      <p>The fan-notes form asks only for your note, the kind of note, an optional photo or short video, and a name if you choose to add one. Photos are resized on your phone before sending, which also removes their location data. It does not ask for an email or phone number, and Nidhi sees only what you typed. Like any website, our host keeps standard technical logs for security and spam filtering. Please don&apos;t put private details in a note you want to keep anonymous.</p>
      <h2>Treats</h2>
      <p>The treat page shows Nidhi&apos;s UPI code. Payments happen entirely inside your own UPI app; this site never sees your bank or card details. Your UPI app may show her your name, as it does for any UPI payment.</p>
      <h2>Why</h2>
      <p>To reply to your enquiry and, if we work together, to plan the collaboration. We never sell your details or add you to a mailing list.</p>
      <h2>Where it goes</h2>
      <p>The form is processed by Netlify, which hosts this site, and a copy is sent as a private message to Nidhi&apos;s team on Telegram. Enquiries are deleted when they are no longer needed.</p>
      <h2>Who runs this site</h2>
      <p>nidhulogy.in is designed, developed and maintained by Menntun Technologies Private Limited for Nidhi Dubey.</p>
      <h2>Your choices</h2>
      <p>
        You can ask us to show, correct or delete what you sent at any time
        {site.contact.email ? <> by writing to <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></> : ' by replying to our message'}.
      </p>
    </div>
  );
}
