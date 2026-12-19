import { notFoundHtml } from '../../../../lib/not-found-html';
import { resolveNotFoundLocale } from '../../../../lib/not-found-copy';

export const dynamic = 'force-dynamic';

/**
 * Locale-aware 404 endpoint. Next 14 serves a single static `_not-found.html`
 * for unmatched paths, so the standard `not-found.tsx` boundary cannot know the
 * requested locale in Vercel's static output. Fallback rewrites in
 * next.config.mjs send unmatched `/<locale>/...` paths here, and this handler
 * returns the server-rendered 404 document with the right `<html lang>` and a
 * real 404 status.
 */
export function GET(_request: Request, { params }: { params: { locale: string } }) {
  const locale = resolveNotFoundLocale(params.locale);
  return new Response(notFoundHtml(locale), {
    status: 404,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'private, no-cache, no-store, max-age=0, must-revalidate',
      'x-robots-tag': 'noindex',
    },
  });
}
