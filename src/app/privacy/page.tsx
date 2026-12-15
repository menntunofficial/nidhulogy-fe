import type { Metadata } from 'next';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How enquiries sent through nidhulogy.in are handled.',
  alternates: { canonical: '/privacy/' },
};

export default function Privacy() {
  return (
    <div className="prose">
      <a href="/" className="ey" style={{ textDecoration: 'none' }}>← Back to nidhulogy.in</a>
      <h1>Privacy note</h1>
      <p>This site has one form: the enquiry form. Here is what happens to what you send.</p>
      <h2>What we collect</h2>
      <p>Only what you type into the form: your name, brand, email or WhatsApp number, the services you are interested in, your budget, dates and message. The site does not use advertising cookies or trackers.</p>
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
