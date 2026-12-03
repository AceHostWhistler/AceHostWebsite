import { Html, Head, Main, NextScript } from "next/document";
import { businessInfo } from "@/data/seo/business";
import { instrumentSans } from "@/lib/fonts";
import { buildLocalBusinessSchema, buildWebsiteSchema } from "@/lib/seo/schema";

export default function Document() {
  const { geo } = businessInfo;
  const geoPosition = `${geo.latitude};${geo.longitude}`;

  return (
    <Html lang="en" className={instrumentSans.variable}>
      <Head>
        {/* Preload critical assets */}
        <link rel="preload" href="/logo.png" as="image" />

        {/* Favicon: 48px PNG first so Google can crop a clean circular icon */}
        <link rel="icon" type="image/png" sizes="48x48" href="/favicons/acehost-48.png?v=4" />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicons/acehost-192.png?v=4" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicons/acehost-96.png?v=4" />
        <link rel="icon" href="/favicons/favicon.ico?v=4" sizes="any" />
        <link rel="shortcut icon" href="/favicons/favicon.ico?v=4" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=4" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=4" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=4" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#ffffff" />
        <meta
          name="google-site-verification"
          content="UmTMmjHtW3Q_-Uzi8WXxrPgE2YBsv0RXCQuB_Y"
        />

        {/* Geo signals for local search */}
        <meta name="geo.region" content="CA-BC" />
        <meta name="geo.placename" content="Whistler" />
        <meta name="geo.position" content={geoPosition} />
        <meta name="ICBM" content={geoPosition} />
        <meta property="og:locale" content="en_CA" />
        
        {/* Additional metadata for search engines */}
        <meta name="application-name" content="AceHost Whistler" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        
        {/* OpenGraph metadata for social sharing and search results */}
        <meta property="og:site_name" content="AceHost Whistler" />
        
        {/* Twitter Card is set per page in _app so logo shares stay a single compact image */}
        <meta name="twitter:site" content="@acehost_whistler" />

        {/* Enable DNS prefetching */}
        <meta httpEquiv="x-dns-prefetch-control" content="on" />
        <link rel="dns-prefetch" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://www.youtube.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.instagram.com" />
        <link rel="preconnect" href="https://www.instagram.com" crossOrigin="anonymous" />
        <link rel="author" href="https://acehost.ca/our-story" />
        
        {/* Google Sitelinks Search Box */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildWebsiteSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildLocalBusinessSchema()),
          }}
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
