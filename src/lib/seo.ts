import { locales, defaultLocale } from '../i18n';

export const SITE_URL = 'https://www.chengdujourneys.com';
export const SITE_NAME = 'Chengdu Journeys';

/**
 * Build a correctly-populated `alternates` object for Next.js metadata.
 *
 * Next.js expects the `languages` keys to be lower-case hreflang codes.
 * Values must be absolute URLs or root-relative paths (never empty strings).
 *
 * Note: `x-default` intentionally points at the bare root path rather than the
 * default-locale path. Google treats a duplicate target (x-default === en) as a
 * conflicting annotation, so x-default must be a distinct URL that exists.
 */
export function buildLocalizedAlternates(locale: string, path: string) {
  const languages: Record<string, string> = {};

  for (const loc of locales) {
    languages[loc] = `/${loc}${path}`;
  }
  languages['x-default'] = path === '' ? '/' : path;

  return {
    canonical: `/${locale}${path}`,
    languages,
  };
}

/** Locale → Open Graph locale code. One map so every page emits the same value. */
export const OG_LOCALES: Record<string, string> = {
  en: 'en_US',
  es: 'es_ES',
  th: 'th_TH',
  zh: 'zh_CN',
};

export function ogLocale(locale: string): string {
  return OG_LOCALES[locale] ?? 'en_US';
}

export function alternateOgLocales(locale: string): string[] {
  return Object.keys(OG_LOCALES)
    .filter((loc) => loc !== locale)
    .map((loc) => OG_LOCALES[loc]);
}

/** Dimensions of every dedicated Open Graph card image under /images/og/. */
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

/**
 * Dedicated 1200×630 share card for a cover image.
 *
 * Route and guide pages use landscape/portrait cover photos at several aspect
 * ratios for the site itself. Reusing those as `og:image` while declaring
 * 1200×630 made the metadata disagree with the file. The share-card copy keeps
 * the same basename under /images/og/ and leaves the on-page image untouched.
 */
export function ogImageFor(coverImage: string): string {
  const basename = coverImage.split('?')[0].split('/').pop() ?? '';
  const file = basename.replace(/\.[^.]+$/, '.jpg');
  return `/images/og/${file}`;
}

/** Locale-independent alternates; canonical points at the default locale. */
export function buildAlternates(path: string) {
  return buildLocalizedAlternates(defaultLocale, path);
}
