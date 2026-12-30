import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import EnglishRoutesBody from '../english-routes-body';
import { privateTours } from '../../../content/routes';
import { SITE_URL, ogLocale, buildLocalizedAlternates } from '../../../lib/seo';

/**
 * Private Tours hub — shared by all locales. Products are grouped by trip
 * length (1-Day, 2-Day, 2–3-Day, 3–4-Day, 4+ Day and Custom Private Tours)
 * and rendered by `EnglishRoutesBody`; all copy lives in `messages/*.json`.
 * Private Car & Driver and Small Group Tours live on their own pages.
 */

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'seoPagesExtra' });
  const title = t('routesIndexTitle');
  const description = t('routesIndexDesc');

  return {
    title,
    description,
    alternates: buildLocalizedAlternates(locale, '/routes'),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}/routes`,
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

export default async function RoutesIndexPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const tr = await getTranslations({ locale, namespace: 'routes' });
  const messages = await getMessages({ locale });

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: tr('labels.home' as any),
        item: `${SITE_URL}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: tr('labels.privateTours' as any),
        item: `${SITE_URL}/${locale}/routes`,
      },
    ],
  };

  // An ItemList tells crawlers this is a curated collection of Private Tours
  // products. Private Car & Driver and Small Group Tours have separate pages.
  const listJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: privateTours.map((route, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/${locale}/routes/${route.slug}`,
      name: (messages as any).privateTours?.[route.key]?.name ?? tr(`${route.key}.name` as any),
    })),
  };

  return (
    <>
      <EnglishRoutesBody locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
      />
    </>
  );
}
