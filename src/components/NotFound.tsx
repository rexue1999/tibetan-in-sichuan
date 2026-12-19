'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { whatsappLink, WA_INQUIRY } from '../content/company';

import { NOT_FOUND_COPY, resolveNotFoundLocale } from '../lib/not-found-copy';

/**
 * Shared 404 body rendered by the root `not-found.tsx` boundary.
 *
 * Styles are inline rather than Tailwind classes: the root 404 renders before
 * the `[locale]` layout — the only place the stylesheets are imported — so
 * utility classes would not exist there.
 *
 * The locale comes from the URL instead of params because not-found files
 * receive none. A visitor on /zh/... keeps Chinese copy and Chinese links.
 * (Locale-prefixed misses are handled server-side by the rewrite in
 * next.config.mjs and `/api/not-found/[locale]`; this component covers the
 * static fallback, which defaults to English.)
 */
export default function NotFoundBody() {
  const pathname = usePathname() ?? '';
  const match = pathname.match(/^\/(en|es|th|zh)(?:\/|$)/);
  const loc = resolveNotFoundLocale(match?.[1]);
  const c = NOT_FOUND_COPY[loc];

  const btnBase = {
    display: 'inline-block',
    padding: '12px 26px',
    borderRadius: 2,
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: 2,
    textTransform: 'uppercase' as const,
    textDecoration: 'none',
  };

  return (
    <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center', fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
      <p style={{ margin: 0, fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#8C3B2E' }}>
        {c.label}
      </p>
      <h1 style={{ margin: '16px 0 12px', fontWeight: 300, fontSize: 32, letterSpacing: -0.5, color: '#1F1F1F' }}>
        {c.title}
      </h1>
      <p style={{ margin: '0 0 28px', fontSize: 14, lineHeight: 1.7, color: '#78716C' }}>{c.body}</p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href={`/${loc}`} style={{ ...btnBase, background: '#1F1F1F', color: '#E8E1D9' }}>
          {c.home}
        </Link>
        <Link
          href={`/${loc}/routes`}
          style={{ ...btnBase, border: '1px solid #1F1F1F', color: '#1F1F1F' }}
        >
          {c.trips}
        </Link>
      </div>
      <p style={{ margin: '22px 0 0' }}>
        <a
          href={whatsappLink(WA_INQUIRY.general)}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: 11, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', color: '#8C3B2E', textDecoration: 'none' }}
        >
          {c.wa} →
        </a>
      </p>
    </div>
  );
}
