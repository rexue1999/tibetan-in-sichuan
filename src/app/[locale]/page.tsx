import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SITE_URL, ogLocale, alternateOgLocales, buildLocalizedAlternates } from '../../lib/seo';
import EnglishHome from './english-home';
import '../home.css';

/**
 * Homepage — the Private Car & Driver layout is now shared by all locales
 * (en, es, th, zh). All copy lives in `messages/*.json`.
 */
export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const tp = await getTranslations({ locale, namespace: 'seoPages' });

  const title = tp('homeTitle');
  const description = tp('homeDesc');
  const ogTitle = tp('homeOgTitle');
  const ogDescription = tp('homeOgDesc');
  const ogAlt = tp('homeOgAlt');

  return {
    title,
    description,
    alternates: buildLocalizedAlternates(locale, ''),
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: `${SITE_URL}/${locale}`,
      siteName: 'Chengdu Journeys',
      locale: ogLocale(locale),
      alternateLocale: alternateOgLocales(locale),
      type: 'website',
      images: [
        {
          url: '/images/og-image.png',
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: ['/images/og-image.png'],
    },
  };
}

export default async function Home({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  return <EnglishHome locale={locale} />;
}
