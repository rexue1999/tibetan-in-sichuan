import { getTranslations, setRequestLocale } from 'next-intl/server';
import EnglishRoutesBody from '../english-routes-body';
import { routes } from '../../../content/routes';
import { SITE_URL, ogLocale, buildLocalizedAlternates } from '../../../lib/seo';

/**
 * Routes hub — shared by all locales. The four-section layout is rendered by
 * `EnglishRoutesBody`; all copy lives in `messages/*.json`.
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
        name: tr('labels.trips' as any),
        item: `${SITE_URL}/${locale}/routes`,
      },
    ],
  };

  // An ItemList tells crawlers this is a curated collection of the routes,
  // not a set of unrelated links.
  const listJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: routes.map((route, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/${locale}/routes/${route.slug}`,
      name: tr(`${route.key}.name` as any),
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
