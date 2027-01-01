/**
 * Team & company facts.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  FILL-IN GUIDE
 * ─────────────────────────────────────────────────────────────────────────
 *  Everything marked `TODO` is a placeholder. Replace the value and delete
 *  the surrounding `TODO` comment. The site renders fine with placeholders
 *  in place — they read as neutral copy — but real names and stories will
 *  convert far better and help with search trust (E-E-A-T).
 *
 *  To add a team member: copy an entry in `teamMembers` and fill it in.
 *  Set `photo` to a file in /public/images/ (portrait, ideally 800×1000)
 *  or leave it null to render an initials monogram instead.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type TeamMember = {
  id: string;
  /**
   * Name as shown to visitors. Proper nouns are not translated, so this is
   * shared across locales. Include the Chinese name for readers who know it.
   */
  name: string;
  /**
   * Optional i18n key suffix. When set, `role` and `bio` are read from
   * `messages/*.json` under `about.team.<i18nKey>.role` / `.bio` so the
   * profile is written in the reader's language. When omitted, the literal
   * `role` / `bio` below are used instead.
   */
  i18nKey?: string;
  /** Role shown under the name. Used when `i18nKey` is not set. */
  role: string;
  /** One or two sentences. Used when `i18nKey` is not set. */
  bio: string;
  /**
   * Path to a portrait in /public/images/, or null to render initials.
   *
   * IMPORTANT: everything under /images/ is served `immutable` for a year (see
   * the headers in next.config.mjs), so a browser that has seen a file will not
   * re-check it. When you replace an existing photo, bump the `?v=` suffix —
   * otherwise you keep seeing the old picture while everyone else sees the new
   * one. Example: '/images/guide-yinn.jpg?v=2'
   */
  photo: string | null;
  /** Languages spoken, keyed to `about.langNames` for display. */
  languages: string[];
};

export const teamMembers: TeamMember[] = [
  {
    id: 'aaron',
    name: 'Aaron',
    // Role and bio live in messages/*.json under about.team.aaron.
    i18nKey: 'aaron',
    role: 'Founder & Lead Guide',
    bio: 'Has lived and worked in both Europe and the United States, and stayed in western Sichuan because of the Tibetan highlands. Professional, and genuinely in love with the place. A career without a single bad review — every trip built around the guests.',
    photo: '/images/founder-aaron.jpg?v=2',
    languages: ['en', 'zh'],
  },
  {
    id: 'yinn',
    name: 'Yinn (小颖)',
    // Role and bio live in messages/*.json under about.team.yinn.
    i18nKey: 'yinn',
    role: 'Local Guide · Tibetan Highlands',
    bio: 'Born in Wuhan and educated in Spain. Rides whenever she can and keeps returning to the Tibetan highlands. Leads monastery visits and the nomad camp.',
    photo: '/images/guide-yinn.jpg?v=1',
    languages: ['zh', 'en', 'fr'],
  },
];

export type CompanyFact = {
  /** Stable key used to look up the label in messages. */
  key: 'founded' | 'groupSize' | 'routes' | 'languages' | 'base';
  /** The value itself. Kept here so it is edited in one place. */
  value: string;
};

/**
 * Headline numbers shown on the About page. Keep these truthful — inflated
 * statistics are the fastest way to lose a reader's trust.
 *
 * TODO: replace the values below with your real figures.
 */
export const companyFacts: CompanyFact[] = [
  { key: 'founded', value: '2025' },
  { key: 'groupSize', value: '2–8' },
  { key: 'routes', value: '3' },
  { key: 'languages', value: '4' },
  { key: 'base', value: 'Chengdu, Sichuan' },
];

/**
 * Values / promises shown as a grid. These are deliberately concrete and
 * verifiable rather than generic marketing claims.
 *
 * TODO: adjust so every statement is something you actually stand behind.
 */
export const companyValues = [
  { key: 'v1' },
  { key: 'v2' },
  { key: 'v3' },
  { key: 'v4' },
] as const;

/**
 * Contact details, reused by the About and booking pages.
 *
 * The phone number is declared once, in E.164 (no punctuation), and every other
 * form is derived from it. Hardcoding "190 4547 8878" and "+86-19045478878"
 * separately is how a displayed number drifts out of sync with the one that
 * actually dials.
 */
const PHONE_E164 = '+8613625698844';

/** Digits only, for wa.me links. */
const PHONE_DIGITS = PHONE_E164.replace(/\D/g, '');

/**
 * Grouped for reading: +86 136 2569 8844.
 *
 * Chinese mobile numbers are spoken as 3-4-4 after the country code (136 2569
 * 8844), not in uniform blocks — naive 4-digit chunking gives "1362 5698 844",
 * which no Chinese reader parses correctly.
 */
const formatPhone = (e164: string) => {
  const d = e164.replace(/\D/g, '');
  const cc = d.slice(0, 2);
  const local = d.slice(2);
  const grouped =
    local.length === 11
      ? `${local.slice(0, 3)} ${local.slice(3, 7)} ${local.slice(7)}`
      : local;
  return `+${cc} ${grouped}`;
};

/** Keeps the leading '+', which `tel:` needs to dial from another country. */
const PHONE_TEL = `tel:${PHONE_E164}`;

export const CONTACT = {
  phone: PHONE_E164,
  phoneDisplay: formatPhone(PHONE_E164),
  phoneDigits: PHONE_DIGITS,
  /** Ready for an href — includes the '+'. */
  phoneTel: PHONE_TEL,
  whatsapp: `https://wa.me/${PHONE_DIGITS}`,
  email: 'info@chengdujourneys.com',
} as const;

/**
 * wa.me link with a prefilled message.
 *
 * WhatsApp opens the chat with the text already in the composer — the visitor
 * still presses send, so nothing is sent on their behalf. Passing page context
 * means the thread says which trip it is about before they type a word.
 * encodeURIComponent is required for spaces, punctuation and non-ASCII (¥, ·).
 */
export function whatsappLink(message?: string): string {
  return message
    ? `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`
    : CONTACT.whatsapp;
}

/**
 * English inquiry templates, one per entry point. Threads are handled in
 * English, so every locale shares these. The blanks are prompts the visitor
 * fills in before sending.
 */
/** English values for the Vehicle / Service Preference select, shared by all locales. */
export const CAR_SERVICE_OPTIONS = [
  'Standard 5-seat Sedan',
  'Standard 7-seat MPV',
  'Premium 5-seat SUV',
  'Premium 7-seat MPV',
  'Not sure — recommend a suitable vehicle',
] as const;

export const WA_INQUIRY = {
  general:
    "Hi Chengdu Journeys, I'd like a quote for Private Car & Driver in Sichuan (Standard from ¥1,000/day · Premium from ¥1,200/day; exact vehicle model confirmed before booking). Travel date: ___ · Guests: ___ · Days: ___ · Destinations or route: ___ · Preferred vehicle: ___ · Luggage requirements: ___ · Additional requirements: ___",
  charter:
    "Hi Chengdu Journeys, I'd like a quote for Private Car & Driver in Sichuan (Standard: 5-seat Sedan ¥1,000/day or 7-seat MPV ¥1,200/day with a Chinese-speaking driver · Premium: 5-seat SUV ¥1,200/day or 7-seat MPV ¥1,500/day with an English-speaking driver included; exact model confirmed before booking). Travel date: ___ · Guests: ___ · Days: ___ · Destinations or route: ___ · Preferred vehicle: ___ · Luggage requirements: ___ · Additional requirements: ___",
  trips:
    "Hi Chengdu Journeys, I'm looking at your trips and would like help choosing one. Dates: ___ · Travellers: ___",
  guides:
    "Hi Chengdu Journeys, I read your travel guides and have a question. Dates: ___ · Travellers: ___",
  booking:
    "Hi Chengdu Journeys, I'd like to ask about booking a trip. Trip: ___ · Dates: ___ · Travellers: ___",
  product: (name: string, slug: string) =>
    `Hi Chengdu Journeys, I'd like a quote for "${name}" (${slug}). Dates: ___ · Travellers: ___ · Vehicle preference: ___ · Notes: ___`,
  route: (name: string) =>
    `Hi Chengdu Journeys, I'd like to ask about the "${name}" trip. Dates: ___ · Travellers: ___`,
  guide: (title: string) =>
    `Hi Chengdu Journeys, I read your guide "${title}" and have a question. Dates: ___ · Travellers: ___`,
  travelGuide: (topic: string) =>
    `Hi Chengdu Journeys, I read your Sichuan Travel Guide on "${topic}" and would like help planning. Travel dates: ___ · Travellers: ___ · Places or interests: ___ · Private tour or car and driver: ___`,
  /* English-homepage entry points (Phase 1, English only). Kept alongside the
     older templates so existing locale pages keep their prefilled text. */
  privateCharter:
    "Hi Chengdu Journeys, I'd like a quote for Private Car & Driver in Sichuan (Standard from ¥1,000/day · Premium from ¥1,200/day; exact vehicle model confirmed before booking). Travel date: ___ · Guests: ___ · Days: ___ · Destinations or route: ___ · Preferred vehicle: ___ · Luggage requirements: ___ · Additional requirements: ___",
  dayTrip:
    "Hi Chengdu Journeys, I'd like a quote for a private day trip from Chengdu. Travel date: ___ · Travellers: ___ · Pickup location: ___ · Places we'd like to visit: ___",
  westernSichuan:
    "Hi Chengdu Journeys, I'd like a quote for a Western Sichuan multi-day Private Car & Driver trip. Travel dates: ___ · Travellers: ___ · Days: ___ · Pickup location: ___ · Places we'd like to visit: ___",
  custom:
    "Hi Chengdu Journeys, I'd like help designing a custom private journey. Travel dates: ___ · Travellers: ___ · Days: ___ · Pickup location: ___ · Ideas or places we have in mind: ___",
  smallGroup:
    "Hi Chengdu Journeys, I'd like to ask about your shared group experiences. Experience: ___ · Dates: ___ · Travellers: ___",
} as const;

/**
 * The ways a visitor can reach us, in the order they should appear. One source
 * of truth for the booking page's contact cards and for any structured data
 * that needs to list them.
 */
export type ContactChannel = 'whatsapp' | 'phone' | 'email';

export const contactChannels: {
  key: ContactChannel;
  href: string;
  external: boolean;
  /** i18n key under `booking.*` for the card's label. */
  labelKey: ContactChannel;
}[] = [
  { key: 'whatsapp', href: whatsappLink(WA_INQUIRY.booking), external: true, labelKey: 'whatsapp' },
  { key: 'phone', href: CONTACT.phoneTel, external: false, labelKey: 'phone' },
  { key: 'email', href: `mailto:${CONTACT.email}`, external: false, labelKey: 'email' },
];

/**
 * Social profiles, rendered in the site footer and on the booking page, and
 * declared to Google in the Organization `sameAs` list.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  To change or remove a profile
 * ─────────────────────────────────────────────────────────────────────────
 *  Set a url to null for any platform you no longer want shown — the icon is
 *  then left out entirely, which is better than a link that goes nowhere.
 *
 *  A full URL is preferred, because it is unambiguous. A bare handle also
 *  works if that is quicker — the loader below turns it into the right
 *  profile URL for the platform (with or without a leading '@'):
 *    'https://www.instagram.com/yourhandle/'   or  '@yourhandle'
 *    'https://www.facebook.com/yourpage'       or  'yourpage'
 *    'https://www.tiktok.com/@yourhandle'      or  '@yourhandle'
 */
export type SocialPlatform = 'instagram' | 'facebook' | 'tiktok';

export const SOCIAL: { platform: SocialPlatform; url: string | null }[] = [
  { platform: 'instagram', url: 'https://www.instagram.com/chengdujourneys/' },
  { platform: 'facebook', url: 'https://www.facebook.com/chengdujourneys' },
  { platform: 'tiktok', url: 'https://www.tiktok.com/@chengdujourneys' },
];

/**
 * Normalise a social entry into a link we can actually render, or null when
 * the platform has not been filled in yet. Accepts a full URL or a bare
 * handle (with or without a leading '@') so a half-filled config still works.
 */
export function resolveSocialUrl(platform: SocialPlatform, raw: string | null): string | null {
  if (raw === null) return null;
  const value = raw.trim();
  if (value === '') return null;

  // Already a full address — use as given, but force https.
  if (/^https?:\/\//i.test(value)) return value.replace(/^http:\/\//i, 'https://');

  // Bare handle — strip the sigils and build the canonical profile URL.
  const handle = value.replace(/^@/, '').replace(/^\/+|\/+$/g, '');
  if (handle === '') return null;

  switch (platform) {
    case 'instagram':
      return `https://www.instagram.com/${handle}/`;
    case 'facebook':
      return `https://www.facebook.com/${handle}`;
    case 'tiktok':
      return `https://www.tiktok.com/@${handle}`;
  }
}

/** The social links that are actually configured, ready to render. */
export function activeSocialLinks(): { platform: SocialPlatform; url: string }[] {
  return SOCIAL.flatMap(({ platform, url }) => {
    const resolved = resolveSocialUrl(platform, url);
    return resolved ? [{ platform, url: resolved }] : [];
  });
}

/** Display names, used for the icon's accessible label. */
export const SOCIAL_LABEL: Record<SocialPlatform, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
};
