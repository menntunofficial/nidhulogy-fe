import type { Metadata } from 'next';
import { site } from '@/data/site';

export const COMPANY = 'Menntun Technologies Private Limited';
const abs = (path: string) => `${site.url}${path}`;

type PageSeo = {
  /** Browser tab and Google title (the site template adds " · Nidhi Dubey | nidhulogy"). */
  title: string;
  /** Google snippet: aim for 140–160 characters. */
  description: string;
  path: string;
  /** Title shown when the link is shared on WhatsApp, Instagram, LinkedIn, X. */
  shareTitle: string;
  /** Shorter line for share previews. Defaults to the description. */
  shareDescription?: string;
  /** Share card in /public/og/<image>.jpg (1200x630). */
  image: string;
  imageAlt: string;
};

/**
 * Full metadata for one page. Next.js replaces (does not merge) openGraph and twitter
 * objects per page, so every page sets all of them here.
 */
export function pageMeta(p: PageSeo): Metadata {
  const img = { url: `/og/${p.image}.jpg`, width: 1200, height: 630, alt: p.imageAlt, type: 'image/jpeg' };
  const shareDescription = p.shareDescription ?? p.description;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: {
      type: 'website',
      url: p.path,
      siteName: 'nidhulogy · Nidhi Dubey',
      locale: 'en_IN',
      title: p.shareTitle,
      description: shareDescription,
      images: [img],
    },
    twitter: { card: 'summary_large_image', title: p.shareTitle, description: shareDescription, images: [img] },
  };
}

/** Who the site is about. Other structured data points at this by @id. */
export const PERSON_ID = `${site.url}/#person`;
export const WEBSITE_ID = `${site.url}/#website`;

export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: site.name,
        alternateName: [site.handle, `@${site.handle}`],
        url: site.url,
        image: abs('/og/home.jpg'),
        jobTitle: site.roles.join(', '),
        description: site.description,
        nationality: { '@type': 'Country', name: 'India' },
        knowsAbout: ['Biology', 'Skincare', 'Beauty', 'Travel', 'Fashion modeling', 'Content creation'],
        sameAs: [site.social.instagram, site.social.youtube],
        ...(site.contact.email ? { email: site.contact.email } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: site.url,
        name: 'nidhulogy',
        alternateName: `${site.name} · nidhulogy`,
        inLanguage: 'en-IN',
        about: { '@id': PERSON_ID },
        publisher: { '@id': PERSON_ID },
        creator: { '@type': 'Organization', name: COMPANY },
        copyrightHolder: { '@type': 'Organization', name: COMPANY },
      },
    ],
  };
}

/** Page-level structured data: the page itself plus its breadcrumb trail. */
export function pageGraph(o: { path: string; name: string; type?: string; description: string; image?: string; extra?: Record<string, unknown>[]; main?: Record<string, unknown> }) {
  const url = abs(o.path);
  const crumbs = [{ name: 'Home', path: '/' }, ...(o.path === '/' ? [] : [{ name: o.name, path: o.path }])];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': o.type ?? 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: o.name,
        description: o.description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs(`/og/${o.image ?? (o.path === '/' ? 'home' : o.path.replace(/\//g, ''))}.jpg`) },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        ...(o.main ?? {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
      },
      ...(o.extra ?? []),
    ],
  };
}

export const ld = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });
