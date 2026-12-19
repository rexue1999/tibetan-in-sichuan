'use client';

import { usePathname } from 'next/navigation';
import NotFoundBody from '../components/NotFound';
import { LOCALE_HTML_LANG } from '../lib/locale';

/**
 * Root 404 — used when a request never reaches a valid locale subtree, for
 * example `/llms.txt` (a dot path that skips the i18n middleware and is not a
 * real file), an unknown locale segment, or an unmatched URL.
 *
 * A root `not-found.tsx` receives no params and sits outside the `[locale]`
 * layout, so it cannot read the dynamic segment on the server. It is a client
 * component so `usePathname()` is available during server rendering as well:
 * that lets the outgoing document itself carry the right `<html lang>` for
 * `/zh/nope`, `/es/nope` and `/th/nope` without reading request headers (which
 * would opt every page out of static caching). Unknown-locale paths fall back
 * to English.
 *
 * The root layout is a pass-through (`return children`), so this document
 * supplies its own <html> and <body>; the shared body switches copy/links by
 * the same pathname prefix.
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
