import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import RouteCard from './route-card';
import { itineraryRoutes, charterRoute, privateTours } from '../../content/routes';
import { whatsappLink, WA_INQUIRY } from '../../content/company';
import '../english-private-pages.css';

/**
 * English routes hub — rendered only when `locale === 'en'` (see page.tsx).
 *
 * Four clearly separated ways to travel:
 *   1. Chengdu Private Day Trips          (Private Car & Driver, 1 day)
 *   2. Western Sichuan Private Road Trips (Private Car & Driver, multi-day)
 *   3. Custom Private Journeys            (tailored planning)
 *   4. Small-Group Experiences            (the three shared trips, offered separately)
 *
 * The zh/es/th routes hubs keep the original layout and copy. Styling is
 * scoped under `.cj-en-r-*` in english-private-pages.css.
 */

type Idea = { tag: string; title: string; text: string };
type Essential = { label: string; text: string };

const SECTION_IDS = ['day-trips', 'western-sichuan', 'custom', 'small-group'] as const;

export default async function EnglishRoutesBody({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'routesIndexEn' });
  const tr = await getTranslations({ locale, namespace: 'routes' });

  const nav = (t.raw('hero.nav') as string[]) ?? [];
  const essentials = (t.raw('essentials.items') as Essential[]) ?? [];
  const terms = (t.raw('essentials.terms') as string[]) ?? [];
  const dayIdeas = (t.raw('dayTrips.cards') as Idea[]) ?? [];
  const westIdeas = (t.raw('westernSichuan.cards') as Idea[]) ?? [];
  const customPoints = (t.raw('custom.points') as string[]) ?? [];
  const featured = (t.raw('westernSichuan.featured') as {
    title: string;
    subtitle: string;
    cta: string;
    caption: string;
  }) ?? null;
  const cardsByKey = (t.raw('westernSichuan.cardsByKey') as Record<string, { text: string }>) ?? {};

  return (
    <article className="cj-en-routes">
      <header className="cj-en-r-hero">
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow">{t('hero.eyebrow')}</p>
          <h1 className="cj-en-r-display">{t('hero.title')}</h1>
          <p className="cj-en-r-lede">{t('hero.subtitle')}</p>
          <p className="cj-en-r-rate">{t('hero.rate')}</p>
          <nav className="cj-en-r-jump" aria-label={t('hero.navLabel')}>
            {SECTION_IDS.map((id, i) => (
              <a key={id} href={`#${id}`}>
                {nav[i]}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Private Car & Driver — the essentials every private booking shares */}
      <section className="cj-en-r-essentials" aria-label={t('essentials.label')}>
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow">{t('essentials.label')}</p>
          <div className="cj-en-r-essentials-grid">
            {essentials.map((item) => (
              <div key={item.label} className="cj-en-r-essential">
                <p className="k">{item.label}</p>
                <p className="v">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="cj-en-r-notes">
            <p className="driver">{t('essentials.driver')}</p>
            <ul>
              {terms.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 1 — CHENGDU PRIVATE DAY TRIPS */}
      <section id="day-trips" className="cj-en-r-sec">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{t('dayTrips.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('dayTrips.title')}</h2>
            </div>
            <p className="cj-en-r-side">{t('dayTrips.subtitle')}</p>
          </div>

          <div className="cj-en-r-ideas cj-en-r-ideas--3">
            {dayIdeas.map((idea) => (
              <article key={idea.title} className="cj-en-r-idea">
                <p className="tag">{idea.tag}</p>
                <h3>{idea.title}</h3>
                <p>{idea.text}</p>
              </article>
            ))}
          </div>

          <div className="cj-en-r-actions">
            <a
              href={whatsappLink(WA_INQUIRY.dayTrip)}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-btn cj-en-r-btn--dark"
            >
              {t('dayTrips.cta')} <span aria-hidden>→</span>
            </a>
            <Link href={`/${locale}/routes/${charterRoute.slug}`} className="cj-en-r-link">
              {t('dayTrips.detail')} <span aria-hidden>→</span>
            </Link>
            <Link href={`/${locale}/routes/${privateTours[0]?.slug ?? ''}`} className="cj-en-r-link">
              {t('dayTrips.productLink')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2 — WESTERN SICHUAN PRIVATE ROAD TRIPS */}
      <section id="western-sichuan" className="cj-en-r-sec cj-en-r-sec--cream">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{t('westernSichuan.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('westernSichuan.title')}</h2>
            </div>
            <p className="cj-en-r-side">{t('westernSichuan.subtitle')}</p>
          </div>

          <div className="cj-en-r-ideas cj-en-r-ideas--4">
            {westIdeas.map((idea) => (
              <article key={idea.title} className="cj-en-r-idea">
                <p className="tag">{idea.tag}</p>
                <h3>{idea.title}</h3>
                <p>{idea.text}</p>
              </article>
            ))}
          </div>

          {featured && (
            <div className="cj-en-r-featured">
              <div className="cj-en-r-featured-head">
                <h3>{featured.title}</h3>
                <p className="cj-en-r-side">{featured.subtitle}</p>
              </div>
              <div className="cj-en-r-featured-grid">
                {privateTours.map((tour) => (
                  <Link
                    key={tour.slug}
                    href={`/${locale}/routes/${tour.slug}`}
                    className="cj-en-r-tourcard"
                  >
                    <div className="pic">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={tour.image} alt={tr(`${tour.key}.name` as any)} loading="lazy" />
                    </div>
                    <div className="body">
                      <p className="dur">{tr(`${tour.key}.duration` as any)}</p>
                      <h4>{tr(`${tour.key}.name` as any)}</h4>
                      <p className="desc">{cardsByKey[tour.key]?.text ?? ''}</p>
                      <p className="caption">{featured.caption}</p>
                      <span className="go">{featured.cta} →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="cj-en-r-actions">
            <a
              href={whatsappLink(WA_INQUIRY.westernSichuan)}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-btn cj-en-r-btn--dark"
            >
              {t('westernSichuan.cta')} <span aria-hidden>→</span>
            </a>
            <Link
              href={`/${locale}/routes/${charterRoute.slug}`}
              className="cj-en-r-link"
            >
              {t('westernSichuan.detail')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3 — CUSTOM PRIVATE JOURNEYS */}
      <section id="custom" className="cj-en-r-custom">
        <div className="cj-en-r-wrap cj-en-r-custom-grid">
          <div>
            <p className="cj-en-r-eyebrow">{t('custom.eyebrow')}</p>
            <h2 className="cj-en-r-display">{t('custom.title')}</h2>
            <p className="cj-en-r-custom-lede">{t('custom.subtitle')}</p>
          </div>
          <div>
            <ul className="cj-en-r-points">
              {customPoints.map((point, i) => (
                <li key={point}>
                  <span aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                  {point}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(WA_INQUIRY.custom)}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-btn cj-en-r-btn--light"
            >
              {t('custom.cta')} <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4 — SMALL-GROUP EXPERIENCES (shared trips, separate from private car) */}
      <section id="small-group" className="cj-en-r-sec">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{t('smallGroup.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('smallGroup.title')}</h2>
            </div>
            <p className="cj-en-r-side">{t('smallGroup.subtitle')}</p>
          </div>

          <div className="cj-routes">
            {itineraryRoutes.map((route) => (
              <RouteCard key={route.slug} route={route} locale={locale} tr={tr} />
            ))}
          </div>

          <div className="cj-en-r-actions">
            <a
              href={whatsappLink(WA_INQUIRY.smallGroup)}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-btn cj-en-r-btn--dark"
            >
              {t('smallGroup.cta')} <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cj-en-r-final">
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow cj-en-r-eyebrow--center">{t('finalCta.eyebrow')}</p>
          <h2 className="cj-en-r-display">{t('finalCta.title')}</h2>
          <p>{t('finalCta.text')}</p>
          <div className="cj-en-r-actions cj-en-r-actions--center">
            <a
              href={whatsappLink(WA_INQUIRY.trips)}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-btn cj-en-r-btn--light"
            >
              {t('finalCta.primary')} <span aria-hidden>→</span>
            </a>
            <Link href={`/${locale}/booking`} className="cj-en-r-btn cj-en-r-btn--ghost">
              {t('finalCta.secondary')}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
