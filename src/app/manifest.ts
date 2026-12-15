import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nidhi Dubey · nidhulogy',
    short_name: 'nidhulogy',
    description: 'Model, creator and biology teacher. Book a collaboration.',
    start_url: '/',
    display: 'standalone',
    background_color: '#130A17',
    theme_color: '#3B1838',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
