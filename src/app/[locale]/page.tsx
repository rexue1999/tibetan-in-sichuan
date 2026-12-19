import { getTranslations, setRequestLocale } from 'next-intl/server';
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
import { SITE_URL, ogLocale, alternateOgLocales, buildLocalizedAlternates } from '../../lib/seo';
import { guides } from '../../content/guides';
import { publishedReviews, reviewText } from '../../content/reviews';
import { routes, itineraryRoutes, charterRoute } from '../../content/routes';
import CharterBand from './charter-band';
import CharterStrip from './charter-strip';
import EnglishHome from './english-home';
import '../home.css';

/**
 * Hero carousel frames, in order. Only the image paths live here; the captions
 * are translated, so they are filled in per locale below.
 *
 * The crop is baked into the files, not left to the browser. Four of the five
 * sources are 4:3, so exporting the whole frame and letting `object-fit: cover`
 * trim it in the browser would ship three-quarters of a picture for pixels no
 * visitor will ever see — about 2.4MB across five files. The exported JPEGs are
 * already 16:9, cropped at the anchor chosen in `export-hero-frames.py`.
 */
const HERO_FRAMES = [
  { src: '/images/hero-genie.jpg' },
  { src: '/images/hero-gongga.jpg' },
  { src: '/images/hero-ya318.jpg' },
  { src: '/images/hero-batang.jpg' },
  { src: '/images/hero-potala.jpg' },
] as const;

/** Most recent three reviews, newest first. Empty until reviews are added. */
const homeReviews = publishedReviews.slice(0, 3);

/** Three guides to surface on the homepage. */
const homeGuides = guides.slice(0, 3);

/** Review rows store the route slug; the copy lives under `routes.<key>`. */
const routeKeyBySlug: Record<string, string> = Object.fromEntries(
  routes.map((r) => [r.slug, r.key])
);

/** The gallery, with its caption key in `gallery.captionN`. */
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

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({ locale, namespace: 'hero' });
  const tp = await getTranslations({ locale, namespace: 'seoPages' });

  const isEn = locale === 'en';
  const title = tp('homeTitle');
  const description = tp('homeDesc');
  const ogTitle = isEn ? tp('homeOgTitle') : title;
  const ogDescription = isEn ? tp('homeOgDesc') : description;
  const ogAlt = isEn
    ? tp('homeOgAlt')
    : 'Chengdu Journeys — small-group trips and private cars from Chengdu into Western Sichuan';

  /*
    The homepage previously shipped without og:image / og:locale and without a
    Twitter card, because this object replaced the layout's defaults and only
    filled three fields. Shared links rendered as a bare text card. Everything
    the layout sets is now mirrored here, with the same 1200×630 brand image
    every other page uses (/images/og-image.png).
  */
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

  // English homepage carries the Private Car & Driver positioning. The other
  // locales keep the original homepage implementation below, untouched.
  if (locale === 'en') {
    return <EnglishHome locale={locale} />;
  }

  const t = await getTranslations({ locale, namespace: 'hero' });
  const tr = await getTranslations({ locale, namespace: 'routes' });
  const tg = await getTranslations({ locale, namespace: 'gallery' });
  const tv = await getTranslations({ locale, namespace: 'videos' });
  const tc = await getTranslations({ locale, namespace: 'cta' });
  const tu = await getTranslations({ locale, namespace: 'upsell' });
  const tf = await getTranslations({ locale, namespace: 'faq' });
  const trv = await getTranslations({ locale, namespace: 'reviews' });
  const tgi = await getTranslations({ locale, namespace: 'guideIndex' });
  const tgd = await getTranslations({ locale, namespace: 'guides' });

  /*
    Pair each frame with its translated place name, and pre-render the "slide N
    of M" strings here rather than passing a formatting function down.

    A function cannot cross the server/client boundary: the carousel is a
    client component, so `label={(n, total) => t('slideOf', {n, total})}` fails
    at request time with "Functions cannot be passed directly to Client
    Components" — and the build is perfectly happy beforehand.
  */
  const heroSlides: HeroSlide[] = HERO_FRAMES.map((f, i) => ({
    src: f.src,
    caption: t(`photo${i + 1}` as any),
  }));
  const heroSlideLabels = HERO_FRAMES.map((_f, i) =>
    t('slideOf', { n: i + 1, total: HERO_FRAMES.length })
  );

  // Site-wide FAQPage schema. Kept here (not in layout.tsx) because these
  // questions are only rendered on this page — FAQ markup must describe
  // content the user can actually see.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ([1, 2, 3, 4, 5, 6, 7] as const).map((i) => ({
      '@type': 'Question',
      name: tf(`q${i}` as any),
      acceptedAnswer: {
        '@type': 'Answer',
        text: tf(`a${i}` as any),
      },
    })),
  };

  return (
    <div className="cj">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ==============================
          HERO
          ==============================
          The copy used to sit on a 94%-opaque beige panel that covered the left
          62% of the frame. That panel existed for one reason: #3A3A3A body text
          cannot hold 4.5:1 over five different photographs, and two rounds of
          darkening the pictures did not fix it.

          This version moves the type instead. The headline is white and sits at
          the foot of the image, where the photographs are already dark
          (foreground, trees, road), on a scrim that goes to 74% at the bottom
          edge. Nothing is asked of the middle of the frame, so the picture can
          stay bright — which is the whole difference between a travel site and
          a form.

          The carousel keeps its own scrim and caption; `cj-hero-scrim` is a
          second layer so the type stays legible when a bright frame (Potala at
          midday) comes round.
      */}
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
          <div className="cj-actions">
            <Link href={`/${locale}/routes`} className="cj-btn cj-btn-light">
              {t('cta')} <span aria-hidden>→</span>
            </Link>
            {/*
              The charter sits in the hero rather than only further down: a
              fair share of guests arrive from WhatsApp already looking for a
              car by the day, and without a first-screen door they had to
              scroll past five argument sections to find it.
            */}
            <Link
              href={`/${locale}/routes/${charterRoute.slug}`}
              className="cj-btn cj-btn-ghost"
            >
              {t('privateCar')} <span aria-hidden>→</span>
            </Link>
            <Link href={`/${locale}#permit`} className="cj-btn cj-btn-ghost">
              {t('learnMore')}
            </Link>
          </div>
        </div>
      </section>

      {/* ==============================
          CHARTER STRIP
          ==============================
          One line directly under the hero: what the charter is, and the two
          ways in (WhatsApp, or the detail page). The full band with rates
          reappears at the top of the product section below.
      */}
      <CharterStrip locale={locale} />

      {/* ==============================
          THE ARGUMENT
          ==============================
          Order matters. First the map (the plateau is three cultures, and only
          one of them sits behind the permit), because without it "Tibet
          without the permit" reads as "not really Tibet" — the one suspicion
          that would kill this page. Then the objection (what the permit regime
          actually costs), then the answer (the same plateau, different rules),
          then desire (what is actually there), then the people. The product
          grid follows; by the time it arrives the reader already knows what
          they are buying.
      */}
      <ThreeRegionsSection locale={locale} />
      <PermitSection locale={locale} />
      <CompareSection locale={locale} />
      <LandSection locale={locale} />

      {/* ==============================
          FULL-BLEED BREATH
          ==============================
          Six sections of argument in a row is a wall. This is the one place on
          the page that asks nothing of the reader: a photograph at full width,
          a single line of coordinates. It also marks the turn from "why here"
          to "what you can book".
      */}
      <figure className="cj-fullband">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/home/band-meadow.jpg?v=1" alt="" loading="lazy" aria-hidden />
        <figcaption>
          {tg('caption5')} <em>— {tv('label')}</em>
        </figcaption>
      </figure>

      {/* ==============================
          CHARTER
          ==============================
          A service, not a fourth itinerary: per car, per day, no fixed route.
          It leads the product section rather than following the three cards,
          so the visitor looking for a car sees rates before the itineraries;
          the cards below are still the three planned routes. */}
      <CharterBand locale={locale} />

      {/* ==============================
          PRODUCT TIERS
          ============================== */}
      <section id="trips" className="cj-sec">
        <div className="cj-wrap">
          <div className="cj-head">
            <div>
              <p className="cj-eyebrow">{tr('subtitle')}</p>
              <h2 className="cj-display">{tr('title')}</h2>
            </div>
          </div>
          <div className="cj-routes">
            {itineraryRoutes.map((route) => (
              <RouteCard key={route.slug} route={route} locale={locale} tr={tr} />
            ))}
          </div>
          <div className="text-center mt-14">
            <Link href={`/${locale}/routes`} className="cj-btn cj-btn-dark">
              {tr('ctaAll')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ==============================
          WHO TAKES YOU
          ============================== */}
      <WhoSection locale={locale} />

      {/* ==============================
          GALLERY
          ==============================
          A scrollable strip instead of a 13-tile grid. The grid was four rows
          tall and pushed everything below it out of reach on a phone; a strip
          is one row at every width, snaps, and holds all thirteen frames. The
          captions stay — they are the only place on the page that names these
          places.
      */}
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

      {/* ==============================
          REVIEWS STRIP
          Renders only once at least one real review is published.
          ============================== */}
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
                  {/*
                    The screenshot of the original message. It is the difference
                    between "trust us" and "here is the chat", and the files were
                    already in the repo for the reviews page — the homepage was
                    simply showing five gold stars instead.
                  */}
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

      {/* ==============================
          GUIDES TEASER
          Drives internal links to the guide hub, which is where most
          long-tail search traffic lands.
          ============================== */}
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

      {/* ==============================
          FAQ
          ============================== */}
      <section id="faq" className="cj-sec" style={{ background: 'var(--paper)' }}>
        <div className="cj-wrap">
          <div className="cj-head">
            <div>
              <p className="cj-eyebrow">{tf('label')}</p>
              <h2 className="cj-display">{tf('title')}</h2>
            </div>
          </div>
          <dl className="cj-faq">
            {([1, 2, 3, 4, 5, 6, 7] as const).map((i) => (
              <details key={i}>
                <summary>
                  <dt>
                    <span>{tf(`q${i}` as any)}</span>
                  </dt>
                  <i aria-hidden>+</i>
                </summary>
                <dd>{tf(`a${i}` as any)}</dd>
              </details>
            ))}
          </dl>
        </div>
      </section>

      {/* ==============================
          CTA CONVERSION
          ============================== */}
      <section id="contact" className="cj-cta">
        <div className="cj-wrap">
          <p className="cj-eyebrow justify-center" style={{ justifyContent: 'center' }}>
            {tc('label')}
          </p>
          <h2 className="cj-display mt-6">{tc('title')}</h2>
          <p>{tc('text')}</p>
          <div className="row">
            <Link href={`/${locale}/booking`} className="cj-btn cj-btn-dark">
              {tc('book')} <span aria-hidden>→</span>
            </Link>
            <Link href={`/${locale}/routes`} className="cj-btn cj-btn-outline">
              {t('cta')}
            </Link>
          </div>
          <p className="text-xs leading-relaxed text-[#8a8175] mt-10 mx-auto max-w-xl">
            {tu('text')}
          </p>
        </div>
      </section>
    </div>
  );
}
