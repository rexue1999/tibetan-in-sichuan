import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SITE_URL, buildLocalizedAlternates, ogLocale } from '../../../lib/seo';
import EnglishAbout from '../english-about';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'seoPagesExtra' });
  const title = t('aboutTitle');
  const description = t('aboutDesc');

  return {
    title,
    description,
    alternates: buildLocalizedAlternates(locale, '/about'),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}/about`,
      siteName: 'Chengdu Journeys',
      locale: ogLocale(locale),
      type: 'website',
      images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/og-image.png'],
    },
  };
}

/**
 * About page — shared by all locales. The dedicated component keeps Aaron as
 * Founder, Yinn's profile unchanged, the real team photos, and removes the
 * unverified headline statistics.
 */
export default async function AboutPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  return <EnglishAbout locale={locale} />;
}
