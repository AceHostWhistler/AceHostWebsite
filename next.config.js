/** @type {import('next').NextConfig} */
const { i18n } = require('./next-i18next.config');
const { buildContentSecurityPolicy } = require('./scripts/csp');

const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons'],
  },
  // serverSideTranslations reads next-i18next.config.js and the locale files
  // from disk at request time. File tracing can't see those reads, so without
  // this, on-demand renders and ISR revalidations on Vercel fail with
  // "next-i18next was unable to find a user config" and pages never refresh.
  outputFileTracingIncludes: {
    '/**': ['./next-i18next.config.js', './public/locales/**/*'],
  },
  // swcMinify is no longer needed in Next.js 15
  i18n: {
    ...i18n,
    localeDetection: false
  },
  // Add redirects for broken links or SEO improvements
  async redirects() {
    return [
      {
        source: '/post/new-acehost-luxury-airbnb-highlight-best-4-bedroom-whistler-golf-course-views',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/listings/bear-creek-5-bed',
        destination: '/properties',
        permanent: true,
      },
      {
        source: '/listings/blackcomb-greens',
        destination: '/properties',
        permanent: true,
      },
      {
        source: '/listings/the-raven-nest',
        destination: '/listings/ravens-nest-ski-in-ski-out-views',
        permanent: true,
      },
      {
        source: '/luxury-rentals',
        destination: '/properties',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blog/:slug',
        destination: '/post/:slug',
        permanent: true,
      },
      {
        source: '/blog/where-to-stay-in-whistler-winter',
        destination: '/post/where-to-stay-in-whistler-winter',
        permanent: true,
      },
      {
        source: '/blog/whistler-weather-forecast-2026-2027-winter',
        destination: '/post/whistler-weather-forecast-2026-2027-winter',
        permanent: true,
      },
      {
        source: '/post/whistlers-winter-outlook-2024-from-el-nino-challenges-to-la-nina-promises',
        destination: '/post/whistler-weather-forecast-2026-2027-winter',
        permanent: true,
      },
      {
        source: '/post/whistler-winter-outlook-2027',
        destination: '/post/whistler-weather-forecast-2026-2027-winter',
        permanent: true,
      },
      {
        source: '/post/whistler-snow-report-2027',
        destination: '/post/whistler-weather-forecast-2026-2027-winter',
        permanent: true,
      },
      {
        source: '/about',
        destination: '/our-story',
        permanent: true,
      },
      {
        source: '/listings/altitude-retreat-kadenwood',
        destination: '/listings/timbervue-luxury-ski-in-ski-out-kadenwood',
        permanent: true,
      },
      {
        source: '/listings/timber-haven-luxury-ski-in-ski-out-kadenwood',
        destination: '/listings/timbervue-luxury-ski-in-ski-out-kadenwood',
        permanent: true,
      },
      {
        source: '/listings/luxury-6-bedroom-blueberry',
        destination: '/listings/luxury-6-bedroom-whistler-village-blueberry',
        permanent: true,
      },
      {
        source: '/worldwide-listings/luxe-5-bed-scandinave-retreat',
        destination: '/listings/luxe-5-bed-scandinave-retreat',
        permanent: true,
      },
      {
        source: '/listings/punta-mita',
        destination: '/worldwide-listings/punta-mita---casa-juntos',
        permanent: true,
      },
      {
        source: '/listings/punta-mita---casa-juntos',
        destination: '/worldwide-listings/punta-mita---casa-juntos',
        permanent: true,
      },
      {
        source: '/listings/villa-aegean-greece',
        destination: '/worldwide-listings/mykonos-crystal-villa',
        permanent: true,
      },
      {
        source: '/listings/villa-oineas-greece-mykonos',
        destination: '/worldwide-listings/villa-oineas-greece-mykonos',
        permanent: true,
      },
      {
        source: '/listings/super-yacht-thailand',
        destination: '/worldwide-listings/super-yacht-thailand',
        permanent: true,
      },
      {
        source: '/listings/mykonos-crystal-villa',
        destination: '/worldwide-listings/mykonos-crystal-villa',
        permanent: true,
      },
      {
        source: '/listings/cotswolds-uk-soho-farm-house',
        destination: '/worldwide-listings/cotswolds-uk-soho-farm-house',
        permanent: true,
      },
      {
        source: '/listings/bedora-place',
        destination: '/worldwide-listings/bedora-place',
        permanent: true,
      },
      {
        source: '/listings/hood-river-luxury-home',
        destination: '/worldwide-listings/hood-river-luxury-home',
        permanent: true,
      },
      {
        source: '/listings/santorini-greece-villa-eclipse',
        destination: '/worldwide-listings/santorini-greece-villa-eclipse',
        permanent: true,
      },
    ];
  },
  // Add security headers for forms and content
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: buildContentSecurityPolicy(),
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
      {
        source: '/api/vimeo/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
      {
        source: '/api/dev/vimeo/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
      {
        source: '/upload',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/services/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
  images: {
    // Allow local images with optional cache-busting query strings (Next.js 16+)
    localPatterns: [
      {
        pathname: '/**',
      },
    ],
    // Enable image optimization for better performance
    unoptimized: false,
    // Remove deprecated domains config
    // domains: ['acehost.ca', 'acehost.vercel.app', 'img.youtube.com'],
    // Set reasonable device sizes for responsive images
    deviceSizes: [320, 480, 640, 750, 828, 1080, 1200, 1920, 2048],
    // Set image sizes for the Image component
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 80, 85, 90],
    // Configure image formats
    formats: ['image/webp', 'image/avif'],
    // Enable content-aware image resizing
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Configure remote patterns
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'acehost.ca',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'acehost.vercel.app',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'vumbnail.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.vimeocdn.com',
        pathname: '/**',
      },
      {
        // Property photos managed in Guesty
        protocol: 'https',
        hostname: 'assets.guesty.com',
        pathname: '/**',
      }
    ],
  },
}

module.exports = nextConfig
