import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});


const nextConfig: NextConfig = {
  /* Performance Optimizations */
  output: 'standalone',
  reactCompiler: true,

  // Compression
  compress: true,

  // Production optimizations
  productionBrowserSourceMaps: false,

  // Scroll restoration for smooth back/forward navigation
  experimental: {
    scrollRestoration: true,
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      '@sanity/image-url',
      'date-fns',
      'clsx',
      'tailwind-merge',
      'sonner',
      'zod',
    ],
    // CSS optimizations
    optimizeCss: true,
    serverActions: {
      bodySizeLimit: '4mb',
    },
  },

  // Image optimization
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn-icons-png.flaticon.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 80, 85, 90, 95],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    dangerouslyAllowSVG: false,
    dangerouslyAllowLocalIP: true, // Required: Sanity CDN resolves to NAT64 private IPs on some networks
  },

  // Headers for caching and security
  headers: async () => {
    const securityHeaders = [
      { key: 'X-DNS-Prefetch-Control', value: 'on' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      { key: 'X-XSS-Protection', value: '1; mode=block' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
    ];

    const baseHeaders = [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];

    if (process.env.NODE_ENV !== 'production') {
      return baseHeaders;
    }

    return [
      ...baseHeaders,
      {
        // Static assets — immutable 1 year cache (production only; dev chunks are unhashed)
        source: '/:all*(svg|jpg|png|webp|avif|gif|ico|woff2|woff)',
        locale: false as const,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/_next/image(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },

  // Redirects
  redirects: async () => {
    return [
      // Glossary terms that never had an article page (they showed 'Article Not Found')
      { source: '/wiki/efflorescence', destination: '/wiki/efflorescence-guide', permanent: true },
      { source: '/wiki/thermal-mass', destination: '/wiki/thermal-conductivity-clay-vs-concrete', permanent: true },
      { source: '/wiki/passive-cooling', destination: '/wiki/thermal-conductivity-clay-vs-concrete', permanent: true },
      { source: '/wiki/wirecut-process', destination: '/wiki/wirecut-vs-handmade', permanent: true },
      { source: '/wiki/extrusion', destination: '/wiki/wirecut-vs-handmade', permanent: true },
      { source: '/wiki/vitrification', destination: '/wiki/wirecut-vs-handmade', permanent: true },
      { source: '/wiki/rainscreen-cladding', destination: '/terracotta-panels', permanent: true },
      { source: '/wiki/v-cladding', destination: '/terracotta-panels', permanent: true },
      { source: '/wiki/perforated-bricks', destination: '/products/wirecut-bricks', permanent: true },
      { source: '/wiki/flexible-brick', destination: '/flexible-brick-tiles', permanent: true },
      { source: '/wiki/leed-certification', destination: '/wiki', permanent: true },
      { source: '/wiki/category/:cat', destination: '/wiki?category=:cat', permanent: true },
      { source: '/products/clay-facade-panels', destination: '/terracotta-panels', permanent: true },
      // Same city twice (Sanity /bangalore + coded /bengaluru): keep one page so they don't compete
      { source: '/bangalore', destination: '/bengaluru', permanent: true },
      // Empty category pages ("No products listed") -> the real collection or pillar page
      { source: '/products/facades', destination: '/terracotta-panels', permanent: true },
      { source: '/products/terracotta-louvers', destination: '/terracotta-panels', permanent: true },
      { source: '/products/wirecut-bricks', destination: '/products/exposed-bricks', permanent: true },
      { source: '/products/roof-tiles', destination: '/products/mangalore-roof-tiles', permanent: true },
      { source: '/products/floor-tiles', destination: '/products/premium-floor-tiles', permanent: true },
      { source: '/products/handmade-bricks', destination: '/handmade-brick-tiles', permanent: true },
      { source: '/products/breeze-blocks', destination: '/products/terracotta-jaalis', permanent: true },
      {
        source: '/flexible-brick-tile',
        destination: '/flexible-brick-tiles',
        permanent: true,
      },
      {
        source: '/systems',
        destination: '/architects',
        permanent: true,
      },
      {
        source: '/sustainability',
        destination: '/our-story',
        permanent: true,
      },
      {
        source: '/knowledge/:slug',
        destination: '/wiki/:slug',
        permanent: true,
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
