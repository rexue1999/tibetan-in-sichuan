/**
 * Sichuan Travel Guide — hub data, region hubs and helpers.
 *
 * Phase 1 is English-only. The pages live under `/en/travel-guide/...`; other
 * locales keep their existing routes and do not receive an English page under
 * a translated URL. All URLs in this file are internal paths (no host) so the
 * pages and sitemap can build canonical URLs consistently.
 */

import type {
  DestinationSlug,
  RegionHubData,
  RegionId,
  RegionSlug,
} from './travel-guide-types';
import { destinations } from './travel-guide-destinations';

export * from './travel-guide-types';
export { destinations };

export const TRAVEL_GUIDE_UPDATED = '2027-01-01';

export const TRAVEL_GUIDE_ROOT = '/travel-guide';

/** Region navigation entries shared by the hub, region pages and destinations. */
export const regionNav: {
  id: RegionId;
  slug: RegionSlug;
  number: string;
  label: string;
  href: string;
}[] = [
  { id: 'explore-chengdu', slug: 'chengdu', number: '01', label: 'Explore Chengdu', href: '/travel-guide/chengdu' },
  { id: 'around-chengdu', slug: 'around-chengdu', number: '02', label: 'Around Chengdu', href: '/travel-guide/around-chengdu' },
  { id: 'western-sichuan', slug: 'western-sichuan', number: '03', label: 'Discover Western Sichuan', href: '/travel-guide/western-sichuan' },
];

export function destinationPath(slug: DestinationSlug): string {
  return `/travel-guide/${slug}`;
}

export function getDestination(slug: string) {
  return destinations[slug as DestinationSlug];
}

export function listDestinations() {
  return Object.values(destinations);
}

/** The three large cards on the Travel Guide hub. */
export const regionCards: {
  id: RegionId;
  number: string;
  name: string;
  tagline: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  imageCredit?: string;
  links: { label: string; href: string }[];
}[] = [
  {
    id: 'explore-chengdu',
    number: '01',
    name: 'Explore Chengdu',
    tagline: 'City life, food, culture and pandas',
    description:
      'Tea houses and wet markets, the panda base, Three Kingdoms history and a living Tibetan quarter — plus how to slow down and enjoy the city between sights.',
    href: '/travel-guide/chengdu',
    image: '/images/wuhouhengjie.jpg',
    imageAlt: 'Street in Chengdu’s Wuhouci Tibetan quarter with prayer flags and shop signs',
    links: [
      { label: 'Chengdu travel guide', href: '/travel-guide/chengdu' },
      { label: 'Things to do', href: '/travel-guide/chengdu#attractions' },
      { label: 'Food & local life', href: '/travel-guide/chengdu#what-to-eat' },
    ],
  },
  {
    id: 'around-chengdu',
    number: '02',
    name: 'Around Chengdu',
    tagline: 'Day trips and short breaks',
    description:
      'Dujiangyan’s working ancient irrigation system, the Taoist trails of Mount Qingcheng, the Leshan Giant Buddha, Mount Emei, Sanxingdui and Xiling Snow Mountain.',
    href: '/travel-guide/around-chengdu',
    image: '/images/dujiangyan-qingcheng.jpg',
    imageAlt: 'The Dujiangyan irrigation system and river northwest of Chengdu',
    imageCredit: 'Dujiangyan — xiquinhosilva / Wikimedia Commons, CC BY 2.0 (cropped)',
    links: [
      { label: 'Around Chengdu guide', href: '/travel-guide/around-chengdu' },
      { label: 'Dujiangyan & Qingcheng', href: '/travel-guide/dujiangyan-qingcheng-mountain' },
      { label: 'Leshan & Mount Emei', href: '/travel-guide/leshan-mount-emei' },
    ],
  },
  {
    id: 'western-sichuan',
    number: '03',
    name: 'Discover Western Sichuan',
    tagline: 'Snow mountains, grasslands and Tibetan culture',
    description:
      'The highlands of Ganzi and Aba: Siguniang’s valleys, Danba’s watchtower villages, Tagong grassland and Xinduqiao, and the longer routes toward Kangding, Aba and the Tibetan plateau.',
    href: '/travel-guide/western-sichuan',
    image: '/images/tagong.jpg',
    imageAlt: 'Tagong grassland with a monastery and snow-covered mountains in western Sichuan',
    links: [
      { label: 'Western Sichuan guide', href: '/travel-guide/western-sichuan' },
      { label: 'Mount Siguniang', href: '/travel-guide/mount-siguniang' },
      { label: 'Danba', href: '/travel-guide/danba' },
    ],
  },
];

/** Destination cards for the hub page, in the order they are introduced. */
export const hubDestinations: {
  slug: DestinationSlug;
  name: string;
  region: string;
  note: string;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
}[] = [
  {
    slug: 'chengdu',
    name: 'Chengdu',
    region: 'Explore Chengdu',
    note: 'Pandas, tea houses, Sichuan food, history and the Tibetan quarter — and how many days to give it.',
    image: '/images/chengdu-tea-house.jpg',
    imageAlt: 'Tea-house courtyard with bamboo chairs in Chengdu',
  },
  {
    slug: 'dujiangyan-qingcheng-mountain',
    name: 'Dujiangyan & Mount Qingcheng',
    region: 'Around Chengdu',
    note: 'A 2,200-year-old irrigation system, a walkable old town and a Taoist mountain in one easy day trip.',
    image: '/images/dujiangyan-qingcheng.jpg',
    imageAlt: 'Dujiangyan irrigation system and river in Sichuan',
    imageCredit: 'Dujiangyan — xiquinhosilva / Wikimedia Commons, CC BY 2.0 (cropped)',
  },
  {
    slug: 'leshan-mount-emei',
    name: 'Leshan & Mount Emei',
    region: 'Around Chengdu',
    note: 'The 71-metre Leshan Giant Buddha and the temples, trails and Golden Summit of Mount Emei.',
    image: '/images/leshan-giant-buddha.jpg',
    imageAlt: 'The Leshan Giant Buddha carved into a red sandstone cliff above the river',
    imageCredit: 'Leshan Giant Buddha — Ariel Steiner / Wikimedia Commons, CC BY-SA 2.5',
  },
  {
    slug: 'mount-siguniang',
    name: 'Mount Siguniang',
    region: 'Discover Western Sichuan',
    note: 'Three valleys below the Four Sisters peaks — the closest big snow-mountain country to Chengdu.',
    image: '/images/siguniang-mountain.jpg',
    imageAlt: 'Snow-covered peaks of Mount Siguniang above alpine slopes',
  },
  {
    slug: 'danba',
    name: 'Danba',
    region: 'Discover Western Sichuan',
    note: 'Gyalrong Tibetan villages, ancient stone watchtowers and a mild river valley in Ganzi.',
    image: '/images/danba.jpg',
    imageAlt: 'Tibetan village houses and watchtowers in the Danba valley',
  },
  {
    slug: 'tagong-xinduqiao',
    name: 'Tagong & Xinduqiao',
    region: 'Discover Western Sichuan',
    note: 'Grassland, monastery and Mount Yala views at 3,500 metres, plus Xinduqiao’s autumn poplars.',
    image: '/images/tagong.jpg',
    imageAlt: 'Tagong grassland with a monastery and snow-capped mountains',
  },
  {
    slug: 'kangding-gongga',
    name: 'Kangding & Gongga',
    region: 'Discover Western Sichuan',
    note: 'Kangding as a highland gateway, Mugecuo’s alpine lake and views toward Sichuan’s highest peak.',
    image: '/images/gongga.jpg',
    imageAlt: 'Gongga mountain rising above the clouds in western Sichuan',
  },
  {
    slug: 'aba-northern-sichuan',
    name: 'Aba & Northern Sichuan',
    region: 'Discover Western Sichuan',
    note: 'Bipenggou’s valley, Guergou’s hot springs, Miyaluo’s autumn colours and the northern grasslands.',
    image: '/images/bipenggou-valley.jpg',
    imageAlt: 'Bipenggou valley with forest and snow peaks in Aba Prefecture',
  },
  {
    slug: 'ganzi-tibetan-plateau',
    name: 'Ganzi & Tibetan Plateau',
    region: 'Discover Western Sichuan',
    note: 'The far western plateau: Seda and Larung Gar, Litang, Daofu and Daocheng Yading — with access caveats.',
    image: '/images/serta-larung-gar.jpg',
    imageAlt: 'Monastery buildings in the Larung Gar valley in Ganzi, western Sichuan',
  },
];

/**
 * Around Chengdu region hub.
 * Only destination guides and products that actually exist are linked.
 */
const aroundChengdu: RegionHubData = {
  id: 'around-chengdu',
  slug: 'around-chengdu',
  number: '02',
  name: 'Around Chengdu',
  metaTitle: 'Around Chengdu: Best Day Trips & Short Breaks | Chengdu Journeys',
  metaDescription:
    'Plan the best day trips from Chengdu: Dujiangyan and Mount Qingcheng, Leshan Giant Buddha and Mount Emei, Sanxingdui, Xiling Snow Mountain, plus how far each one is.',
  keywords: [
    'best day trips from Chengdu',
    'Chengdu day trips',
    'Dujiangyan day trip',
    'Leshan Giant Buddha day trip',
    'Mount Emei from Chengdu',
    'Around Chengdu travel guide',
  ],
  heroImage: '/images/dujiangyan-qingcheng.jpg',
  heroImageAlt: 'The Dujiangyan irrigation system and Min River near Chengdu',
  heroImageCredit: 'Dujiangyan — xiquinhosilva / Wikimedia Commons, CC BY 2.0 (cropped)',
  subtitle:
    'The best short trips out of Chengdu — from a working 2,200-year-old irrigation system to a 71-metre Buddha and a Taoist mountain.',
  intro: [
    'Chengdu sits on the edge of the Sichuan Basin, with mountains to the west and old towns, river valleys and Buddhist sites to the south and north. That geography makes it one of the best bases in China for short trips: several places that would be a weekend break elsewhere are reachable before lunch.',
    'This section is for planning those trips: how long each place deserves, how far it really is, whether to go by train or private car, and which destinations combine sensibly. Some trips are comfortable day returns; others, especially Mount Emei, are much better with a night or two.',
  ],
  quickFacts: [
    { label: 'Best for', value: '1–3 day trips' },
    { label: 'Typical drive', value: '1–3 hours each way' },
    { label: 'Public transport', value: 'High-speed trains to Dujiangyan, Leshan and Emei' },
    { label: 'Busiest periods', value: 'Weekends, public holidays, autumn' },
  ],
  character: [
    {
      title: 'Easy day returns',
      text: 'Dujiangyan, Mount Qingcheng and Sanxingdui are within about 1–1.5 hours of Chengdu and work well without an overnight. They are the best choices if you have one spare day.',
    },
    {
      title: 'Overnight or two-day trips',
      text: 'Leshan and especially Mount Emei reward an overnight. Combined over two or three days, they make a proper short break rather than a rushed checklist.',
    },
    {
      title: 'Seasonal mountain escapes',
      text: 'Xiling Snow Mountain is a winter and cool-summer destination, changing character with the season. Check current snow, transport and opening conditions before building a day around it.',
    },
    {
      title: 'A note on time',
      text: 'Driving times are door-to-door estimates; the Leshan and Emei corridor can be slow on holiday weekends. Do not plan two of these trips in one day.',
    },
  ],
  destinations: [
    {
      name: 'Dujiangyan & Mount Qingcheng',
      text: 'A UNESCO-listed irrigation system that still waters the Chengdu Plain, a lively old town around Nanqiao bridge, and a Taoist mountain with cultural Front Mountain and wilder Back Mountain routes.',
      guideSlug: 'dujiangyan-qingcheng-mountain',
      productSlug: 'dujiangyan-qingcheng-mountain-private-day-trip',
      status: 'guide',
      image: '/images/dujiangyan-qingcheng.jpg',
      imageAlt: 'Dujiangyan irrigation system and river in Sichuan',
      imageCredit: 'Dujiangyan — xiquinhosilva / Wikimedia Commons, CC BY 2.0 (cropped)',
    },
    {
      name: 'Leshan & Mount Emei',
      text: 'The 71-metre Leshan Giant Buddha carved into a river cliff, the food streets of Leshan old town, and Mount Emei with its temples, forested trails and 3,077-metre Golden Summit.',
      guideSlug: 'leshan-mount-emei',
      status: 'guide',
      image: '/images/leshan-giant-buddha.jpg',
      imageAlt: 'The Leshan Giant Buddha carved into a red sandstone cliff above the river',
      imageCredit: 'Leshan Giant Buddha — Ariel Steiner / Wikimedia Commons, CC BY-SA 2.5',
    },
    {
      name: 'Xiling Snow Mountain',
      text: 'A mountain resort area west of Chengdu, popular for winter snow and cooler summer escapes. A private day trip is already available; a dedicated guide page is in preparation.',
      productSlug: 'xiling-snow-mountain-private-day-trip',
      status: 'planned',
      image: '/images/xiling-snow-mountain.jpg',
      imageAlt: 'Snow-covered mountain landscape at Xiling Snow Mountain',
    },
    {
      name: 'Sanxingdui Museum',
      text: 'The bronze masks, sacred trees and gold objects of the ancient Shu civilisation, displayed in Guanghan about an hour north of Chengdu. A dedicated guide page is in preparation; visits are currently planned as custom inquiries.',
      status: 'planned',
    },
  ],
  planned: [
    {
      name: 'Anren Ancient Town',
      text: 'A restored old town in Dayi County known for its museum cluster and Republican-era architecture — a gentle half-day combined with Dujiangyan.',
    },
    {
      name: 'Pingle Ancient Town',
      text: 'An old tea-horse road settlement in Qionglai with a riverside setting and relaxed lanes, good for a slow afternoon.',
    },
    {
      name: 'Luodai Ancient Town',
      text: 'A Hakka heritage town in Longquanyi, convenient from eastern Chengdu and often paired with a half day in the city.',
    },
    {
      name: 'Ya’an',
      text: 'A river town on the way to Western Sichuan, known for tea culture and as the gateway to the highlands.',
    },
    {
      name: 'Bifengxia',
      text: 'A forested gorge and scenic area near Ya’an, with walking trails and a wildlife park; allow a full day or an overnight.',
    },
    {
      name: 'Wawu Mountain',
      text: 'A forested mountain area in Hongya County, better suited to a two-day trip than a quick day return.',
    },
  ],
  products: {
    title: 'Private day trips and car service for Around Chengdu',
    lead: 'Two published private day trips match this region. For other destinations, we quote a custom private car and driver rather than pretending a fixed tour exists.',
    tours: [
      {
        routeSlug: 'dujiangyan-qingcheng-mountain-private-day-trip',
        name: 'Dujiangyan & Qingcheng Mountain Private Day Trip',
        note: 'A one-day private trip from Chengdu to the ancient irrigation system and Qingcheng Mountain, quoted for your date and group.',
      },
      {
        routeSlug: 'xiling-snow-mountain-private-day-trip',
        name: 'Xiling Snow Mountain Private Day Trip',
        note: 'A seasonal private day trip from Chengdu to Xiling Snow Mountain with a private vehicle and driver.',
      },
    ],
    note: 'Leshan, Mount Emei and Sanxingdui are not currently published as fixed private tours. Send us your dates and group size and we will confirm what can be arranged, including a simple private car and driver if that is all you need.',
  },
  itineraries: [
    {
      title: 'Classic day trip: Dujiangyan and Qingcheng Front Mountain',
      duration: '1 day',
      summary:
        'The easiest full day out of Chengdu: engineering history in the morning, the old town at lunch and a Taoist mountain in the afternoon.',
      stops: [
        'Dujiangyan Irrigation System and Anlan Bridge',
        'Lunch in Guanxian old town',
        'Qingcheng Front Mountain by cable car',
        'Nanqiao Bridge on the way home',
      ],
      routeSlug: 'dujiangyan-qingcheng-mountain-private-day-trip',
    },
    {
      title: 'Two days: Leshan Giant Buddha and Mount Emei',
      duration: '2 days',
      summary:
        'See the Giant Buddha on day one, transfer to Emei town, then spend a full day on the mountain.',
      stops: [
        'Day 1: Leshan Giant Buddha and old town',
        'Day 2: Emei base temples or Golden Summit',
      ],
    },
    {
      title: 'Sanxingdui and a slow Chengdu evening',
      duration: '1 day',
      summary:
        'A museum-focused day north of Chengdu, back in time for tea or hotpot — best for visitors who have already seen the pandas.',
      stops: ['Morning: Sanxingdui Museum', 'Afternoon: return to Chengdu', 'Evening: Chengdu neighbourhood dinner'],
    },
  ],
  faq: [
    {
      q: 'What is the best day trip from Chengdu?',
      a: 'Dujiangyan and Mount Qingcheng offer the best mix of history, scenery and easy transport, and work well in a single day. Leshan is the choice for the Giant Buddha, while Sanxingdui suits museum lovers. The “best” depends on how far you want to drive and whether you prefer mountains, archaeology or food.',
    },
    {
      q: 'Can I visit Dujiangyan and Qingcheng Mountain in one day?',
      a: 'Yes. Start early, see the irrigation system in the morning, have lunch in the old town, then visit Qingcheng Front Mountain using the cable car. It is a full day but manageable. Adding the Back Mountain as well is too much.',
    },
    {
      q: 'How far are Leshan and Mount Emei from Chengdu?',
      a: 'Leshan is roughly 2–2.5 hours by road and about an hour by high-speed train. Emei town is 2.5–3 hours by road or about 1.5 hours by train. Stations are not at the sights, so allow local transfers at each end.',
    },
    {
      q: 'Can I visit Leshan or Mount Emei by public transport?',
      a: 'Yes. High-speed trains connect Chengdu with Leshan and Emei, and local buses and taxis cover the last stretch. It is more effort than a private car, especially if you want to combine both places in a short trip with luggage.',
    },
    {
      q: 'Which destinations are suitable for families?',
      a: 'Dujiangyan old town and the panda base are easy for families. Qingcheng’s Front Mountain involves many steps, and Mount Emei’s summit is high and can be cold, so plan those with younger children accordingly. Short cable-car sections help on both mountains.',
    },
    {
      q: 'Are any of these destinations accessible in winter?',
      a: 'Dujiangyan and Leshan operate year-round. Mount Qingcheng and Mount Emei can have ice and occasional cable-car maintenance in winter, and mountain roads may be affected by snow. Check current conditions before setting out.',
    },
  ],
  inquiryLabel: 'Ask about a day trip from Chengdu',
};

/**
 * Discover Western Sichuan region hub.
 * Every area entry links to an existing guide where published, or to an
 * existing product / inquiry route where no guide exists yet.
 */
const westernSichuan: RegionHubData = {
  id: 'western-sichuan',
  slug: 'western-sichuan',
  number: '03',
  name: 'Discover Western Sichuan',
  metaTitle: 'Western Sichuan Guide: Siguniang, Danba & Tagong | Chengdu Journeys',
  metaDescription:
    'A Western Sichuan travel guide: Mount Siguniang, Danba, Tagong and Xinduqiao, Kangding and Gongga, Aba and the Ganzi plateau, with seasons, altitude and access notes.',
  keywords: [
    'Western Sichuan travel guide',
    'Western Sichuan itinerary',
    'Sichuan highlands',
    'Ganzi Tibetan plateau',
    'Aba Sichuan travel',
    'Western Sichuan road trip',
  ],
  heroImage: '/images/tagong.jpg',
  heroImageAlt: 'Tagong grassland with a monastery and snow-covered mountains in western Sichuan',
  subtitle:
    'Snow mountains, grasslands, Tibetan monasteries and long valley roads — the highlands of Ganzi and Aba, planned with realistic driving days and altitude in mind.',
  intro: [
    '“Western Sichuan” refers to the Tibetan highlands of Ganzi and Aba prefectures, west of the Sichuan Basin. The landscapes change quickly as you climb: forested valleys below Siguniang, stone villages around Danba, open grassland at Tagong, and high plateau roads heading toward Kangding, Litang and the Tibetan Autonomous Region.',
    'It is a large, thinly populated region with long driving distances, high passes and a short main travel season. This guide is organised around six areas, from the accessible eastern edge to the far west, so you can choose a realistic route rather than trying to cover everything in one trip.',
  ],
  quickFacts: [
    { label: 'Region', value: 'Ganzi & Aba prefectures' },
    { label: 'Typical altitude', value: '2,500–4,000 m; passes above 4,000 m' },
    { label: 'Suggested time', value: '3–8 days' },
    { label: 'Best season', value: 'Late spring to autumn; winter possible with care' },
  ],
  character: [
    {
      title: 'Altitude is part of the itinerary',
      text: 'Most routes climb from Chengdu at around 500 m to towns at 3,000–3,800 m within a day or two. Build in a slower first day and avoid sleeping at the highest point on your first night.',
    },
    {
      title: 'Driving days are long',
      text: 'Distances on the map understate travel times. A 200 km mountain leg can take four to five hours. Good itineraries have fewer stops and more time in each place.',
    },
    {
      title: 'Culture is not scenery',
      text: 'Monasteries, villages and grasslands are lived-in places. Dress and behave respectfully, ask before photographing people, and do not walk into private homes or across fenced pasture.',
    },
    {
      title: 'Conditions change',
      text: 'Roads, opening rules and access to specific sites — especially in Ganzi and around Seda, Litang and Daocheng Yading — can change with weather and policy. Check current conditions before travelling and do not expect guaranteed entry.',
    },
  ],
  destinations: [
    {
      name: 'Mount Siguniang Region',
      text: 'The Four Sisters massif and its three valleys — Shuangqiao, Changping and Haizi — plus the drive over Balang Mountain from Chengdu.',
      guideSlug: 'mount-siguniang',
      productSlug: 'siguniang-mountain-private-tour',
      status: 'guide',
      image: '/images/siguniang-mountain.jpg',
      imageAlt: 'Snow-covered peaks of Mount Siguniang above alpine slopes',
    },
    {
      name: 'Danba & Tibetan Villages',
      text: 'Jiaju and Zhonglu Tibetan villages, Suopo’s stone watchtowers and the mild, sheltered valley of Gyalrong country.',
      guideSlug: 'danba',
      productSlug: 'danba-private-tour',
      status: 'guide',
      image: '/images/danba.jpg',
      imageAlt: 'Tibetan village houses and watchtowers in the Danba valley',
    },
    {
      name: 'Tagong & Xinduqiao',
      text: 'Tagong Monastery and grassland under Mount Yala, Zheduo pass, and Xinduqiao’s Tibetan villages, poplars and photographic light.',
      guideSlug: 'tagong-xinduqiao',
      productSlug: 'tagong-xinduqiao-private-tour',
      status: 'guide',
      image: '/images/tagong.jpg',
      imageAlt: 'Tagong grassland with a monastery and snow-covered mountains',
    },
    {
      name: 'Kangding & Gongga',
      text: 'Kangding as the highland gateway, Mugecuo’s alpine lake and views toward Gongga, Sichuan’s highest peak at 7,556 m.',
      guideSlug: 'kangding-gongga',
      status: 'guide',
      image: '/images/gongga.jpg',
      imageAlt: 'Gongga mountain rising above the clouds in western Sichuan',
    },
    {
      name: 'Aba & Northern Sichuan',
      text: 'Bipenggou’s valley scenery, Guergou’s hot springs, Miyaluo’s forests and the Ruoergai–Hongyuan grasslands of the northern plateau.',
      guideSlug: 'aba-northern-sichuan',
      productSlug: 'guergou-hot-springs-bipenggou-private-tour',
      status: 'guide',
      image: '/images/bipenggou-valley.jpg',
      imageAlt: 'Bipenggou valley with forest and mountains in Aba Prefecture',
    },
    {
      name: 'Ganzi & Tibetan Plateau',
      text: 'The high, remote west: Seda and Larung Gar, Luhuo, Daofu, Litang and Daocheng Yading. Access rules for several sites can change and entry is never guaranteed — confirm before planning around them.',
      guideSlug: 'ganzi-tibetan-plateau',
      productSlug: 'seda-larung-gar-private-tour',
      status: 'guide',
      image: '/images/serta-larung-gar.jpg',
      imageAlt: 'Monastery buildings in the Larung Gar valley in Ganzi, western Sichuan',
    },
  ],
  products: {
    title: 'Private tours and car service in Western Sichuan',
    lead: 'Every published tour below is quoted for your dates and group. If an area has no fixed tour, we can still discuss a custom route — but we will not present it as an off-the-shelf product.',
    tours: [
      {
        routeSlug: 'siguniang-mountain-private-tour',
        name: 'Siguniang Mountain Private Tour',
        note: 'Two to three days from Chengdu into the Shuangqiao and Changping valleys of Mount Siguniang.',
      },
      {
        routeSlug: 'danba-private-tour',
        name: 'Danba Private Tour',
        note: 'Three to four days to Danba’s Tibetan villages, watchtowers and valley landscapes.',
      },
      {
        routeSlug: 'tagong-xinduqiao-private-tour',
        name: 'Tagong & Xinduqiao Private Tour',
        note: 'Three to four days across Zheduo pass to Tagong Monastery, Tagong Grassland and Xinduqiao.',
      },
      {
        routeSlug: 'guergou-hot-springs-bipenggou-private-tour',
        name: 'Guergou Hot Springs & Bipenggou 2-Day Private Tour',
        note: 'Two days in the Aba highlands, with an overnight at Guergou’s hot springs and a day in Bipenggou.',
      },
      {
        routeSlug: 'seda-larung-gar-private-tour',
        name: 'Seda / Larung Gar Private Tour',
        note: 'An inquiry-only route. Access for foreign visitors is subject to current regulations and cannot be guaranteed.',
      },
      {
        routeSlug: 'longer-western-sichuan-private-tour',
        name: 'Longer Western Sichuan Routes',
        note: 'Four-plus days combining Siguniang, Danba, Tagong and Xinduqiao, shaped around your group.',
      },
    ],
    note: 'A private car and driver without a fixed itinerary is also available; see the Private Car & Driver page for Standard and Premium tiers. A driver is not a tour guide.',
  },
  itineraries: [
    {
      title: 'Western Sichuan first loop: Siguniang, Danba, Tagong and Xinduqiao',
      duration: '6–7 days',
      summary:
        'The classic introduction to the region: valleys below Siguniang, Tibetan villages in Danba, then grassland and monastery country around Tagong and Xinduqiao.',
      stops: [
        'Days 1–2: Mount Siguniang',
        'Days 3–4: Danba villages and watchtowers',
        'Days 5–6: Tagong and Xinduqiao',
        'Day 7: return to Chengdu over Zheduo pass',
      ],
      routeSlug: 'longer-western-sichuan-private-tour',
    },
    {
      title: 'Short highland break: Siguniang and Danba',
      duration: '4 days',
      summary:
        'A compact loop for travellers with limited time: two valleys at Siguniang, then a night among Danba’s villages.',
      stops: ['Day 1: Chengdu to Rilong', 'Day 2: Shuangqiao or Changping Valley', 'Day 3: Rilong to Danba', 'Day 4: Jiaju and return to Chengdu'],
      routeSlug: 'danba-private-tour',
    },
    {
      title: 'Tagong and Xinduqiao from Chengdu',
      duration: '3–4 days',
      summary:
        'A highland route focused on monastery, grassland and photography, with a sensible first night below the highest altitude.',
      stops: ['Day 1: Chengdu to Kangding or Xinduqiao', 'Day 2: Tagong Monastery and grassland', 'Day 3: Xinduqiao villages and return'],
      routeSlug: 'tagong-xinduqiao-private-tour',
    },
    {
      title: 'Aba hot springs and valley',
      duration: '2 days',
      summary:
        'An easier introduction to the Aba highlands: an overnight at Guergou’s hot springs and a day in Bipenggou’s valley.',
      stops: ['Day 1: Chengdu to Guergou, hot springs', 'Day 2: Bipenggou Valley, return to Chengdu'],
      routeSlug: 'guergou-hot-springs-bipenggou-private-tour',
    },
  ],
  notices: [
    'Travel conditions, road access and site opening rules in Western Sichuan can change. In particular, foreign visitor access to Seda / Larung Gar, and entry arrangements for areas such as Daocheng Yading, are subject to current regulations and cannot be guaranteed.',
    'This region reaches 3,000–4,000 metres and passes above 4,000 metres. Take the first days slowly and read our altitude guide before travelling.',
  ],
  faq: [
    {
      q: 'What is the best time to visit Western Sichuan?',
      a: 'Late spring to autumn is the main season, with September and October usually offering the clearest weather and autumn colours. Summer is green but wet, with a higher chance of landslides and cloud. Winter can be clear and quiet, but roads and passes may be icy.',
    },
    {
      q: 'How many days do I need in Western Sichuan?',
      a: 'A three- to four-day trip reaches Siguniang or Tagong and Xinduqiao. Five to seven days allows a proper loop combining Siguniang, Danba, Tagong and Xinduqiao. Add more days for Kangding, Aba or the far west.',
    },
    {
      q: 'Do I need a permit for Western Sichuan?',
      a: 'Most destinations in Ganzi and Aba, including Kangding, Tagong, Xinduqiao, Siguniang and Danba, are in Sichuan and do not require a Tibet Travel Permit for foreign visitors in normal circumstances. The Tibet Autonomous Region has separate permit rules. Always carry your passport and check current policies before travelling, especially for Seda / Larung Gar, Litang and Daocheng Yading.',
    },
    {
      q: 'Can foreigners visit Seda / Larung Gar?',
      a: 'Access is subject to current regulations and can change. It is not something we can guarantee, and visitors should not book a trip around it without confirming the current situation. Our Seda / Larung Gar Private Tour is inquiry-only for that reason.',
    },
    {
      q: 'Is altitude sickness a risk in Western Sichuan?',
      a: 'Yes, especially on the first night at 3,000 m or above. Our altitude guide covers prevention and symptoms; in short, go slowly, hydrate, avoid alcohol and do not ascend further if you feel unwell.',
    },
    {
      q: 'Should I travel by private car or public transport?',
      a: 'For a short trip covering several areas, a private car and driver is much more efficient: buses are infrequent and often do not stop at villages or viewpoints. For a single base like Kangding or Danba, public buses can work, but local travel will still need taxis or local drivers.',
    },
  ],
  inquiryLabel: 'Ask about a Western Sichuan itinerary',
};

export const regionHubs: Record<'around-chengdu' | 'western-sichuan', RegionHubData> = {
  'around-chengdu': aroundChengdu,
  'western-sichuan': westernSichuan,
};

export function getRegionHub(slug: RegionSlug): RegionHubData | undefined {
  if (slug === 'around-chengdu' || slug === 'western-sichuan') return regionHubs[slug];
  return undefined;
}
