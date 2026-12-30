import { getTranslations, getMessages, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ItinerarySection from './itinerary-section';
import PrivateTourDetail from './private-tour-detail';
import EnglishPrivateCharter from '../../english-private-charter';
import { locales } from '../../../../i18n';
import {
  SITE_URL,
  buildLocalizedAlternates,
  ogImageFor,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
} from '../../../../lib/seo';
import { whatsappLink, WA_INQUIRY } from '../../../../content/company';
import { routes, itineraryRoutes, getRoute } from '../../../../content/routes';

/** Prerender every route page for every locale at build time. */
export function generateStaticParams() {
  return locales.flatMap((locale) => routes.map((route) => ({ locale, slug: route.slug })));
}

/** Unknown slugs are a real 404, never an on-demand render. */
export const dynamicParams = false;

type RouteLabels = {
  duration: string;
  meeting: string;
  time: string;
  price: string;
  itinerary: string;
  highlights: string;
  bookTrip: string;
  askWA: string;
  back: string;
  day: string;
  stay: string;
  dayLabel: string;
  included: string;
  includedTitle: string;
  excludedTitle: string;
  faq: string;
  groupSize: string;
  hotel: string;
  cancellation: string;
  relatedEyebrow: string;
  relatedTitle: string;
  relatedCta: string;
};

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  setRequestLocale(locale);
  const route = getRoute(slug);
  if (!route) return { title: 'Not Found' };

  const tr = await getTranslations({ locale, namespace: 'routes' });
  const messages = await getMessages({ locale });
  const routeData = ((messages as any).routes?.[route.key] ?? {}) as Record<string, unknown>;
  // Named private tours keep their copy in the `privateTours` namespace only,
  // so read name/tagline/duration from there first and fall back to `routes`.
  const privateCopy = route.kind === 'private-tour'
    ? (((messages as any).privateTours?.[route.key] ?? {}) as Record<string, unknown>)
    : null;
  const name = (privateCopy?.name as string | undefined) ?? tr(`${route.key}.name` as any);
  const tagline = (privateCopy?.tagline as string | undefined) ?? tr(`${route.key}.tagline` as any);
  const duration = (privateCopy?.duration as string | undefined) ?? tr(`${route.key}.duration` as any);

  // The default title is `name | tagline - Chengdu Journeys`, which is the
  // product's own voice but reads badly in a result snippet ("One car, one
  // English-speaking driver, your route"). The charter overrides both title
  // and description from messages with the words visitors actually search
  // for — private car / private driver / English-speaking — the same way its
  // price section overrides `priceHead`.
  const seoTitle = routeData.seoTitle as string | undefined;
  const seoDesc = routeData.seoDesc as string | undefined;
  const description =
    (privateCopy?.seoDesc as string | undefined) ??
    seoDesc ??
    tr(`${route.key}.description` as any);

  const title =
    (privateCopy?.seoTitle as string | undefined) ??
    seoTitle ??
    `${name} | ${tagline} - Chengdu Journeys`;

  const path = `/routes/${slug}`;
  const ogImage = ogImageFor(route.image);

  return {
    title,
    description,
    // The English metadata keeps the confirmed "Private Car & Driver" naming.
    // Other locales do not emit the English keyword list.
    ...(locale === 'en'
      ? {
          keywords: route.keywords.map((k) => {
            if (k === 'Chengdu private car hire') return 'Chengdu private car and driver';
            if (k === 'Chengdu charter van English driver') return 'Chengdu private van with English-speaking driver';
            return k;
          }),
        }
      : {}),
    alternates: buildLocalizedAlternates(locale, path),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}${path}`,
      siteName: 'Chengdu Journeys',
      locale: locale === 'zh' ? 'zh_CN' : locale === 'es' ? 'es_ES' : locale === 'th' ? 'th_TH' : 'en_US',
      type: 'article',
      images: [{ url: ogImage, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    other: {
      'tour:duration': duration,
    },
  };
}

export default async function RouteDetail({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  setRequestLocale(locale);
  const route = getRoute(slug);
  if (!route) notFound();

  const tr = await getTranslations({ locale, namespace: 'routes' });

  // Named private tours are quoted on request: no published package price, no
  // fixed departure, no AggregateRating or Review. BreadcrumbList + TouristTrip
  // describe the itinerary that is actually shown on the page.
  if (route.kind === 'private-tour') {
    const messages = await getMessages({ locale });
    const copy = ((messages as any).privateTours?.[route.key] ?? {}) as {
      name?: string;
      description?: string;
      itinerary?: { label: string; title: string }[];
    };
    // The breadcrumb points at the duration group this product belongs to.
    const groupCategoryKey: Record<string, string> = {
      'one-day': 'oneDay',
      'two-day': 'twoDay',
      'two-three-day': 'twoThreeDay',
      'three-four-day': 'threeFourDay',
      'four-plus-day': 'fourPlusDay',
    };
    const tri = await getTranslations({ locale, namespace: 'routesIndexEn' });
    const groupId = route.group ?? 'one-day';
    const category = {
      name: tri(`categories.${groupCategoryKey[groupId]}.title` as any),
      href: `/routes#${groupId}`,
    };
    const breadcrumbJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: tr('labels.home' as any), item: `${SITE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: tr('labels.privateTours' as any), item: `${SITE_URL}/${locale}/routes` },
        { '@type': 'ListItem', position: 3, name: category.name, item: `${SITE_URL}/${locale}${category.href}` },
        { '@type': 'ListItem', position: 4, name: copy.name ?? '', item: `${SITE_URL}/${locale}/routes/${slug}` },
      ],
    };
    const touristTripJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: copy.name ?? '',
      description: copy.description ?? '',
      url: `${SITE_URL}/${locale}/routes/${slug}`,
      image: `${SITE_URL}${route.image.split('?')[0]}`,
      inLanguage: locale,
      ...(copy.itinerary?.length
        ? {
            itinerary: {
              '@type': 'ItemList',
              itemListElement: copy.itinerary.map((stop, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: `${stop.label}: ${stop.title}`,
              })),
            },
          }
        : {}),
    };
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(touristTripJsonLd) }}
        />
        <PrivateTourDetail locale={locale} route={route} />
      </>
    );
  }

  // Private Charter is a dedicated landing page for every locale. Handled
  // before the generic template reads route4 itinerary/FAQ fields, which are
  // no longer present in the locale files.
  if (route.kind === 'charter') {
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
        {
          '@type': 'ListItem',
          position: 3,
          name: tr(`${route.key}.name` as any),
          item: `${SITE_URL}/${locale}/routes/${slug}`,
        },
      ],
    };
    return <EnglishPrivateCharter locale={locale} breadcrumbJsonLd={breadcrumbJsonLd} />;
  }

  const tu = await getTranslations({ locale, namespace: 'upsell' });
  const messages = await getMessages({ locale });

  // The prefilled WhatsApp text is English in every locale, so take the route
  // name from the English messages rather than the reader's locale — a thread
  // that opens with "the Tibetan Walking Tour" is clearer to the one handling
  // it than one that opens with the Chinese or Thai name.
  const trEn = await getTranslations({ locale: 'en', namespace: 'routes' });
  const waRouteName = trEn(`${route.key}.name` as any);
  const askWaHref = whatsappLink(WA_INQUIRY.route(waRouteName));

  const routeData = (messages as any).routes?.[route.key] || {};
  const pricing = routeData.pricing as string | undefined;
  const meetingPoint = routeData.meetingPoint as string | undefined;
  const meetingTime = routeData.meetingTime as string | undefined;
  const itinerary = routeData.itinerary;
  const itineraries = routeData.itineraries;

  // Highlights, includes/excludes and FAQ live in messages so they stay
  // translatable. `raw` is used because these are arrays, not flat strings.
  const highlightList = (tr.raw(`${route.key}.highlights`) as unknown as string[]) ?? [];
  const includes = (tr.raw(`${route.key}.includes`) as unknown as string[]) ?? [];
  const excludes = (tr.raw(`${route.key}.excludes`) as unknown as string[]) ?? [];
  const faq = (tr.raw(`${route.key}.faq`) as unknown as { q: string; a: string }[]) ?? [];

  // Booking-facts: group size, accommodation standard and refund policy.
  const groupSize = tr(`${route.key}.groupSize` as any);
  const hotelStandard = tr(`${route.key}.hotelStandard` as any);
  const cancellation = (tr.raw(`${route.key}.cancellation`) as unknown as string[]) ?? [];
  const priceNote = tr(`${route.key}.priceNote` as any);

  // Per-product pricing. Routes that sell several durations (or several
  // group-size bands) list a labelled price per option, so a guest can
  // compare without reading a paragraph.
  type PriceTier = { label: string; price: string; note?: string; days?: string };
  const priceTiers = (tr.raw(`${route.key}.priceTiers`) as unknown as PriceTier[]) ?? [];
  const tierHead = tr('tierHead' as any);

  // A charter is priced per car-day, so "per person price" would be wrong on
  // its price table. Both headings can be overridden per product from messages
  // rather than branching on the slug here.
  const priceHead =
    (routeData.priceHead as string | undefined) ?? tierHead;
  const itineraryHead =
    (routeData.itineraryHead as string | undefined) ?? tr('labels.itinerary' as any);

  // Map day-count -> price so the itinerary tabs can show their own price.
  const pricesByDay: Record<string, string> = {};
  for (const tier of priceTiers) {
    if (tier.days) pricesByDay[tier.days] = tier.price;
  }

  // All UI labels live in `routes.labels` in the locale files, like every
  // other string on the site. This page used to carry its own four-language
  // label map inside the component — the one place in the app where copy was
  // not in messages, so changing a label meant editing source code.
  const labels: RouteLabels = {
    duration: tr('labels.duration' as any),
    meeting: tr('labels.meeting' as any),
    time: tr('labels.time' as any),
    price: tr('labels.price' as any),
    itinerary: tr('labels.itinerary' as any),
    highlights: tr('labels.highlights' as any),
    bookTrip: tr('labels.bookTrip' as any),
    askWA: tr('labels.askWA' as any),
    back: tr('labels.back' as any),
    day: tr('labels.day' as any),
    stay: tr('labels.stay' as any),
    dayLabel: tr('labels.dayLabel' as any),
    included: tr('labels.included' as any),
    includedTitle: tr('labels.includedTitle' as any),
    excludedTitle: tr('labels.excludedTitle' as any),
    faq: tr('labels.faq' as any),
    groupSize: tr('labels.groupSize' as any),
    hotel: tr('labels.hotel' as any),
    cancellation: tr('labels.cancellation' as any),
    relatedEyebrow: tr('labels.relatedEyebrow' as any),
    relatedTitle: tr('labels.relatedTitle' as any),
    relatedCta: tr('labels.relatedCta' as any),
  };

  const homeLabel = tr('labels.home' as any);
  const routeName = tr(`${route.key}.name` as any);

  // Small-group detail pages only cross-link to other small-group trips, never
  // to Private Tours or Private Car & Driver products.
  const relatedRoutes = itineraryRoutes.filter((r) => r.slug !== slug);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeLabel,
        item: `${SITE_URL}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: tr('labels.smallGroupTours' as any),
        item: `${SITE_URL}/${locale}/small-groups`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: routeName,
        item: `${SITE_URL}/${locale}/routes/${slug}`,
      },
    ],
  };

  // Per-route FAQ schema. This is what lets Google surface route-specific
  // Q&A in results, distinct from the site-wide homepage FAQ.
  const routeFaqJsonLd = faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null;

  return (
    <div className="min-h-screen pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {routeFaqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(routeFaqJsonLd) }}
        />
      )}
      {/* Hero image */}
      <div className="relative h-[50vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${route.image})` }}
        />
        <div className="absolute inset-0 bg-[#1F1F1F]/60" />
        {/*
          A flat 60% scrim is enough for a white headline but not for the
          tagline, which is a mid-tone red: against the bright stretch of road
          on the charter photo it sat at roughly 1.2:1. This ellipse darkens
          only the centre, where the text is, so the photograph keeps its
          edges without changing the tint of the whole frame.
        */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 78% at 50% 50%, rgba(31,31,31,0.62) 0%, rgba(31,31,31,0.34) 52%, rgba(31,31,31,0) 78%)',
          }}
        />
        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="text-center px-6">
            <h1 className="text-3xl md:text-5xl font-light tracking-[-0.5px] text-white mb-4">
              {tr(`${route.key}.name` as any)}
            </h1>
            <p
              className="text-[#E8A895] text-lg"
              style={{ textShadow: '0 1px 20px rgba(0, 0, 0, 0.6)' }}
            >
              {tr(`${route.key}.tagline` as any)}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Duration + Description */}
        <div className="mb-12">
          <p className="text-[10px] font-semibold tracking-[3px] uppercase text-[#8C3B2E] mb-4">
            {tr(`${route.key}.duration` as any)}
          </p>
          <p className="text-lg leading-relaxed text-stone-600">
            {tr(`${route.key}.description` as any)}
          </p>
        </div>

        {/* Meeting info + Pricing card */}
        {(meetingPoint || pricing) && (
          <div className="grid md:grid-cols-3 gap-4 mb-14 items-start">
            {meetingPoint && (
              <>
                <div className="bg-[#F5F2ED] rounded-sm p-5 border border-black/5">
                  <p className="text-[10px] font-semibold tracking-[2px] uppercase text-[#8C3B2E] mb-2">{labels.meeting}</p>
                  <p className="text-sm text-[#1F1F1F]">{meetingPoint}</p>
                </div>
                <div className="bg-[#F5F2ED] rounded-sm p-5 border border-black/5">
                  <p className="text-[10px] font-semibold tracking-[2px] uppercase text-[#8C3B2E] mb-2">{labels.time}</p>
                  <p className="text-sm text-[#1F1F1F]">{meetingTime}</p>
                </div>
              </>
            )}
            {pricing && (
              <div className={`bg-[#1F1F1F] rounded-sm p-5 ${meetingPoint ? '' : 'md:col-span-3'}`}>
                <p className="text-[10px] font-semibold tracking-[2px] uppercase text-white/50 mb-2">
                  {priceTiers.length > 1 ? priceHead : labels.price}
                </p>

                {priceTiers.length > 1 ? (
                  <>
                    {/* One row per sellable product, so the price you get is
                        the price beside the option you pick. */}
                    <ul className="divide-y divide-white/10">
                      {priceTiers.map((tier, i) => (
                        <li key={i} className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                          <span className="text-sm text-white/85 leading-snug">
                            {tier.label}
                            {tier.note && (
                              <span className="block text-[11px] text-white/55 mt-0.5 leading-snug">
                                {tier.note}
                              </span>
                            )}
                          </span>
                          <span className="text-base font-light text-white whitespace-nowrap shrink-0 tabular-nums">
                            {tier.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {priceNote && (
                      <p
                        className="text-[11px] leading-relaxed text-white/60 mt-3 pt-3 border-t border-white/10"
                        /* The price note sits in a 320px column. Chinese lets the
                           browser break between any two characters, so it split
                           "商务车" across lines; keep-all keeps breaks at
                           punctuation. Scoped to Chinese — Thai has no spaces at
                           all and would run past the edge of the card. */
                        style={locale === 'zh' ? { wordBreak: 'keep-all' } : undefined}
                      >
                        {priceNote}
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <p className="text-xl font-light text-white">{pricing}</p>
                    {priceNote && (
                      <p
                        className="text-[11px] leading-relaxed text-white/60 mt-3 pt-3 border-t border-white/10"
                        /* The price note sits in a 320px column. Chinese lets the
                           browser break between any two characters, so it split
                           "商务车" across lines; keep-all keeps breaks at
                           punctuation. Scoped to Chinese — Thai has no spaces at
                           all and would run past the edge of the card. */
                        style={locale === 'zh' ? { wordBreak: 'keep-all' } : undefined}
                      >
                        {priceNote}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* Booking facts: group size, accommodation, cancellation */}
        {(groupSize || hotelStandard || cancellation.length > 0) && (
          <div className="grid md:grid-cols-3 gap-4 mb-14 items-start">
            {groupSize && (
              <div className="bg-[#F5F2ED] rounded-sm p-5 border border-black/5">
                <p className="text-[10px] font-semibold tracking-[2px] uppercase text-[#8C3B2E] mb-2">
                  {labels.groupSize}
                </p>
                <p className="text-sm text-[#1F1F1F] leading-relaxed">{groupSize}</p>
              </div>
            )}
            {hotelStandard && (
              <div className="bg-[#F5F2ED] rounded-sm p-5 border border-black/5">
                <p className="text-[10px] font-semibold tracking-[2px] uppercase text-[#8C3B2E] mb-2">
                  {labels.hotel}
                </p>
                <p className="text-sm text-[#1F1F1F] leading-relaxed">{hotelStandard}</p>
              </div>
            )}
            {cancellation.length > 0 && (
              <div className="bg-[#F5F2ED] rounded-sm p-5 border border-black/5">
                <p className="text-[10px] font-semibold tracking-[2px] uppercase text-[#8C3B2E] mb-2">
                  {labels.cancellation}
                </p>
                <ul className="space-y-1.5">
                  {cancellation.map((line, i) => (
                    <li key={i} className="text-sm text-[#1F1F1F] leading-relaxed">{line}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Itinerary */}
        <ItinerarySection
          itinerary={itinerary}
          itineraries={itineraries}
          prices={pricesByDay}
          labels={{ ...labels, itinerary: itineraryHead }}
          locale={locale}
        />

        {/* Highlights */}
        {highlightList.length > 0 && (
          <div>
            <h2 className="text-xl font-medium text-[#1F1F1F] mb-6">{labels.highlights}</h2>
            <ul className="grid md:grid-cols-2 gap-4">
              {highlightList.map((h, i) => (
                <li key={i} className="flex items-center gap-3 text-stone-600 bg-[#F5F2ED] rounded-sm p-4 border border-black/5">
                  <span className="text-[#8C3B2E] text-sm">✦</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* What's included / not included */}
        {(includes.length > 0 || excludes.length > 0) && (
          <div className="mt-16">
            <h2 className="text-xl font-medium text-[#1F1F1F] mb-6">{labels.included}</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {includes.length > 0 && (
                <div className="bg-[#F5F2ED] rounded-sm p-6 border border-black/5">
                  <h3 className="text-[10px] font-semibold tracking-[2px] uppercase text-[#0F6E56] mb-4">
                    {labels.includedTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {includes.map((item, i) => (
                      <li key={i} className="flex gap-3 text-sm text-stone-600 leading-relaxed">
                        <span className="text-[#0F6E56] shrink-0 mt-[7px] block w-1 h-1 rounded-full bg-current" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {excludes.length > 0 && (
                <div className="bg-[#F5F2ED] rounded-sm p-6 border border-black/5">
                  <h3 className="text-[10px] font-semibold tracking-[2px] uppercase text-stone-400 mb-4">
                    {labels.excludedTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {excludes.map((item, i) => (
                      <li key={i} className="flex gap-3 text-sm text-stone-500 leading-relaxed">
                        <span className="text-stone-400 shrink-0 mt-[7px] block w-1 h-1 rounded-full bg-current" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Route FAQ */}
        {faq.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-medium text-[#1F1F1F] mb-6">{labels.faq}</h2>
            <div className="divide-y divide-black/5 border-t border-black/5">
              {faq.map((item, i) => (
                <details key={i} className="group py-5">
                  <summary className="flex items-start justify-between gap-6 cursor-pointer list-none">
                    <h3 className="text-sm font-medium leading-relaxed text-[#1F1F1F]">{item.q}</h3>
                    <span className="text-[#8C3B2E] text-lg leading-none transition-transform group-open:rotate-45 shrink-0">
                      +
                    </span>
                  </summary>
                  <p className="text-sm leading-[1.9] text-stone-500 mt-3 pr-10">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* Related Experiences — the other two small-group trips and the
            private charter, in the visitor's own language. Kept short so it
            adds contextual links without repeating the navigation. */}
        <aside
          className="mt-16 pt-12 border-t border-black/5"
          aria-labelledby="related-experiences-title"
        >
          <p className="text-[10px] font-semibold tracking-[3px] uppercase text-[#8C3B2E] mb-3">
            {labels.relatedEyebrow}
          </p>
          <h2
            id="related-experiences-title"
            className="text-xl font-medium text-[#1F1F1F] mb-6"
          >
            {labels.relatedTitle}
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {relatedRoutes.map((related) => (
              <Link
                key={related.slug}
                href={`/${locale}/routes/${related.slug}`}
                className="group flex flex-col bg-[#F5F2ED] rounded-sm p-5 border border-black/5 hover:border-[#8C3B2E]/40 transition-colors"
              >
                <span className="block text-[10px] font-semibold tracking-[2px] uppercase text-[#8C3B2E] mb-2">
                  {tr(`${related.key}.duration` as any)}
                </span>
                <span className="block text-base font-medium leading-snug text-[#1F1F1F] group-hover:text-[#8C3B2E] transition-colors">
                  {tr(`${related.key}.name` as any)}
                </span>
                <span className="mt-auto pt-4 text-[10px] font-semibold tracking-[2px] uppercase text-stone-500">
                  {labels.relatedCta} →
                </span>
              </Link>
            ))}
          </div>
        </aside>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-center gap-6">
          <div className="flex gap-4 flex-wrap justify-center">
            <Link
              href={`/${locale}/booking`}
              className="inline-flex items-center gap-2 bg-[#1F1F1F] text-[#E8E1D9] px-8 py-4 text-xs font-medium tracking-[2px] uppercase hover:bg-[#8C3B2E] transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#8C3B2E]/20"
            >
              {labels.bookTrip} →
            </Link>
            <a
              href={askWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#1F1F1F] text-[#1F1F1F] px-8 py-4 text-xs font-medium tracking-[2px] uppercase hover:bg-[#1F1F1F] hover:text-[#E8E1D9] transition-all"
            >
              {labels.askWA}
            </a>
          </div>
          {/* Back to the Small Groups business-line page. */}
          <Link
            href={`/${locale}/small-groups`}
            className="inline-flex items-center gap-1 text-xs font-semibold tracking-[2px] uppercase text-[#8C3B2E] hover:text-[#1F1F1F] transition-colors"
          >
            ← {tr('labels.smallGroupTours' as any)}
          </Link>
        </div>
      </div>

      {/* Upsell banner */}
      <div className="bg-[#1F1F1F] py-4 px-6 text-center">
        <p className="text-sm leading-relaxed text-white/60">
          {tu('text')}
        </p>
      </div>
    </div>
  );
}
