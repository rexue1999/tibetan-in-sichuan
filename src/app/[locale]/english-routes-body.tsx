import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { privateTours, charterRoute } from '../../content/routes';
import { whatsappLink, WA_INQUIRY } from '../../content/company';
import PrivateTripCard from './private-trip-card';
import '../english-private-pages.css';
import '../private-car-detail-extra.css';
import './small-groups/small-groups.css';

/**
 * Private Trips hub — shared by all four locales at `/<locale>/routes`.
 *
 * Western Sichuan is a category inside Private Trips, not a parallel business
 * line. Small Groups have their own independent page at `/<locale>/small-groups`
 * and are never listed as private products here.
 *
 * Categories:
 *   A. Chengdu Day Trips                  (#day-trips)
 *   B. Western Sichuan Private Journeys   (#western-sichuan)
 *   C. Short Private Getaways             (#short-getaways)
 *   D. Custom Private Journeys            (#custom)
 *
 * The only Private Car & Driver reference on this page is one short
 * cross-link at the foot; the service itself lives on its own page.
 */

type Idea = { tag: string; title: string; text: string };

/**
 * Destination-matched photographs aligned by idea order (identical across
 * en / es / th / zh messages). Own trip photographs and properly attributed
 * Creative Commons destination photographs are both labelled as illustrative
 * scenery in the card caption; ideas without a matching photograph fall back
 * to the shared neutral placeholder rather than an unrelated destination.
 */
const DAY_IDEA_IMAGES: (string | undefined)[] = [
  '/images/dujiangyan-qingcheng.jpg?v=2', // Dujiangyan & Qingcheng Mountain — Anlan Suspension Bridge
  '/images/chengdu-panda-base.jpg?v=2', // Chengdu Panda Base — giant panda at the breeding base
  '/images/chengdu-tea-house.jpg?v=2', // Chengdu at Your Pace — Chengdu tea house courtyard
];
const WEST_IDEA_IMAGES: (string | undefined)[] = [
  '/images/siguniang-mountain.jpg?v=2', // Siguniang Mountain — snow peak and fir forest
  '/images/tagong.jpg?v=2', // Tagong & Xinduqiao — Tagong grasslands
  '/images/danba.jpg?v=2', // Danba — Tibetan stone tower and valley
  '/images/serta-larung-gar.jpg?v=1', // Seda / Larung Gar — monastery valley
  '/images/g318-hairpins.jpg?v=2', // Longer Western Sichuan Routes — G318 hairpins
];

const SECTION_IDS = ['day-trips', 'western-sichuan', 'short-getaways', 'custom'] as const;

export default async function EnglishRoutesBody({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'routesIndexEn' });
  const tia = await getTranslations({ locale, namespace: 'ia' });
  const tr = await getTranslations({ locale, namespace: 'routes' });

  const nav = (t.raw('hero.nav') as string[]) ?? [];
  const dayIdeas = (t.raw('dayTrips.cards') as Idea[]) ?? [];
  const westIdeas = (t.raw('westernSichuan.cards') as Idea[]) ?? [];
  const customPoints = (t.raw('custom.points') as string[]) ?? [];

  const xiling = privateTours.find((r) => r.key === 'xiling');
  const guergou = privateTours.find((r) => r.key === 'guergouBipenggou');
  const shortCopy = t.raw('shortGetaways') as {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    productLink: string;
    caption: string;
    ctaLabel: string;
  };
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

      {/* A — CHENGDU DAY TRIPS */}
      <section id="day-trips" className="cj-en-r-sec">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{t('dayTrips.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('dayTrips.title')}</h2>
            </div>
            <p className="cj-en-r-side">{t('dayTrips.subtitle')}</p>
          </div>

          <div className="cj-en-r-productgrid cj-en-r-daygrid">
            {dayIdeas.map((idea, i) => {
              const image = DAY_IDEA_IMAGES[i];
              return (
                <PrivateTripCard
                  key={idea.title}
                  dayCard
                  tag={idea.tag}
                  title={idea.title}
                  text={idea.text}
                  image={image}
                  caption={image ? shortCopy.caption : undefined}
                  href={whatsappLink(WA_INQUIRY.dayTrip)}
                  external
                  cta={t('dayTrips.cta')}
                />
              );
            })}
            {xiling && (
              <PrivateTripCard
                dayCard
                tag={tr(`${xiling.key}.duration` as any)}
                title={t('dayTrips.productLink')}
                text={cardsByKey[xiling.key]?.text ?? ''}
                image={xiling.image}
                caption={shortCopy.caption}
                href={`/${locale}/routes/${xiling.slug}`}
                cta={shortCopy.ctaLabel}
              />
            )}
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
          </div>
        </div>
      </section>

      {/* B — WESTERN SICHUAN PRIVATE TRIPS */}
      <section id="western-sichuan" className="cj-en-r-sec cj-en-r-sec--cream">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{t('westernSichuan.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('westernSichuan.title')}</h2>
            </div>
            <p className="cj-en-r-side">{t('westernSichuan.subtitle')}</p>
          </div>

          <div className="cj-en-r-productgrid">
            {westIdeas.map((idea, i) => {
              const image = WEST_IDEA_IMAGES[i];
              return (
                <PrivateTripCard
                  key={idea.title}
                  tag={idea.tag}
                  title={idea.title}
                  text={idea.text}
                  image={image}
                  caption={image ? shortCopy.caption : undefined}
                  href={whatsappLink(WA_INQUIRY.westernSichuan)}
                  external
                  cta={t('westernSichuan.cta')}
                />
              );
            })}
          </div>

          <div className="cj-en-r-actions">
            <a
              href={whatsappLink(WA_INQUIRY.westernSichuan)}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-btn cj-en-r-btn--dark"
            >
              {t('westernSichuan.cta')} <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* C — SHORT GETAWAYS (2–3 days) */}
      <section id="short-getaways" className="cj-en-r-sec">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{shortCopy.eyebrow}</p>
              <h2 className="cj-en-r-display">{shortCopy.title}</h2>
            </div>
            <p className="cj-en-r-side">{shortCopy.subtitle}</p>
          </div>

          {guergou && (
            <div className="cj-en-r-productgrid">
              <PrivateTripCard
                tag={tr(`${guergou.key}.duration` as any)}
                title={tr(`${guergou.key}.name` as any)}
                text={cardsByKey[guergou.key]?.text ?? ''}
                image={guergou.image}
                caption={shortCopy.caption}
                href={`/${locale}/routes/${guergou.slug}`}
                cta={shortCopy.ctaLabel}
              />
            </div>
          )}

          <div className="cj-en-r-actions">
            <a
              href={whatsappLink(WA_INQUIRY.westernSichuan)}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-btn cj-en-r-btn--dark"
            >
              {shortCopy.cta} <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* D — CUSTOM PRIVATE JOURNEYS */}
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

      {/* One short cross-entry only: Private Car & Driver is a separate service. */}
      <section id="private-car-driver" className="cj-en-r-crosslink">
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow">{tia('privateTrips.distinction.title')}</p>
          <div className="cj-en-r-actions">
            <Link
              href={`/${locale}/routes/${charterRoute.slug}`}
              className="cj-en-r-link"
            >
              {tia('privateTrips.serviceNote')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
