/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // plain static files: Netlify serves them from its global network
  trailingSlash: true,
  images: { unoptimized: true }, // photos are pre-sized in public/images
  poweredByHeader: false,
  env: {
    // Netlify sets URL to the site's primary address: nidhulogy.in once the domain is connected,
    // the netlify.app address before that. Canonical links, share previews and the sitemap follow it.
    SITE_URL: (process.env.URL || 'https://nidhulogy.in').replace(/\/$/, ''),
  },
};

export default nextConfig;
