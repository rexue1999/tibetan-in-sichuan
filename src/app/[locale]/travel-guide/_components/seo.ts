import type { Metadata } from 'next';
import {
  SITE_URL,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  OG_LOCALES,
  buildSingleLocaleAlternates,
} from '../../../../lib/seo';

/**
 * Metadata for the English-only travel guide pages.
 *
 * Every page exists only under /en, so canonical and hreflang point at the
 * English URL alone (en + x-default). Emitting es/th/zh alternates would
 * advertise URLs that intentionally do not exist, which is the same rule the
 * English-only Phase 2 guides follow.
 */
export function travelGuideMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  /** Path without locale, e.g. `/travel-guide/chengdu`. */
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}/en${path}`;
  // The shared 1200×630 card is the only image whose dimensions are verified;
  // hero photographs are different ratios and would make og:image lie.
  const absoluteImage = `${SITE_URL}/images/og-image.png`;
  return {
    title,
    description,
    keywords,
    alternates: buildSingleLocaleAlternates('en', path),
    openGraph: {
      title,
      description,
      url,
      siteName: 'Chengdu Journeys',
      locale: OG_LOCALES.en,
      type: 'article',
      images: [
        {
          url: absoluteImage,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImage],
    },
    robots: { index: true, follow: true },
  };
}
