import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getRegionHub } from '../../../../content/travel-guide';
import RegionHub from '../_components/region-hub';
import { travelGuideMetadata } from '../_components/seo';

/**
 * Around Chengdu — region entry page (English-only, Phase 1).
 */
export function generateStaticParams() {
  return [{ locale: 'en' }];
}

export const dynamicParams = false;

export function generateMetadata(): Metadata {
  const hub = getRegionHub('around-chengdu')!;
  return travelGuideMetadata({
    title: hub.metaTitle,
    description: hub.metaDescription,
    path: `/travel-guide/${hub.slug}`,
    keywords: hub.keywords,
  });
}

export default function AroundChengduPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (locale !== 'en') notFound();
  const hub = getRegionHub('around-chengdu');
  if (!hub) notFound();
  setRequestLocale(locale);
  return <RegionHub hub={hub} locale={locale} />;
}
