import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [['/', 1], ['/portfolio/', 0.9], ['/about/', 0.8], ['/collaborate/', 0.9], ['/contact/', 0.8], ['/notes/', 0.6], ['/treat/', 0.5], ['/privacy/', 0.2]];
  return pages.map(([p, priority]) => ({ url: `${site.url}${p}`, changeFrequency: 'monthly', priority }));
}
