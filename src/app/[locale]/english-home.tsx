import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import HeroCarousel, { type HeroSlide } from './hero-carousel';
import { charterRoute } from '../../content/routes';
import { whatsappLink, WA_INQUIRY } from '../../content/company';
import '../english-private-car.css';
import '../private-car-home.css';

/**
 * Homepage — Standard & Premium Private Car & Driver in Sichuan.
 *
 * Shared by all four locales (en / es / th / zh); all copy lives in
 * `messages/*.json` under `homePositioning` and `privateCarFaq`.
 *
 * Nine sections in conversion order:
 *   1. Hero                  2. Standard & Premium Vehicles   3. What's Included
 *   4. Why Choose Us         5. Popular Routes         6. Private Tours
 *   7. Small Group Tours     8. FAQ                    9. Final CTA
 *
 * Detailed Tibetan-region geography and travel guides remain on /guides,
 * never as long-form essays on this page.
 */

/** Real Western Sichuan mountain / road photographs — no unrelated destinations. */
const HERO_FRAMES = [
  { src: '/images/hero-gongga.jpg', captionKey: 'photo2' },
  { src: '/images/hero-ya318.jpg', captionKey: 'photo4' },
  { src: '/images/hero-genie.jpg', captionKey: 'photo3' },
  { src: '/images/hero-batang.jpg', captionKey: 'photo1' },
] as const;

type FaqItem = { q: string; a: string };
type VehicleCard = { name: string; model: string; price: string; suitable: string };
type WhyItem = { title: string; text: string };
type RouteItem = { name: string; tag: string; href: string };

export default async function EnglishHome({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'homePositioning' });
  const th = await getTranslations({ locale, namespace: 'hero' });
  const tf = await getTranslations({ locale, namespace: 'privateCarFaq' });
  const tt = await getTranslations({ locale, namespace: 'privateCarTiers' });

  const heroSlides: HeroSlide[] = HERO_FRAMES.map((f) => ({
    src: f.src,
    caption: th(f.captionKey as any),
  }));
  const heroSlideLabels = HERO_FRAMES.map((_f, i) =>
    th('slideOf', { n: i + 1, total: HERO_FRAMES.length })
  );
  const pills = (t.raw('hero.pills') as string[]) ?? [];
  const vehicles = (t.raw('vehicles.cards') as VehicleCard[]) ?? [];
  const included = (t.raw('included.items') as string[]) ?? [];
  const whyItems = (t.raw('why.items') as WhyItem[]) ?? [];
  const routes = (t.raw('routes.items') as RouteItem[]) ?? [];

  // The rendered FAQ list and FAQPage JSON-LD share one source so they never drift.
  const faqById = (tf.raw('byId') as Record<string, FaqItem>) ?? {};
  const faqOrder = (tf.raw('homeOrder') as string[]) ?? [];
  const faqItems = faqOrder.map((id) => faqById[id]).filter(Boolean);
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const quoteHref = whatsappLink(WA_INQUIRY.privateCharter);

  return (
    <div className="cj">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1 — HERO */}
      <section className="cj-hero">
        <div className="absolute inset-0 z-0">
          <HeroCarousel
            slides={heroSlides}
            slideLabel={heroSlideLabels}
            previousLabel={th('previousSlide')}
            nextLabel={th('nextSlide')}
          />
        </div>
        <div className="cj-hero-scrim" aria-hidden />

        <div className="cj-wrap cj-hero-inner">
          <p className="cj-kicker">{t('hero.kicker')}</p>
          <h1 className="cj-display">{t('hero.title')}</h1>
          <p className="cj-sub">{t('hero.subtitle')}</p>
          <p className="cj-en-hero-lead">{t('hero.lead')}</p>
          <ul className="cj-en-pills">
            {pills.map((pill) => (
              <li key={pill} className="cj-en-pill">
                {pill}
              </li>
            ))}
          </ul>
          <div className="cj-actions">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-btn cj-btn-light"
            >
              {t('hero.primaryCta')} <span aria-hidden>→</span>
            </a>
            <Link href={`/${locale}/routes`} className="cj-btn cj-btn-ghost">
              {t('hero.secondaryCta')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2 — OUR PREMIUM VEHICLES */}
      <section id="vehicles" className="cj-pc-sec cj-pc-vehicles scroll-mt-16">
        <div className="cj-wrap">
          <div className="cj-pc-head">
            <div>
              <p className="cj-eyebrow">{t('vehicles.eyebrow')}</p>
              <h2 className="cj-display">{t('vehicles.title')}</h2>
            </div>
            <p className="cj-pc-side">{t('vehicles.subtitle')}</p>
          </div>

          <div className="cj-pc-vehicle-grid">
            {vehicles.map((v, i) => {
              const isStandard = i === 0;
              const tierCards = (isStandard ? tt.raw('standard.cards') : tt.raw('premium.cards')) as {
                vehicleClass?: string;
                name?: string;
                price: string;
              }[];
              return (
                <article key={v.name} className={`cj-pc-vehicle${isStandard ? ' cj-pc-vehicle--standard' : ''}`}>
                  {isStandard ? (
                    <div className="cj-pc-vehicle-media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/images/fleet-honda-civic.jpg" alt={t('vehicles.photoAltStandard')} />
                      <span className="cj-pc-vehicle-tag">{t('vehicles.photoTagStandard')}</span>
                    </div>
                  ) : (
                    <div className="cj-pc-vehicle-media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/images/fleet-cayenne-sichuan.jpg" alt={t('vehicles.photoAlt')} />
                      <span className="cj-pc-vehicle-tag">{t('vehicles.photoTag')}</span>
                    </div>
                  )}
                  <p className="tier-tag">{isStandard ? tt('standard.badge') : tt('premium.badge')}</p>
                  <h3>{v.name}</h3>
                  <p className="model">{v.model}</p>
                  <p className="price">{v.price}</p>
                  <ul className="cj-pc-vehicle-rates">
                    {tierCards.map((card) => (
                      <li key={card.vehicleClass ?? card.name}>
                        <span>{card.vehicleClass ?? card.name}</span>
                        <strong>{card.price}</strong>
                      </li>
                    ))}
                  </ul>
                  <p className="suitable">{v.suitable}</p>
                </article>
              );
            })}
          </div>
          <p className="cj-pc-vehicle-note">{t('vehicles.note')}</p>
          <div className="cj-pc-btn-row">
            <Link
              href={`/${locale}/routes/${charterRoute.slug}#tiers`}
              className="cj-pc-r-link"
            >
              {t('vehicles.cta')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3 — WHAT'S INCLUDED */}
      <section id="included" className="cj-pc-sec cj-pc-sec--paper scroll-mt-16">
        <div className="cj-wrap">
          <div className="cj-pc-head">
            <div>
              <p className="cj-eyebrow">{t('included.eyebrow')}</p>
              <h2 className="cj-display">{t('included.title')}</h2>
            </div>
          </div>

          <div className="cj-pc-allowance">
            <span className="k">{t('included.allowanceLabel')}</span>
            <span className="v">{t('included.allowance')}</span>
          </div>

          <ul className="cj-pc-included-list">
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="cj-pc-note">{t('included.note')}</p>
        </div>
      </section>

      {/* 4 — WHY CHOOSE CHENGDU JOURNEYS */}
      <section id="why" className="cj-pc-sec scroll-mt-16">
        <div className="cj-wrap">
          <div className="cj-pc-head">
            <div>
              <p className="cj-eyebrow">{t('why.eyebrow')}</p>
              <h2 className="cj-display">{t('why.title')}</h2>
            </div>
          </div>
          <div className="cj-pc-why-grid">
            {whyItems.map((item, i) => (
              <article key={item.title} className="cj-pc-why-item">
                <span className="num" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="cj-pc-guide-note">{t('why.guideNote')}</p>
        </div>
      </section>

      {/* 5 — POPULAR ROUTES FROM CHENGDU (links only, no duplicate pages) */}
      <section id="popular-routes" className="cj-pc-sec cj-pc-sec--cream scroll-mt-16">
        <div className="cj-wrap">
          <div className="cj-pc-head">
            <div>
              <p className="cj-eyebrow">{t('routes.eyebrow')}</p>
              <h2 className="cj-display">{t('routes.title')}</h2>
            </div>
            <p className="cj-pc-side">{t('routes.subtitle')}</p>
          </div>
          <div className="cj-pc-route-grid">
            {routes.map((route) => (
              <Link key={route.name} href={`/${locale}${route.href}`} className="cj-pc-route">
                <span className="tag">{route.tag}</span>
                <h3>{route.name}</h3>
                <span className="go" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </div>
          <p className="cj-pc-note">{t('routes.note')}</p>
        </div>
      </section>

      {/* 6 — PRIVATE TOURS (value-added complete itineraries) */}
      <section id="private-tours" className="cj-pc-sec cj-pc-sec--paper scroll-mt-16">
        <div className="cj-wrap cj-pc-split">
          <div>
            <p className="cj-eyebrow">{t('privateTours.eyebrow')}</p>
            <h2 className="cj-display">{t('privateTours.title')}</h2>
            <p>{t('privateTours.text')}</p>
            <div className="cj-pc-btn-row">
              <Link href={`/${locale}/routes`} className="cj-btn cj-btn-dark">
                {t('privateTours.cta')} <span aria-hidden>→</span>
              </Link>
              <Link href={`/${locale}/routes/${charterRoute.slug}`} className="cj-pc-r-link">
                {t('privateTours.carCta')} <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <div className="cj-pc-contrast">{t('privateTours.contrast')}</div>
        </div>
      </section>

      {/* 7 — SMALL GROUPS (concise independent supplement) */}
      <section id="small-groups" className="cj-pc-sec cj-pc-sec--cream scroll-mt-16">
        <div className="cj-wrap cj-pc-small">
          <div>
            <p className="cj-eyebrow">{t('smallGroupTours.eyebrow')}</p>
            <h2 className="cj-display">{t('smallGroupTours.title')}</h2>
            <p>{t('smallGroupTours.text')}</p>
          </div>
          <div className="cj-pc-btn-row">
            <Link href={`/${locale}/small-groups`} className="cj-btn cj-btn-outline">
              {t('smallGroupTours.cta')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8 — FAQ */}
      <section id="faq" className="cj-pc-sec scroll-mt-16" style={{ background: 'var(--paper)' }}>
        <div className="cj-wrap">
          <div className="cj-pc-head">
            <div>
              <p className="cj-eyebrow">{tf('label')}</p>
              <h2 className="cj-display">{tf('title')}</h2>
            </div>
          </div>
          <dl className="cj-pc-faq">
            {faqItems.map((item) => (
              <details key={item.q}>
                <summary>
                  <dt>
                    <span>{item.q}</span>
                  </dt>
                  <i aria-hidden>+</i>
                </summary>
                <dd>{item.a}</dd>
              </details>
            ))}
          </dl>
        </div>
      </section>

      {/* 9 — FINAL CTA */}
      <section id="contact" className="cj-pc-sec cj-pc-final">
        <div className="cj-wrap">
          <p className="cj-eyebrow">{t('finalCta.eyebrow')}</p>
          <h2 className="cj-display">{t('finalCta.title')}</h2>
          <p>{t('finalCta.text')}</p>
          <div className="row">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-btn cj-btn-light"
            >
              {t('finalCta.primary')} <span aria-hidden>→</span>
            </a>
            <Link href={`/${locale}/booking`} className="cj-btn cj-btn-outline">
              {t('finalCta.secondary')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
