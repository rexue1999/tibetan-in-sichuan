import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { privateTourGroups, charterRoute, type RouteMeta } from '../../content/routes';
import { whatsappLink, WA_INQUIRY } from '../../content/company';
import PrivateTripCard from './private-trip-card';
import '../english-private-pages.css';
import '../private-car-detail-extra.css';
import './small-groups/small-groups.css';

/**
 * Private Tours hub — shared by all four locales at `/<locale>/routes`.
 *
 * Products are grouped by actual trip length, shortest first:
 *   1-Day Private Tours          (#one-day)
 *   2-Day Private Tours          (#two-day)
 *   2–3-Day Private Tours        (#two-three-day)
 *   3–4-Day Private Tours        (#three-four-day)
 *   4+ Day Private Tours         (#four-plus-day)
 *   Custom Private Tours         (#custom)
 *
 * Private Car & Driver and Small Group Tours are separate business lines;
 * each gets one short cross-entry at the foot of this page, never a repeated
 * service block.
 */

type ProductCopy = {
  name: string;
  duration: string;
  routeLine: string;
  cardText: string;
  cardHighlights: string[];
  bestSeasonShort: string;
  imageCaption: string;
};

type GroupCopy = { eyebrow: string; title: string; subtitle: string };

const GROUP_IDS = [
  'one-day',
  'two-day',
  'two-three-day',
  'three-four-day',
  'four-plus-day',
  'custom',
] as const;

export default async function EnglishRoutesBody({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'routesIndexEn' });
  const tia = await getTranslations({ locale, namespace: 'ia' });
  const tp = await getTranslations({ locale, namespace: 'privateTours' });

  const nav = (t.raw('hero.nav') as string[]) ?? [];
  const customPoints = (t.raw('custom.points') as string[]) ?? [];
  const sg = t.raw('smallGroup') as {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  const labels = {
    bestSeason: tp('labels.bestSeason' as any),
    viewItinerary: tp('labels.viewItinerary' as any),
  };

  const copyFor = (route: RouteMeta) => tp.raw(route.key) as unknown as ProductCopy;

  return (
    <article className="cj-en-routes">
      <header className="cj-en-r-hero">
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow">{t('hero.eyebrow')}</p>
          <h1 className="cj-en-r-display">{t('hero.title')}</h1>
          <p className="cj-en-r-lede">{t('hero.subtitle')}</p>
          <p className="cj-en-r-rate">{t('hero.rate')}</p>
          <nav className="cj-en-r-jump" aria-label={t('hero.navLabel')}>
            {GROUP_IDS.map((id, i) => (
              <a key={id} href={`#${id}`}>
                {nav[i]}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {privateTourGroups.map((entry, index) => {
        const cat = t.raw(`categories.${entry.categoryKey}`) as unknown as GroupCopy;
        if (!entry.tours.length) return null;
        return (
          <section
            key={entry.group}
            id={entry.group}
            className={`cj-en-r-sec${index % 2 === 1 ? ' cj-en-r-sec--cream' : ''}`}
          >
            <div className="cj-en-r-wrap">
              <div className="cj-en-r-head">
                <div>
                  <p className="cj-en-r-eyebrow">{cat.eyebrow}</p>
                  <h2 className="cj-en-r-display">{cat.title}</h2>
                </div>
                <p className="cj-en-r-side">{cat.subtitle}</p>
              </div>

              <div className="cj-en-r-productgrid">
                {entry.tours.map((route) => {
                  const p = copyFor(route);
                  return (
                    <PrivateTripCard
                      key={route.slug}
                      duration={p.duration}
                      title={p.name}
                      routeLine={p.routeLine}
                      highlights={p.cardHighlights}
                      text={p.cardText}
                      seasonLabel={labels.bestSeason}
                      bestSeason={p.bestSeasonShort}
                      image={route.image}
                      caption={p.imageCaption}
                      href={`/${locale}/routes/${route.slug}`}
                      cta={labels.viewItinerary}
                    />
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* CUSTOM PRIVATE TOURS */}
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

      {/* Two short cross-entries only: separate business lines, no repeated service blocks. */}
      <section id="private-car-driver" className="cj-en-r-crosslink">
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow">{tia('privateTours.distinction.title')}</p>
          <div className="cj-en-r-actions">
            <Link
              href={`/${locale}/routes/${charterRoute.slug}`}
              className="cj-en-r-link"
            >
              {tia('privateTours.serviceNote')} <span aria-hidden>→</span>
            </Link>
          </div>
          <p className="cj-en-r-eyebrow" style={{ marginTop: 28 }}>{sg.title}</p>
          <div className="cj-en-r-actions">
            <Link href={`/${locale}/small-groups`} className="cj-en-r-link">
              {sg.cta} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
