import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import RouteCard from '../route-card';
import { itineraryRoutes } from '../../../content/routes';
import { whatsappLink, WA_INQUIRY } from '../../../content/company';
import { SITE_URL, ogLocale, alternateOgLocales, buildLocalizedAlternates } from '../../../lib/seo';
import '../../english-private-pages.css';
import './small-groups.css';

/**
 * Independent Small Groups page — shared group travel, kept separate from
 * Private Tours in navigation, content, pricing model and quotes.
 *
 * The three real small-group itineraries keep their existing URLs under
 * /<locale>/routes/<slug>; this page is their dedicated business-line entry.
 */

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'seoPagesExtra' });
  const title = t('smallGroupsTitle');
  const description = t('smallGroupsDesc');

  return {
    title,
    description,
    alternates: buildLocalizedAlternates(locale, '/small-groups'),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}/small-groups`,
      siteName: 'Chengdu Journeys',
      locale: ogLocale(locale),
      alternateLocale: alternateOgLocales(locale),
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

export default async function SmallGroupsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'ia' });
  const tr = await getTranslations({ locale, namespace: 'routes' });
  const tn = await getTranslations({ locale, namespace: 'nav' });

  const sg = t.raw('smallGroupsPage') as {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroNote: string;
    definitionLabel: string;
    definition: string;
    points: string[];
    westEyebrow: string;
    westTitle: string;
    westSubtitle: string;
    cultureEyebrow: string;
    cultureTitle: string;
    cultureSubtitle: string;
    availabilityEyebrow: string;
    availabilityTitle: string;
    availabilityText: string;
    availabilityPoints: string[];
    ctaTitle: string;
    ctaText: string;
    ctaPrimary: string;
    ctaSecondary: string;
    backLabel: string;
    cardNote: string;
    privateLink: string;
    comparisonTitle: string;
    comparisonText: string;
    comparisonLink: string;
  };
  const comp = t.raw('comparison') as {
    eyebrow: string;
    title: string;
    subtitle: string;
    colPrivate: string;
    colSmall: string;
    rows: { label: string; private: string; small: string }[];
  };

  const western = itineraryRoutes.filter((r) => r.key !== 'route1');
  const culture = itineraryRoutes.filter((r) => r.key === 'route1');

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: tr('labels.home' as any), item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: tn('smallGroupTours'), item: `${SITE_URL}/${locale}/small-groups` },
    ],
  };
  const listJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: itineraryRoutes.map((route, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/${locale}/routes/${route.slug}`,
      name: tr(`${route.key}.name` as any),
    })),
  };

  return (
    <article className="cj-en-routes" id="small-groups">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }} />

      <header className="cj-sg-hero">
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow">{sg.heroEyebrow}</p>
          <h1 className="cj-en-r-display">{sg.heroTitle}</h1>
          <p className="cj-en-r-lede">{sg.heroSubtitle}</p>
          <p className="cj-sg-hero-note">{sg.heroNote}</p>
        </div>
      </header>

      {/* Business-line definition + explicit contrast with Private Tours */}
      <section className="cj-en-r-sec cj-sg-def">
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow">{sg.definitionLabel}</p>
          <div className="cj-sg-def-grid">
            <div>
              <h2 className="cj-en-r-display">{sg.comparisonTitle}</h2>
              <p className="cj-sg-def-lede">{sg.definition}</p>
              <p className="cj-en-r-side" style={{ marginTop: 18 }}>{sg.comparisonText}</p>
            </div>
            <ul className="cj-sg-points">
              {sg.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>

          <div className="cj-sg-compare" aria-label={comp.title}>
            <table>
              <thead>
                <tr>
                  <th scope="col" aria-label={sg.definitionLabel} />
                  <th scope="col">{comp.colPrivate}</th>
                  <th scope="col">{comp.colSmall}</th>
                </tr>
              </thead>
              <tbody>
                {comp.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.private}</td>
                    <td>{row.small}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cj-en-r-actions">
            <Link href={`/${locale}/routes`} className="cj-en-r-link">
              {sg.comparisonLink}
            </Link>
          </div>
        </div>
      </section>

      {/* Category 1 — Western Sichuan Small Group Tours */}
      <section id="western-sichuan-small-groups" className="cj-en-r-sec cj-en-r-sec--cream">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{sg.westEyebrow}</p>
              <h2 className="cj-en-r-display">{sg.westTitle}</h2>
            </div>
            <p className="cj-en-r-side">{sg.westSubtitle}</p>
          </div>
          <p className="cj-en-group-note">{sg.heroNote}</p>
          <div className="cj-routes">
            {western.map((route) => (
              <RouteCard key={route.slug} route={route} locale={locale} tr={tr} />
            ))}
          </div>
        </div>
      </section>

      {/* Category 2 — Tibetan Culture Experiences */}
      <section id="tibetan-culture" className="cj-en-r-sec">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{sg.cultureEyebrow}</p>
              <h2 className="cj-en-r-display">{sg.cultureTitle}</h2>
            </div>
            <p className="cj-en-r-side">{sg.cultureSubtitle}</p>
          </div>
          <p className="cj-en-group-note">{sg.heroNote}</p>
          <div className="cj-routes">
            {culture.map((route) => (
              <RouteCard key={route.slug} route={route} locale={locale} tr={tr} />
            ))}
          </div>
        </div>
      </section>

      {/* Availability / no fixed-departure commitment */}
      <section className="cj-en-r-sec cj-en-r-sec--cream">
        <div className="cj-en-r-wrap">
          <div className="cj-sg-availability">
            <p className="cj-en-r-eyebrow">{sg.availabilityEyebrow}</p>
            <h3>{sg.availabilityTitle}</h3>
            <p>{sg.availabilityText}</p>
            <ul>
              {sg.availabilityPoints.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <Link href={`/${locale}/routes`} className="cj-sg-private-link">
              {sg.privateLink}
            </Link>
          </div>
        </div>
      </section>

      <section className="cj-sg-cta">
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow cj-en-r-eyebrow--center">{sg.cardNote}</p>
          <h2 className="cj-en-r-display">{sg.ctaTitle}</h2>
          <p>{sg.ctaText}</p>
          <div className="cj-en-r-actions cj-en-r-actions--center">
            <a
              href={whatsappLink(WA_INQUIRY.smallGroup)}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-btn cj-en-r-btn--light"
            >
              {sg.ctaPrimary} <span aria-hidden>→</span>
            </a>
            <Link href={`/${locale}/booking`} className="cj-en-r-btn cj-en-r-btn--ghost">
              {sg.ctaSecondary}
            </Link>
          </div>
          <div className="cj-en-r-actions cj-en-r-actions--center" style={{ marginTop: 22 }}>
            <Link href={`/${locale}`} className="cj-en-r-link">
              ← {sg.backLabel}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
