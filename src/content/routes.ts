/**
 * Route registry — the single source of truth for locale-independent route
 * data.
 *
 * Everything a route is, except its copy, lives here: the slug, which
 * `routes.<key>` namespace in `messages/*.json` holds its translated content,
 * the cover image, the tier-badge colour, the sitemap priority and the SEO
 * keyword list. Before this file existed the same four facts were written out
 * in four places — the homepage slug list, the detail page's route map, the
 * card component's image array and the sitemap — and they were only kept in
 * sync by remembering to edit all of them.
 *
 * Adding a route: append an entry here, add a matching `routes.routeN` block
 * to every locale file, and add an Offer entry to the TravelAgency JSON-LD in
 * `src/app/[locale]/layout.tsx` (that block carries commercial facts — prices
 * and descriptions — which belong beside the copy, not here).
 *
 * The copy itself stays in `messages/*.json` under `routes.<key>`, translated
 * per locale like everything else on the site.
 */

export type RouteKey = 'route1' | 'route2' | 'route3' | 'route4' | 'xiling' | 'guergouBipenggou';

export type RouteMeta = {
  /** URL segment, used in /routes/[slug]. */
  slug: string;
  /**
   * `route` for a planned itinerary sold per person, `charter` for a service
   * sold per vehicle-day, `private-tour` for a named private itinerary quoted
   * on request (no published package price). The homepage and the /routes hub
   * keep the three small-group itineraries as cards, the charter as its own
   * band, and the private tours in the Western Sichuan product showcase.
   */
  kind: 'route' | 'charter' | 'private-tour';
  /** Which `routes.<key>` block in messages holds this route's copy. */
  key: RouteKey;
  /** Cover image (cards + detail hero), already cache-busted. */
  image: string;
  /** Tier badge colour on the route card. */
  tierColor: string;
  /** Sitemap priority. */
  priority: number;
  /** SEO keywords for the detail page. */
  keywords: string[];
};

export const routes: RouteMeta[] = [
  {
    slug: 'tibetan-walk-chengdu',
    kind: 'route',
    key: 'route1',
    image: '/images/walk-tour.jpg?v=2',
    tierColor: 'bg-[#5B7B5A]',
    priority: 0.8,
    keywords: [
      'Chengdu Tibetan walking tour',
      'Tibetan culture Chengdu',
      'Wuhouci Tibetan quarter',
      'Chengdu cultural tour',
    ],
  },
  {
    slug: 'go-west-go-tibet',
    kind: 'route',
    key: 'route2',
    image: '/images/highland-trip.jpg?v=2',
    tierColor: 'bg-[#B8934E]',
    priority: 0.9,
    keywords: [
      'Chengdu to Tibet tour',
      'Kangding Tagong tour',
      'Western Sichuan highland tour',
      'Xinduqiao photographer paradise',
      'Zheduo Pass 4298m',
    ],
  },
  {
    slug: 'tibetan-nomad',
    kind: 'route',
    key: 'route3',
    image: '/images/nomad.jpg?v=2',
    tierColor: 'bg-[#8C3B2E]',
    priority: 0.9,
    keywords: [
      'Tibetan nomad homestay',
      'Zoige grasslands tour',
      'Hongyuan nomad experience',
      'Sichuan nomad family stay',
    ],
  },
  {
    slug: 'private-charter',
    kind: 'charter',
    key: 'route4',
    image: '/images/fleet-cayenne-sichuan.jpg',
    tierColor: 'bg-[#6E665C]',
    priority: 0.9,
    keywords: [
      'private driver in Chengdu',
      'Chengdu private car with driver',
      'Chengdu private driver',
      'Sichuan private car with driver',
      'Chengdu private car with English-speaking driver',
      'Chengdu charter van English driver',
      'Western Sichuan road trip driver',
      'Chengdu to Siguniang Mountain private tour',
      'Chengdu to Tagong private driver',
      'Chengdu to Tagong private car',
      'Chengdu private car hire',
      'premium private car service in Sichuan',
      'premium private transportation in Sichuan',
    ],
  },
  {
    slug: 'xiling-snow-mountain-private-day-trip',
    kind: 'private-tour',
    key: 'xiling',
    image: '/images/xiling-snow-mountain.jpg?v=1',
    tierColor: 'bg-[#5B7B5A]',
    priority: 0.85,
    keywords: [
      'Xiling Snow Mountain private tour',
      'Xiling Snow Mountain day trip from Chengdu',
      'Xiling Snow Mountain private day trip',
      'Chengdu private driver',
    ],
  },
  {
    slug: 'guergou-hot-springs-bipenggou-private-tour',
    kind: 'private-tour',
    key: 'guergouBipenggou',
    image: '/images/guergou-hot-springs.jpg?v=1',
    tierColor: 'bg-[#8C3B2E]',
    priority: 0.85,
    keywords: [
      'Guergou hot springs tour',
      'Bipenggou private tour',
      'Guergou and Bipenggou two-day tour',
      'Guergou Bipenggou private tour from Chengdu',
    ],
  },
];

/** The three planned itineraries — what the cards on the homepage list. */
export const itineraryRoutes = routes.filter((r) => r.kind === 'route');

/** Named private tours quoted on request, shown in the Western Sichuan showcase. */
export const privateTours = routes.filter((r) => r.kind === 'private-tour');

/** The per-day charter service, wherever its band is rendered. */
export const charterRoute = routes.find((r) => r.kind === 'charter')!;

/** Route metadata by slug, or undefined for unknown slugs. */
export function getRoute(slug: string): RouteMeta | undefined {
  return routes.find((r) => r.slug === slug);
}
