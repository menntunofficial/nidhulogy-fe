import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/__forms.html', '/404', '/404.html', '/_not-found'] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
