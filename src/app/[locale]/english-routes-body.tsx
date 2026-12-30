import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { privateTours, charterRoute } from '../../content/routes';
import { whatsappLink, WA_INQUIRY } from '../../content/company';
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
 *   A. Chengdu Day Trips        (#day-trips)
 *   B. Western Sichuan Trips    (#western-sichuan)
 *   C. Short Getaways           (#short-getaways)
 *   D. Custom Journeys          (#custom)
 *   E. Private Car & Driver     (dedicated service page)
 */

type Idea = { tag: string; title: string; text: string };
type Essential = { label: string; text: string };

const SECTION_IDS = ['day-trips', 'western-sichuan', 'short-getaways', 'custom', 'private-car-driver'] as const;

export default async function EnglishRoutesBody({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'routesIndexEn' });
  const tia = await getTranslations({ locale, namespace: 'ia' });
  const tr = await getTranslations({ locale, namespace: 'routes' });
  const tn = await getTranslations({ locale, namespace: 'nav' });

  const nav = (t.raw('hero.nav') as string[]) ?? [];
  const essentials = (t.raw('essentials.items') as Essential[]) ?? [];
  const terms = (t.raw('essentials.terms') as string[]) ?? [];
  const dayIdeas = (t.raw('dayTrips.cards') as Idea[]) ?? [];
  const westIdeas = (t.raw('westernSichuan.cards') as Idea[]) ?? [];
  const customPoints = (t.raw('custom.points') as string[]) ?? [];
  const definition = tia('privateTrips.definition');
  const points = (tia.raw('privateTrips.points') as string[]) ?? [];
  const sg = t.raw('smallGroup') as {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
  };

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
          <p className="cj-en-r-lede">{definition}</p>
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

      {/* Clear boundary: Private Car & Driver vs Private Trips, with cross-links */}
      {(() => {
        const d = tia.raw('privateTrips.distinction') as {
          title: string;
          carTitle: string;
          carText: string;
          carCta: string;
          tripsTitle: string;
          tripsText: string;
          tripsCta: string;
        } | null;
        if (!d) return null;
        return (
          <section className="cj-dist" aria-label={d.title}>
            <div className="cj-en-r-wrap">
              <p className="cj-en-r-eyebrow">{d.title}</p>
              <div className="cj-dist-grid">
                <article className="cj-dist-card">
                  <h2>{d.carTitle}</h2>
                  <p>{d.carText}</p>
                  <Link href={`/${locale}/routes/${charterRoute.slug}`} className="cj-en-r-link">
                    {d.carCta} <span aria-hidden>→</span>
                  </Link>
                </article>
                <article className="cj-dist-card cj-dist-card--accent">
                  <h2>{d.tripsTitle}</h2>
                  <p>{d.tripsText}</p>
                  <Link href={`/${locale}/routes`} className="cj-en-r-link">
                    {d.tripsCta} <span aria-hidden>→</span>
                  </Link>
                </article>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Private Trips definition + shared service standards */}
      <section className="cj-en-r-essentials" aria-label={t('essentials.label')}>
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow">{t('essentials.label')}</p>
          <ul className="cj-sg-points" style={{ marginBottom: 28 }}>
            {points.map((point) => <li key={point}>{point}</li>)}
          </ul>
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

          {(() => {
            const dayProducts: {
              key: string;
              tag: string;
              title: string;
              text: string;
              caption: string;
              image?: string;
              href?: string;
              go: string;
            }[] = [
              ...dayIdeas.map((idea) => ({
                key: idea.title,
                tag: idea.tag,
                title: idea.title,
                text: idea.text,
                caption: '',
                href: whatsappLink(WA_INQUIRY.dayTrip),
                go: `${t('dayTrips.cta')} →`,
              })),
              ...(xiling
                ? [
                    {
                      key: xiling.slug,
                      tag: tr(`${xiling.key}.duration` as any),
                      title: t('dayTrips.productLink'),
                      text: cardsByKey[xiling.key]?.text ?? '',
                      caption: shortCopy.caption,
                      image: xiling.image,
                      href: `/${locale}/routes/${xiling.slug}`,
                      go: `${shortCopy.ctaLabel} →`,
                    },
                  ]
                : []),
            ];
            return (
              <div className="cj-en-r-daygrid">
                {dayProducts.map((p) => (
                  <article key={p.key} className="cj-en-r-daycard">
                    <div className="pic">
                      {p.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img src={p.image} alt={p.title} loading="lazy" />
                      ) : (
                        /* No verified destination photo exists for these ideas:
                           a decorative line motif keeps the card geometry uniform
                           without passing off an unrelated image as a real shot. */
                        <div className="pic-placeholder" aria-hidden="true">
                          <svg viewBox="0 0 96 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M4 46L28 20L44 36L60 16L92 46"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path d="M4 53H92" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                            <circle cx="74" cy="15" r="5" stroke="currentColor" strokeWidth="1.4" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="body">
                      <p className="tag">{p.tag}</p>
                      <h3>{p.title}</h3>
                      <p className="desc">{p.text}</p>
                      {p.caption ? (
                        <p className="caption">{p.caption}</p>
                      ) : (
                        <p className="caption" aria-hidden="true" />
                      )}
                      {p.href?.startsWith('http') ? (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="go"
                        >
                          {p.go}
                        </a>
                      ) : (
                        <Link href={p.href ?? '#'} className="go">
                          {p.go}
                        </Link>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            );
          })()}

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

          <div className="cj-en-r-ideas cj-en-r-ideas--4">
            {westIdeas.map((idea) => (
              <article key={idea.title} className="cj-en-r-idea">
                <p className="tag">{idea.tag}</p>
                <h3>{idea.title}</h3>
                <p>{idea.text}</p>
              </article>
            ))}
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
            <Link href={`/${locale}/routes/${charterRoute.slug}`} className="cj-en-r-link">
              {t('westernSichuan.detail')} <span aria-hidden>→</span>
            </Link>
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
            <div className="cj-en-r-featured">
              <div className="cj-en-r-featured-head">
                <h3>{shortCopy.productLink}</h3>
              </div>
              <div className="cj-en-r-featured-grid">
                <Link
                  href={`/${locale}/routes/${guergou.slug}`}
                  className="cj-en-r-tourcard"
                >
                  <div className="pic">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={guergou.image} alt={tr(`${guergou.key}.name` as any)} loading="lazy" />
                  </div>
                  <div className="body">
                    <p className="dur">{tr(`${guergou.key}.duration` as any)}</p>
                    <h4>{tr(`${guergou.key}.name` as any)}</h4>
                    <p className="desc">{cardsByKey[guergou.key]?.text ?? ''}</p>
                    <p className="caption">{shortCopy.caption}</p>
                    <span className="go">{shortCopy.ctaLabel} →</span>
                  </div>
                </Link>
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

      {/* E — PRIVATE CAR & DRIVER (separate service page) */}
      <section id="private-car-driver" className="cj-en-r-sec cj-en-r-sec--cream">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{tn('privateCarDriver')}</p>
              <h2 className="cj-en-r-display">{tn('privateCarDriver')}</h2>
            </div>
            <p className="cj-en-r-side">{tn('subnav.privateCarDriver.desc')}</p>
          </div>
          <p className="cj-en-r-custom-lede" style={{ maxWidth: 760 }}>
            {tia('privateTrips.serviceNote')}
          </p>
          <div className="cj-en-r-actions">
            <Link
              href={`/${locale}/routes/${charterRoute.slug}`}
              className="cj-en-r-btn cj-en-r-btn--dark"
            >
              {tn('privateCarDriver')} <span aria-hidden>→</span>
            </Link>
            <a
              href={whatsappLink(WA_INQUIRY.privateCharter)}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-link"
            >
              {t('essentials.label')} <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Cross-link to the independent Small Groups business line (no product cards here) */}
      <section className="cj-en-r-sec">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{sg.eyebrow}</p>
              <h2 className="cj-en-r-display">{sg.title}</h2>
            </div>
            <p className="cj-en-r-side">{sg.subtitle}</p>
          </div>
          <div className="cj-en-r-actions">
            <Link href={`/${locale}/small-groups`} className="cj-en-r-btn cj-en-r-btn--dark">
              {sg.cta} <span aria-hidden>→</span>
            </Link>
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
