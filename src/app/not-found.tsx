'use client';

import { usePathname } from 'next/navigation';
import NotFoundBody from '../components/NotFound';
import { LOCALE_HTML_LANG } from '../lib/locale';

/**
 * Root 404 boundary / build-time `_not-found` document.
 *
 * Next 14 prerenders this route once (`_not-found.html`), so on Vercel the
 * static document has no request path and always ships `<html lang="en">`.
 * Locale-prefixed misses (`/zh/nope`, `/zh/guides/nope`, ...) never reach this
 * file in production: fallback rewrites in `next.config.mjs` send them to
 * `/api/not-found/[locale]`, which returns a server-rendered 404 with the
 * matching locale, lang and copy. This document remains the final fallback for
 * paths outside a valid locale prefix (e.g. `/llms.txt`, `/foo.bar`), where
 * English is the intended default.
 *
 * A root `not-found.tsx` receives no params and sits outside the `[locale]`
 * layout. The document supplies its own `<html>` and `<body>` because the root
 * layout is a pass-through.
 */
export default function RootNotFound() {
  const pathname = usePathname() ?? '';
  const segment = pathname.split('/')[1] ?? '';
  const lang = LOCALE_HTML_LANG[segment] ?? 'en';

  return (
    <html lang={lang}>
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          background: '#F5F2ED',
          color: '#1F1F1F',
        }}
      >
        <NotFoundBody />
      </body>
    </html>
  );
}
