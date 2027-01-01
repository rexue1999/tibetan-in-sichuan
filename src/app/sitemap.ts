import { locales } from '../i18n';
import { SITE_URL } from '../lib/seo';
import { guidesForLocale } from '../content/guides';
import { publishedReviews } from '../content/reviews';
import { routes as allRoutes } from '../content/routes';
import {
  TRAVEL_GUIDE_ROOT,
  TRAVEL_GUIDE_UPDATED,
  listDestinations,
} from '../content/travel-guide';

/**
 * Content revision dates, per page type and locale.
 *
 * A lastmod should tell crawlers when the page actually changed. The dates
 * below come from the commit history, not from a single "bump everything"
 * constant:
 *
 *  - 2026-12-20  four-language refresh (6ffe8c1, 68e1ffb, 09571fb, 10aa259,
 *                c14efd3) rewrote copy across home, routes, charter, guides,
 *                about, permit, reviews and booking.
 *  - 2026-12-28  SEO Phase 2 implementation: home / routes hub metadata and
 *                hero (EN), charter page sections + FAQ (all locales), guide
 *                pages (planning module, all locales), booking link.
 *
 * Pages that did not change in a locale keep their older date instead of
 * inheriting a neighbour's timestamp.
 */
const HOME_UPDATED = '2026-12-29';

/** Charter page gained the Siguniang / Tagong sections in every locale. */
const CHARTER_UPDATED = '2026-12-28';

/** Small-group route pages: breadcrumb and Small Groups links updated on 2026-12-29. */
const ROUTE_UPDATED = '2026-12-29';

/** Private tours expanded to ten named itineraries with day-by-day detail pages. */
const PRIVATE_TOUR_UPDATED = '2026-12-30';

/** Navigation / IA integration: Private Tours hub + independent Small Group Tours. */
const IA_UPDATED = '2026-12-30';

/** Booking page gained the link to the charter page in every locale. */
const BOOKING_UPDATED = '2026-12-28';

const ABOUT_UPDATED = '2026-12-20';

/** /tibet-without-permit. */
const LANDING_UPDATED = '2026-12-20';

/**
 * Guides hub: only the Spanish CTA strings changed on 2026-12-20; the English
 * hub gained the three Phase 2 guides on 2026-12-28. The zh/th hubs were last
 * touched when the guides launched.
 */
const GUIDES_HUB_UPDATED: Record<string, string> = {
  en: '2026-12-28',
  es: '2026-12-20',
  zh: '2026-10-19',
  th: '2026-10-19',
};

/** Every guide page gained the contextual "Plan this trip" module. */
const GUIDE_UPDATED = '2026-12-28';

const REVIEWS_UPDATED = '2026-12-29';

export default function sitemap() {
  const entries: {
    url: string;
    lastModified: Date;
    changeFrequency: 'weekly' | 'monthly';
    priority: number;
  }[] = [];

  for (const locale of locales) {
    entries.push({
      url: `${SITE_URL}/${locale}`,
      lastModified: new Date(HOME_UPDATED),
      changeFrequency: 'weekly',
      priority: 1,
    });
    entries.push({
      url: `${SITE_URL}/${locale}/booking`,
      lastModified: new Date(BOOKING_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
    entries.push({
      url: `${SITE_URL}/${locale}/about`,
      lastModified: new Date(ABOUT_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.6,
    });

    // Routes hub + individual route pages.
    entries.push({
      url: `${SITE_URL}/${locale}/routes`,
      lastModified: new Date(IA_UPDATED),
      changeFrequency: 'weekly',
      priority: 0.85,
    });
    entries.push({
      url: `${SITE_URL}/${locale}/small-groups`,
      lastModified: new Date(IA_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.85,
    });

    // The positioning landing page. Priority sits just under the homepage
    // because it is the only URL here written to answer a search query rather
    // than to convert someone who already knows the brand.
    entries.push({
      url: `${SITE_URL}/${locale}/tibet-without-permit`,
      lastModified: new Date(LANDING_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.9,
    });
    for (const route of allRoutes) {
      entries.push({
        url: `${SITE_URL}/${locale}/routes/${route.slug}`,
        lastModified: new Date(
          route.kind === 'private-tour'
            ? PRIVATE_TOUR_UPDATED
            : route.kind === 'charter'
              ? CHARTER_UPDATED
              : ROUTE_UPDATED
        ),
        changeFrequency: 'monthly',
        priority: route.priority,
      });
    }

    // Guides hub + individual articles. These carry the long-tail search
    // traffic, so they get their own entries with a slightly higher priority
    // than generic pages.
    entries.push({
      url: `${SITE_URL}/${locale}/guides`,
      lastModified: new Date(GUIDES_HUB_UPDATED[locale] ?? '2026-10-19'),
      changeFrequency: 'weekly',
      priority: 0.8,
    });
    for (const guide of guidesForLocale(locale)) {
      entries.push({
        url: `${SITE_URL}/${locale}/guides/${guide.slug}`,
        lastModified: new Date(GUIDE_UPDATED),
        changeFrequency: 'monthly',
        priority: 0.75,
      });
    }

    // Only list the reviews page once it actually has content on it.
    if (publishedReviews.length > 0) {
      entries.push({
        url: `${SITE_URL}/${locale}/reviews`,
        lastModified: new Date(REVIEWS_UPDATED),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  }

  // Sichuan Travel Guide — English-only in Phase 1. Listed under /en alone:
  // /es, /th and /zh intentionally do not serve these pages, so advertising
  // translated URLs here would create soft 404s.
  entries.push({
    url: `${SITE_URL}/en${TRAVEL_GUIDE_ROOT}`,
    lastModified: new Date(TRAVEL_GUIDE_UPDATED),
    changeFrequency: 'weekly',
    priority: 0.85,
  });
  // /en/travel-guide/chengdu is both region 01 and the Chengdu destination
  // guide, so the destination list also covers that region entry.
  for (const dest of listDestinations()) {
    entries.push({
      url: `${SITE_URL}/en${TRAVEL_GUIDE_ROOT}/${dest.slug}`,
      lastModified: new Date(dest.updated),
      changeFrequency: 'monthly',
      priority: dest.slug === 'chengdu' ? 0.85 : 0.8,
    });
  }
  for (const slug of ['around-chengdu', 'western-sichuan']) {
    entries.push({
      url: `${SITE_URL}/en${TRAVEL_GUIDE_ROOT}/${slug}`,
      lastModified: new Date(TRAVEL_GUIDE_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return entries;
}
