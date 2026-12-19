import { LOCALE_HTML_LANG } from './locale';
import { NOT_FOUND_COPY, type NotFoundLocale } from './not-found-copy';
import { whatsappLink, WA_INQUIRY } from '../content/company';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Complete, standalone 404 document rendered on the server for a known locale.
 *
 * Next 14's App Router serves a single build-time `_not-found.html` from the
 * CDN for paths that match no route, so that static document cannot know the
 * requested locale. Locale-prefixed misses are instead rewritten (fallback
 * rewrites in next.config.mjs) to the `/api/not-found/[locale]` route handler,
 * which returns this server-rendered HTML with a real 404 status, the correct
 * `<html lang>`, noindex and the same inline-styled body as the root 404.
 */
export function notFoundHtml(locale: NotFoundLocale): string {
  const c = NOT_FOUND_COPY[locale];
  const lang = LOCALE_HTML_LANG[locale];
  const waHref = escapeHtml(whatsappLink(WA_INQUIRY.general));

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="robots" content="noindex"/>
<title>${escapeHtml(c.title)} | Chengdu Journeys</title>
</head>
<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#F5F2ED;color:#1F1F1F">
<div style="max-width:520px;margin:0 auto;text-align:center;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
<p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#8C3B2E">${escapeHtml(c.label)}</p>
<h1 style="margin:16px 0 12px;font-weight:300;font-size:32px;letter-spacing:-0.5px;color:#1F1F1F">${escapeHtml(c.title)}</h1>
<p style="margin:0 0 28px;font-size:14px;line-height:1.7;color:#78716C">${escapeHtml(c.body)}</p>
<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
<a href="/${locale}" style="display:inline-block;padding:12px 26px;border-radius:2px;font-size:11px;font-weight:500;letter-spacing:2px;text-transform:uppercase;text-decoration:none;background:#1F1F1F;color:#E8E1D9">${escapeHtml(c.home)}</a>
<a href="/${locale}/routes" style="display:inline-block;padding:12px 26px;border-radius:2px;font-size:11px;font-weight:500;letter-spacing:2px;text-transform:uppercase;text-decoration:none;border:1px solid #1F1F1F;color:#1F1F1F">${escapeHtml(c.trips)}</a>
</div>
<p style="margin:22px 0 0"><a href="${waHref}" target="_blank" rel="noopener noreferrer" style="font-size:11px;font-weight:500;letter-spacing:2px;text-transform:uppercase;color:#8C3B2E;text-decoration:none">${escapeHtml(c.wa)} →</a></p>
</div>
</body>
</html>`;
}
