/**
 * Route registry — the single source of truth for locale-independent route
 * data.
 *
 * Everything a route is, except its copy, lives here: the slug, which
 * `routes.<key>` / `privateTours.<key>` namespace in `messages/*.json` holds
 * its translated content, the cover image, the tier-badge colour, the sitemap
 * priority and the SEO keyword list.
 *
 * Adding a route: append an entry here, add a matching `routes.routeN` block
 * (small-group) or `privateTours.<key>` block (private tour) to every locale
 * file, and add an Offer entry to the TravelAgency JSON-LD in
 * `src/app/[locale]/layout.tsx` when the product carries commercial facts.
 *
 * The copy itself stays in `messages/*.json`, translated per locale like
 * everything else on the site.
 */

export type RouteKey =
  | 'route1'
  | 'route2'
  | 'route3'
  | 'route4'
  | 'xiling'
  | 'dujiangyan'
  | 'panda'
  | 'chengduPace'
  | 'guergouBipenggou'
  | 'siguniang'
  | 'tagongXinduqiao'
  | 'danba'
  | 'seda'
  | 'longerWestern';

/**
 * Duration groups used by the Private Tours hub. Every named private tour
 * belongs to exactly one group, and groups are rendered shortest-first.
 */
export type TourGroup =
  | 'one-day'
  | 'two-day'
  | 'two-three-day'
  | 'three-four-day'
  | 'four-plus-day';

export type RouteMeta = {
  /** URL segment, used in /routes/[slug]. */
  slug: string;
  /**
   * `route` for a planned itinerary sold per person, `charter` for a service
   * sold per vehicle-day, `private-tour` for a named private itinerary quoted
   * on request (no published package price). The homepage and the /routes hub
   * keep the three small-group itineraries as cards, the charter as its own
   * band, and the private tours in the duration-grouped product catalog.
   */
  kind: 'route' | 'charter' | 'private-tour';
  /** Which `routes.<key>` / `privateTours.<key>` block in messages holds this route's copy. */
  key: RouteKey;
  /** Cover image (cards + detail hero), already cache-busted. */
  image: string;
  /** Tier badge colour on the route card. */
  tierColor: string;
  /** Sitemap priority. */
  priority: number;
  /** SEO keywords for the detail page. */
  keywords: string[];
  /** Private Tours duration group (only for `kind: 'private-tour'`). */
  group?: TourGroup;
  /** Sort order inside the Private Tours hub, shortest first. */
  daysSort?: number;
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

  // ── PRIVATE TOURS — ordered shortest first ────────────────────────────────
  // 1-Day Private Tours
  {
    slug: 'xiling-snow-mountain-private-day-trip',
    kind: 'private-tour',
    key: 'xiling',
    group: 'one-day',
    daysSort: 1,
    image: '/images/xiling-snow-mountain.jpg?v=2',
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
    slug: 'dujiangyan-qingcheng-mountain-private-day-trip',
    kind: 'private-tour',
    key: 'dujiangyan',
    group: 'one-day',
    daysSort: 1,
    image: '/images/dujiangyan-qingcheng.jpg?v=2',
    tierColor: 'bg-[#5B7B5A]',
    priority: 0.85,
    keywords: [
      'Dujiangyan Qingcheng Mountain private tour',
      'Dujiangyan day trip from Chengdu',
      'Qingcheng Mountain private tour',
      'Chengdu private day tour',
    ],
  },
  {
    slug: 'chengdu-panda-base-private-day-trip',
    kind: 'private-tour',
    key: 'panda',
    group: 'one-day',
    daysSort: 1,
    image: '/images/chengdu-panda-base.jpg?v=2',
    tierColor: 'bg-[#5B7B5A]',
    priority: 0.85,
    keywords: [
      'Chengdu Panda Base private tour',
      'Chengdu panda day trip',
      'Chengdu Panda Base private driver',
      'panda base Chengdu tour',
    ],
  },
  {
    slug: 'chengdu-at-your-pace-private-day-tour',
    kind: 'private-tour',
    key: 'chengduPace',
    group: 'one-day',
    daysSort: 1,
    image: '/images/chengdu-tea-house.jpg?v=2',
    tierColor: 'bg-[#5B7B5A]',
    priority: 0.85,
    keywords: [
      'Chengdu private city tour',
      'Chengdu at your pace',
      'Chengdu tea house tour',
      'Chengdu custom day tour',
    ],
  },
  // 2-Day Private Tours
  {
    slug: 'guergou-hot-springs-bipenggou-private-tour',
    kind: 'private-tour',
    key: 'guergouBipenggou',
    group: 'two-day',
    daysSort: 2,
    image: '/images/guergou-hot-springs.jpg?v=2',
    tierColor: 'bg-[#8C3B2E]',
    priority: 0.85,
    keywords: [
      'Guergou hot springs tour',
      'Bipenggou private tour',
      'Guergou and Bipenggou two-day tour',
      'Guergou Bipenggou private tour from Chengdu',
    ],
  },
  // 2–3-Day Private Tours
  {
    slug: 'siguniang-mountain-private-tour',
    kind: 'private-tour',
    key: 'siguniang',
    group: 'two-three-day',
    daysSort: 2.5,
    image: '/images/siguniang-mountain.jpg?v=2',
    tierColor: 'bg-[#8C3B2E]',
    priority: 0.85,
    keywords: [
      'Siguniang Mountain private tour',
      'Siguniang Mountain 2 day tour',
      'Shuangqiao Valley private tour',
      'Changping Valley hiking tour',
    ],
  },
  // 3–4-Day Private Tours
  {
    slug: 'tagong-xinduqiao-private-tour',
    kind: 'private-tour',
    key: 'tagongXinduqiao',
    group: 'three-four-day',
    daysSort: 3.5,
    image: '/images/tagong.jpg?v=2',
    tierColor: 'bg-[#8C3B2E]',
    priority: 0.85,
    keywords: [
      'Tagong Xinduqiao private tour',
      'Tagong Monastery tour',
      'Xinduqiao photography tour',
      'Mount Yala view tour',
    ],
  },
  {
    slug: 'danba-private-tour',
    kind: 'private-tour',
    key: 'danba',
    group: 'three-four-day',
    daysSort: 3.5,
    image: '/images/danba.jpg?v=2',
    tierColor: 'bg-[#8C3B2E]',
    priority: 0.85,
    keywords: [
      'Danba private tour',
      'Jiaju Tibetan Village tour',
      'Danba watchtowers',
      'Danba pear blossom tour',
    ],
  },
  // 4+ Day Private Tours
  {
    slug: 'seda-larung-gar-private-tour',
    kind: 'private-tour',
    key: 'seda',
    group: 'four-plus-day',
    daysSort: 4.5,
    image: '/images/serta-larung-gar.jpg?v=1',
    tierColor: 'bg-[#8C3B2E]',
    priority: 0.8,
    keywords: [
      'Seda Larung Gar private tour',
      'Seda monastery tour',
      'Larung Gar access rules',
      'Seda tour from Chengdu',
    ],
  },
  {
    slug: 'longer-western-sichuan-private-tour',
    kind: 'private-tour',
    key: 'longerWestern',
    group: 'four-plus-day',
    daysSort: 5,
    image: '/images/g318-hairpins.jpg?v=2',
    tierColor: 'bg-[#8C3B2E]',
    priority: 0.85,
    keywords: [
      'Western Sichuan private tour',
      'Western Sichuan 5 day tour',
      'Siguniang Danba Tagong tour',
      'longer Sichuan highland route',
    ],
  },
];

/** The three planned itineraries — what the cards on the homepage list. */
export const itineraryRoutes = routes.filter((r) => r.kind === 'route');

/** Named private tours quoted on request, ordered shortest first. */
export const privateTours = routes
  .filter((r) => r.kind === 'private-tour')
  .sort((a, b) => (a.daysSort ?? 0) - (b.daysSort ?? 0));

/** The per-day charter service, wherever its band is rendered. */
export const charterRoute = routes.find((r) => r.kind === 'charter')!;

/**
 * The two named private tours linked from the Private Car & Driver page's
 * "featured tours" list. Kept separate from `privateTours` so expanding the
 * Private Tours catalog does not change the charter page's existing links.
 */
export const charterFeaturedTours = routes.filter(
  (r) => r.kind === 'private-tour' && (r.key === 'xiling' || r.key === 'guergouBipenggou')
);

/** Private tours grouped by duration, shortest group first. */
export const privateTourGroups: { group: TourGroup; categoryKey: string; tours: RouteMeta[] }[] = (
  [
    { group: 'one-day', categoryKey: 'oneDay' },
    { group: 'two-day', categoryKey: 'twoDay' },
    { group: 'two-three-day', categoryKey: 'twoThreeDay' },
    { group: 'three-four-day', categoryKey: 'threeFourDay' },
    { group: 'four-plus-day', categoryKey: 'fourPlusDay' },
  ] as { group: TourGroup; categoryKey: string }[]
).map((entry) => ({
  ...entry,
  tours: privateTours.filter((r) => r.group === entry.group),
}));

/** Route metadata by slug, or undefined for unknown slugs. */
export function getRoute(slug: string): RouteMeta | undefined {
  return routes.find((r) => r.slug === slug);
}
