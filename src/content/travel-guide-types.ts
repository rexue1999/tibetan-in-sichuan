/**
 * Types for the English-only Sichuan Travel Guide (Phase 1).
 *
 * The guide is deliberately stored as typed data rather than inside
 * `messages/*.json`: only English is published in Phase 1, and every page is
 * rendered by the same destination template. Other locales keep their existing
 * routes; they do not receive an English guide under a translated URL.
 */

export type DestinationSlug =
  | 'chengdu'
  | 'dujiangyan-qingcheng-mountain'
  | 'leshan-mount-emei'
  | 'mount-siguniang'
  | 'danba'
  | 'tagong-xinduqiao'
  | 'kangding-gongga'
  | 'aba-northern-sichuan'
  | 'ganzi-tibetan-plateau';

export type RegionId = 'explore-chengdu' | 'around-chengdu' | 'western-sichuan';

export type RegionSlug = 'chengdu' | 'around-chengdu' | 'western-sichuan';

export type ProductLink = {
  /** Existing public route slug under /routes/<slug>. Never invent one. */
  routeSlug: string;
  name: string;
  note: string;
};

export type FaqItem = { q: string; a: string };

export type QuickFact = { label: string; value: string };

export type AttractionGroup = {
  id?: string;
  title: string;
  lead?: string;
  items: { name: string; text: string; practical?: string }[];
};

export type SeasonRow = { label: string; title: string; text: string };

export type ItineraryIdea = {
  title: string;
  duration: string;
  summary: string;
  stops: string[];
  bestFor?: string;
  /** Link to an existing product when one genuinely matches this plan. */
  routeSlug?: string;
};

export type DestinationGuideData = {
  slug: DestinationSlug;
  region: RegionId;
  /** Verb form shown in region navigation, e.g. "Explore Chengdu". */
  regionLabel: string;
  regionNumber: string;
  /** Full H1 of the destination guide. */
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  updated: string;
  heroImage?: string;
  heroImageAlt?: string;
  heroImageCredit?: string;
  /** CSS object-position for the hero photo, e.g. "50% 0%" to keep a subject's top in frame. */
  heroImagePosition?: string;
  /** Short sub-headline under the H1. */
  subtitle: string;
  intro: string[];
  quickFacts: QuickFact[];
  whyVisit: {
    lead: string;
    points: { title: string; text: string }[];
  };
  attractions: {
    lead: string;
    groups: AttractionGroup[];
  };
  bestTime: {
    lead: string;
    seasons: SeasonRow[];
    note: string;
  };
  gettingThere: {
    lead: string;
    options: { mode: string; detail: string }[];
    note: string;
  };
  days: {
    lead: string;
    options: { label: string; title: string; text: string }[];
  };
  stay: {
    lead: string;
    areas: { name: string; text: string }[];
    note: string;
  };
  eat: {
    lead: string;
    dishes: { name: string; text: string }[];
    note: string;
  };
  tips: {
    lead: string;
    items: { title: string; text: string }[];
  };
  itineraries: {
    lead: string;
    note: string;
    ideas: ItineraryIdea[];
  };
  relatedDestinations: { slug: DestinationSlug; note: string }[];
  relatedTours: ProductLink[];
  /** Existing small-group / other product that genuinely fits the place. */
  alsoRelevant?: ProductLink[];
  faq: FaqItem[];
  /** Objective conditions or access caveats shown prominently on the page. */
  notices?: string[];
  /** Label for the WhatsApp inquiry on this destination. */
  inquiryLabel: string;
  /** Existing image placeholder for the hub card; omitted = typographic card. */
  cardImage?: string;
  cardImageAlt?: string;
};

export type HubDestinationCard = {
  name: string;
  text: string;
  /** Present for destinations whose full guide is published. */
  guideSlug?: DestinationSlug;
  /** Present only when a real product page already exists. */
  productSlug?: string;
  status: 'guide' | 'planned';
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
};

export type RegionHubData = {
  id: RegionId;
  slug: RegionSlug;
  number: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroImage?: string;
  heroImageAlt?: string;
  heroImageCredit?: string;
  subtitle: string;
  intro: string[];
  quickFacts: QuickFact[];
  /** Short description of the character of the region. */
  character: { title: string; text: string }[];
  destinations: HubDestinationCard[];
  planned?: { name: string; text: string }[];
  products: {
    title: string;
    lead: string;
    tours: ProductLink[];
    note?: string;
  };
  itineraries: ItineraryIdea[];
  notices?: string[];
  faq: FaqItem[];
  inquiryLabel: string;
};
