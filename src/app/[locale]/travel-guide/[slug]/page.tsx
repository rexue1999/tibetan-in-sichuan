import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getDestination, listDestinations } from '../../../../content/travel-guide';
import DestinationGuide from '../_components/destination-guide';
import { travelGuideMetadata } from '../_components/seo';

/**
 * Destination guide pages, English-only in Phase 1.
 *
 * Only the published destination slugs under /en are prerendered; every other
 * locale or slug is a real 404 rather than an on-demand English page under a
 * translated URL.
 */
export function generateStaticParams() {
  return listDestinations().map((dest) => ({ locale: 'en', slug: dest.slug }));
}

export const dynamicParams = false;

export function generateMetadata({
  params: { slug },
}: {
  params: { locale: string; slug: string };
}): Metadata {
  const dest = getDestination(slug);
  if (!dest) return {};
  return travelGuideMetadata({
    title: dest.metaTitle,
    description: dest.metaDescription,
    path: `/travel-guide/${dest.slug}`,
    keywords: dest.keywords,
  });
}

export default function DestinationGuidePage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  if (locale !== 'en') notFound();
  const dest = getDestination(slug);
  if (!dest) notFound();
  setRequestLocale(locale);
  return <DestinationGuide destination={dest} locale={locale} />;
}
