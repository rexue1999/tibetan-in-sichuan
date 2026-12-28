import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n';

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
  // hreflang lives in the HTML metadata (buildLocalizedAlternates in
  // src/lib/seo.ts), where x-default points at /en/... . next-intl's default
  // Link header emits a second, conflicting set whose x-default points at the
  // unprefixed path (a 307 redirect). One source of truth only.
  alternateLinks: false,
});

export const config = {
  // `/ops` is the internal operations desk: it is not localized and must not be
  // rewritten by next-intl (otherwise /ops would redirect to /en/ops).
  matcher: ['/((?!api|ops|_next|_vercel|.*\\..*).*)'],
};
