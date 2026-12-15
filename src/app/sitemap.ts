import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { byIds } from '@/lib/images';

export const dynamic = 'force-static';

const abs = (p: string) => `${site.url}${p}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const portfolio = byIds(site.series.flatMap((s) => s.photos)).map((p) => abs((p.files.full ?? p.files.md)!.src));
  const pages: [string, number, 'weekly' | 'monthly' | 'yearly', string[]][] = [
    ['/', 1, 'weekly', [abs('/og/home.jpg')]],
    ['/portfolio/', 0.9, 'monthly', portfolio],
    ['/collaborate/', 0.9, 'monthly', [abs('/og/collaborate.jpg')]],
    ['/about/', 0.8, 'monthly', [abs('/og/about.jpg')]],
    ['/contact/', 0.8, 'yearly', [abs('/og/contact.jpg')]],
    ['/notes/', 0.7, 'yearly', [abs('/og/notes.jpg')]],
    ['/treat/', 0.6, 'yearly', [abs('/og/treat.jpg')]],
    ['/privacy/', 0.2, 'yearly', []],
  ];
  return pages.map(([p, priority, changeFrequency, images]) => ({ url: abs(p), lastModified, changeFrequency, priority, images }));
}
