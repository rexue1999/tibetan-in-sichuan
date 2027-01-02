import withNextIntl from 'next-intl/plugin';

const withIntl = withNextIntl('./src/i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Native module used by the internal ops desk database client; keep it external to the bundle.
    serverComponentsExternalPackages: ['@libsql/client', 'libsql'],
  },
  images: {
    // AVIF disabled on Next.js 14.2.35 to reduce exposure to GHSA-2xp9-vwfh-vxw4
    // (Image Optimizer AVIF RCE) until the Next.js 15.5.x upgrade is completed.
    formats: ['image/webp'],
    deviceSizes: [640, 768, 1024, 1280, 1536],
    // SVG optimization disabled to mitigate GHSA-2464-fhr4-w9xw (Image Optimizer SVG RCE).
    // Local brand SVG (/icon.svg) renders with `unoptimized`.
    dangerouslyAllowSVG: false,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  /*
    `/` is a permanent redirect to the English homepage, not a temporary one.

    The page component at src/app/page.tsx also calls permanentRedirect(), but
    next-intl's middleware answers `/` with its own 307 before the page is ever
    rendered. next.config redirects run ahead of middleware, so this is the
    rule that actually decides the status code; the page keeps its 308 as a
    fallback if the config entry is ever removed.
  */
  async redirects() {
    return [
      {
        source: '/',
        destination: '/en',
        permanent: true,
      },
    ];
  },
  /*
    Locale-aware 404s. Next 14 prerenders a single root `_not-found.html` for
    unmatched paths, so Vercel would serve the same English document for
    `/zh/nope`, `/es/nope`, `/th/nope`, etc. Fallback rewrites run only after
    every real route (static, SSG and dynamic) has been tried, so valid pages
    are untouched. Unmatched `/<locale>/...` URLs are sent to the server route
    handler, which returns a real 404 with the right `<html lang>` and copy.
  */
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [
        {
          source: '/:locale(en|es|th|zh)/:path*',
          destination: '/api/not-found/:locale',
        },
      ],
    };
  },
  headers: async () => [
    {
      /*
        Internal Operations Desk (/ops). Never indexed, never cached by shared
        proxies: pages are authenticated and carry client personal data.
      */
      source: '/ops/:path*',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet, noimageindex' },
        { key: 'Cache-Control', value: 'private, no-store, max-age=0' },
        { key: 'Referrer-Policy', value: 'no-referrer' },
        { key: 'X-Frame-Options', value: 'DENY' },
      ],
    },
    {
      source: '/images/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    },
    {
      /*
        Unlisted client itineraries (see public/itineraries/).

        X-Robots-Tag duplicates the `noindex` meta tag inside each document.
        The header is the version that survives someone editing the HTML — worth
        having, because these pages are generated files that get regenerated.

        Note there is deliberately NO matching Disallow in robots.ts. Blocking
        the path in robots.txt would stop crawlers from ever reading this
        noindex, and a URL that gets linked from somewhere public can still
        appear in results as a bare URL with no snippet. "Blocked" and "not
        indexed" are different states; noindex is the one that de-indexes.
      */
      source: '/itineraries/:path*',
      headers: [
        {
          key: 'X-Robots-Tag',
          value: 'noindex, nofollow, noarchive, nosnippet, noimageindex',
        },
        /*
          Not `immutable`. These documents get revised and resent, and a client
          holding a cached copy of an outdated price is worse than a 304.
          max-age=0 forces a revalidation on every visit: unchanged content
          comes back as a cheap 304, changed content appears immediately.
        */
        { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
      ],
    },
  ],
};

export default withIntl(nextConfig);
