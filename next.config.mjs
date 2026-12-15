/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // plain static files: Netlify serves them from its global network
  trailingSlash: true,
  images: { unoptimized: true }, // photos are pre-sized in public/images
  poweredByHeader: false,
};

export default nextConfig;
