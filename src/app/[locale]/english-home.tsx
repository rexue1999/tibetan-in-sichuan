import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import RouteCard from './route-card';
import HeroCarousel, { type HeroSlide } from './hero-carousel';
import {
  ThreeRegionsSection,
  PermitSection,
  CompareSection,
  LandSection,
  WhoSection,
} from './reposition-sections';
import {
  EnglishPriceBand,
  EnglishServiceEntries,
  EnglishWhy,
  EnglishReferenceRoutes,
  EnglishFinalCta,
} from './private-car-sections';
import { guides } from '../../content/guides';
import { publishedReviews, reviewText } from '../../content/reviews';
import { routes, itineraryRoutes, charterRoute } from '../../content/routes';
import { whatsappLink, WA_INQUIRY } from '../../content/company';
import '../english-private-car.css';

/**
 * English homepage — Private Car & Driver from Chengdu.
 *
 * Rendered only when `locale === 'en'` (see `page.tsx`). The zh/es/th
 * homepages keep the original homepage implementation and copy untouched.
 * Lower-page argument sections (Three Tibets, Permit, Compare, Land), team,
 * gallery, reviews, guides and their anchor ids are reused as-is.
 */

const HERO_FRAMES = [
  { src: '/images/hero-genie.jpg' },
  { src: '/images/hero-gongga.jpg' },
  { src: '/images/hero-ya318.jpg' },
  { src: '/images/hero-batang.jpg' },
  { src: '/images/hero-potala.jpg' },
] as const;

const homeReviews = publishedReviews.slice(0, 3);
const homeGuides = guides.slice(0, 3);

const routeKeyBySlug: Record<string, string> = Object.fromEntries(
  routes.map((r) => [r.slug, r.key])
);

const GALLERY = [
  { src: '/images/litang.jpg?v=2', key: 'caption1' },
  { src: '/images/gongga.jpg?v=2', key: 'caption2' },
  { src: '/images/tagong.jpg?v=2', key: 'caption3' },
  { src: '/images/serda.jpg', key: 'caption4' },
  { src: '/images/grassland.jpg', key: 'caption5' },
  { src: '/images/lakes.jpg', key: 'caption6' },
  { src: '/images/yading.jpg', key: 'caption7' },
  { src: '/images/danba.jpg', key: 'caption8' },
  { src: '/images/muya.jpg', key: 'caption9' },
  { src: '/images/erhai-cangshan.jpg?v=1', key: 'caption10' },
  { src: '/images/meili-sunrise.jpg?v=1', key: 'caption11' },
  { src: '/images/potala-panorama.jpg?v=1', key: 'caption12' },
  { src: '/images/lugu-lake.jpg?v=1', key: 'caption13' },
] as const;

const VIDEOS = [
  { src: '/videos/horses.mp4', position: 'center 65%' },
  { src: '/videos/marmot.mp4', position: 'center 60%' },
  { src: '/videos/peaks.mp4', position: 'center 50%' },
] as const;

type FaqItem = { q: string; a: string };

const charterSlug = charterRoute.slug;

function whatsappHref(key: 'privateCharter' | 'dayTrip' | 'westernSichuan' | 'custom') {
  return whatsappLink(WA_INQUIRY[key]);
}

export default async function EnglishHome({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'hero' });
  const tpc = await getTranslations({ locale, namespace: 'privateCarHome' });
  const tr = await getTranslations({ locale, namespace: 'routes' });
  const tg = await getTranslations({ locale, namespace: 'gallery' });
  const tv = await getTranslations({ locale, namespace: 'videos' });
  const trv = await getTranslations({ locale, namespace: 'reviews' });
  const tgi = await getTranslations({ locale, namespace: 'guideIndex' });
  const tgd = await getTranslations({ locale, namespace: 'guides' });
  const tf = await getTranslations({ locale, namespace: 'privateCarFaq' });

  const heroSlides: HeroSlide[] = HERO_FRAMES.map((f, i) => ({
    src: f.src,
    caption: t(`photo${i + 1}` as any),
  }));
  const heroSlideLabels = HERO_FRAMES.map((_f, i) =>
    t('slideOf', { n: i + 1, total: HERO_FRAMES.length })
  );
  const pills = (t.raw('pills') as string[]) ?? [];

  // Shared FAQ source: `privateCarFaq.byId` holds one wording per question.
  // The homepage renders `homeOrder`; the Private Charter page renders
  // `charterOrder` from the same answers, so the two can never drift apart.
  const faqById = (tf.raw('byId') as Record<string, FaqItem>) ?? {};
  const faqOrder = (tf.raw('homeOrder') as string[]) ?? [];
  const faqItems = faqOrder.map((id) => faqById[id]).filter(Boolean);

  // FAQPage markup describes the same questions rendered below, so the two
  // can never drift apart. Other locales use the original 7-question schema.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div className="cj">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* HERO — Private Car & Driver leads the page */}
      <section className="cj-hero">
        <div className="absolute inset-0 z-0">
          <HeroCarousel
            slides={heroSlides}
            slideLabel={heroSlideLabels}
            previousLabel={t('previousSlide')}
            nextLabel={t('nextSlide')}
          />
        </div>
        <div className="cj-hero-scrim" aria-hidden />

        <div className="cj-wrap cj-hero-inner">
          <p className="cj-kicker">{t('kicker')}</p>
          <h1 className="cj-display">
            {t.rich('title', {
              em: (chunks) => <em>{chunks}</em>,
            }) ?? t('title')}
          </h1>
          <p className="cj-sub">{t('subtitle')}</p>
          <p className="cj-en-hero-lead">{t('lead')}</p>
          <ul className="cj-en-pills">
            {pills.map((pill) => (
              <li key={pill} className="cj-en-pill">
                {pill}
              </li>
            ))}
          </ul>
          <div className="cj-actions">
            <a
              href={whatsappHref('privateCharter')}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-btn cj-btn-light"
            >
              {t('primaryCta')} <span aria-hidden>→</span>
            </a>
            <Link
              href={`/${locale}/routes/${charterSlug}`}
              className="cj-btn cj-btn-ghost"
            >
              {t('secondaryCta')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <EnglishPriceBand locale={locale} />
      <EnglishServiceEntries locale={locale} />
      <EnglishWhy locale={locale} />
      <EnglishReferenceRoutes locale={locale} />

      {/* PRESERVED NARRATIVE — Three Tibets, permit, compare, land */}
      <ThreeRegionsSection locale={locale} />
      <PermitSection locale={locale} />
      <CompareSection locale={locale} />
      <LandSection locale={locale} />

      {/* FULL-BLEED BREATH */}
      <figure className="cj-fullband">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/home/band-meadow.jpg?v=1" alt="" loading="lazy" aria-hidden />
        <figcaption>
          {tg('caption5')} <em>— {tv('label')}</em>
        </figcaption>
      </figure>

      {/* SMALL-GROUP & SPECIAL EXPERIENCES — separate from Private Car & Driver */}
      <section id="trips" className="cj-sec scroll-mt-16" style={{ background: 'var(--paper)' }}>
        <div className="cj-wrap">
          <div className="cj-head">
            <div>
              <p className="cj-eyebrow">{tpc('smallGroup.eyebrow')}</p>
              <h2 className="cj-display">{tpc('smallGroup.title')}</h2>
            </div>
            <p className="cj-side">{tpc('smallGroup.subtitle')}</p>
          </div>
          <p className="cj-en-group-note">{tpc('smallGroup.note')}</p>
          <div className="cj-routes">
            {itineraryRoutes.map((route) => (
              <RouteCard key={route.slug} route={route} locale={locale} tr={tr} />
            ))}
          </div>
          <div className="text-center mt-14">
            <Link href={`/${locale}/routes`} className="cj-btn cj-btn-dark">
              {tpc('smallGroup.cta')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <WhoSection locale={locale} />

      {/* GALLERY */}
      <section id="gallery" className="cj-sec">
        <div className="cj-wrap">
          <div className="cj-head">
            <div>
              <p className="cj-eyebrow">{tg('label')}</p>
              <h2 className="cj-display">{tg('title')}</h2>
            </div>
          </div>
        </div>
        <div className="cj-wrap">
          <div className="cj-strip">
            {GALLERY.map((g) => (
              <div key={g.src} className="cj-tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={tg(g.key as any)} loading="lazy" />
                <span>{tg(g.key as any)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cj-wrap mt-16">
          <p className="cj-eyebrow">{tv('label')}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px] mt-6">
            {VIDEOS.map((v) => (
              <video
                key={v.src}
                className="w-full h-[260px] object-cover rounded-lg"
                style={{ objectPosition: v.position }}
                src={v.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      {homeReviews.length > 0 && (
        <section id="reviews" className="cj-sec" style={{ background: 'var(--paper)' }}>
          <div className="cj-wrap">
            <div className="cj-head">
              <div>
                <p className="cj-eyebrow">{trv('label')}</p>
                <h2 className="cj-display">{trv('homeTitle')}</h2>
              </div>
            </div>
            <div
              className="cj-reviews"
              style={{ ['--n' as string]: Math.min(homeReviews.length, 3) } as React.CSSProperties}
            >
              {homeReviews.map((r) => (
                <blockquote key={r.id} className="cj-review">
                  <div className="qmeta">{trv('verified')}</div>
                  <p className="text-[16.5px] leading-[1.7]">{reviewText(r, locale)}</p>
                  {r.images?.[0] && (
                    <figure className="evidence">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.images[0].src} alt={r.images[0].alt} loading="lazy" />
                    </figure>
                  )}
                  <div className="who">
                    <div className="mono">
                      {r.name
                        .split(' ')
                        .map((w) => w[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <div>
                      <div className="n">{r.name}</div>
                      <div className="m">
                        {r.country}
                        {r.route && routeKeyBySlug[r.route]
                          ? ` · ${tr(`${routeKeyBySlug[r.route]}.name` as any)}`
                          : ''}
                      </div>
                    </div>
                  </div>
                </blockquote>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href={`/${locale}/reviews`} className="cj-btn cj-btn-outline">
                {trv('readMore')} <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* GUIDES */}
      <section id="guides" className="cj-sec">
        <div className="cj-wrap">
          <div className="cj-head">
            <div>
              <p className="cj-eyebrow">{tgi('label')}</p>
              <h2 className="cj-display">{tgi('title')}</h2>
            </div>
          </div>
          <div className="cj-guides">
            {homeGuides.map((g) => (
              <Link key={g.slug} href={`/${locale}/guides/${g.slug}`} className="cj-guide group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.image} alt={tgd(`${g.slug}.title` as any)} loading="lazy" />
                <h3 className="group-hover:text-[#8C3B2E] transition-colors">
                  {tgd(`${g.slug}.title` as any)}
                </h3>
                <p>{tgd(`${g.slug}.excerpt` as any)}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href={`/${locale}/guides`} className="cj-btn cj-btn-outline">
              {tgi('back')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ — rendered list and JSON-LD share the same source */}
      <section id="faq" className="cj-sec" style={{ background: 'var(--paper)' }}>
        <div className="cj-wrap">
          <div className="cj-head">
            <div>
              <p className="cj-eyebrow">{tf('label')}</p>
              <h2 className="cj-display">{tf('title')}</h2>
            </div>
          </div>
          <dl className="cj-faq">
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

      <EnglishFinalCta locale={locale} />
    </div>
  );
}
