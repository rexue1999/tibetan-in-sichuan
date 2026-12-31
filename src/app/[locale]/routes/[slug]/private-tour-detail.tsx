import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { whatsappLink, WA_INQUIRY } from '../../../../content/company';
import { charterRoute, privateTours, type RouteMeta } from '../../../../content/routes';
import '../../../private-tour.css';

type Stop = { label: string; title: string; text: string };
type Faq = { q: string; a: string };
type ProductCopy = {
  name: string;
  tagline: string;
  duration: string;
  routeLine: string;
  eyebrow: string;
  description: string;
  notice?: string;
  cardHighlights: string[];
  highlights: string[];
  itinerarySuggested: boolean;
  itinerary: Stop[];
  bestSeason: string[];
  bestSeasonShort: string;
  bestTime: string;
  seasonalNotes: string[];
  accommodation?: { title: string; text: string };
  included: string[];
  notIncluded: string[];
  faq: Faq[];
  boundaries: string[];
  pricing: { title: string; text: string; note: string };
  cta: string;
  bookingLink: string;
  imageCaption: string;
};

/**
 * Shared detail template for every named private tour under
 * `/<locale>/routes/<slug>`.
 *
 * One visual structure for all ten products:
 *   Tour Overview → Duration / Route / Best Season → Day-by-day Itinerary →
 *   Highlights → Best Time to Visit → Seasonal Notes → Accommodation (only
 *   when confirmed) → What's Included → What's Not Included → Important Notes
 *   → FAQ → Other private tours → Request a Quote.
 *
 * Every product's actual content stays independent in `messages/*.json` under
 * `privateTours.<key>`. These are quoted-on-request private itineraries, not
 * small-group departures and not the per-day charter service.
 */
export default async function PrivateTourDetail({
  locale,
  route,
}: {
  locale: string;
  route: RouteMeta;
}) {
  const t = await getTranslations({ locale, namespace: 'privateTours' });
  const ten = await getTranslations({ locale: 'en', namespace: 'privateTours' });

  const labels = {
    overview: t('labels.overview' as any),
    duration: t('labels.duration' as any),
    route: t('labels.route' as any),
    itinerary: t('labels.itinerary' as any),
    suggestedItinerary: t('labels.suggestedItinerary' as any),
    suggestedNote: t('labels.suggestedNote' as any),
    highlights: t('labels.highlights' as any),
    bestTime: t('labels.bestTime' as any),
    seasonalNotes: t('labels.seasonalNotes' as any),
    accommodation: t('labels.accommodation' as any),
    included: t('labels.included' as any),
    notIncluded: t('labels.notIncluded' as any),
    importantNotes: t('labels.importantNotes' as any),
    faq: t('labels.faq' as any),
    related: t('labels.related' as any),
    quote: t('labels.quote' as any),
    allTrips: t('labels.allTrips' as any),
    pricing: t('labels.pricing' as any),
    bestSeason: t('labels.bestSeason' as any),
    quickFacts: t('labels.quickFacts' as any),
    pricingCharterLink: t('labels.pricingCharterLink' as any),
  };

  const p = (t.raw(route.key) as unknown as ProductCopy) ?? null;
  if (!p) return null;

  const enName = (ten.raw(route.key) as unknown as ProductCopy)?.name ?? p.name;
  // The product name AND slug travel with the WhatsApp quote request so the
  // team can identify the route in the existing inquiry / ops notes workflow.
  const quoteHref = whatsappLink(WA_INQUIRY.product(enName, route.slug));
  // Client-side hash keeps the booking page's HTML (and canonical) identical
  // for every visitor while still pre-selecting this itinerary on arrival.
  const bookingHref = `/${locale}/booking#product=${encodeURIComponent(route.slug)}`;
  const related = privateTours.filter((r) => r.slug !== route.slug);

  return (
    <article className="cj-pt">
      {/* Hero image, product title and introduction */}
      <header className="cj-pt-hero">
        <div className="cj-pt-hero-bg" style={{ backgroundImage: `url(${route.image})` }} />
        <div className="cj-pt-hero-scrim" aria-hidden />
        <div className="cj-pt-hero-inner">
          <p className="cj-pt-hero-kicker">{p.eyebrow}</p>
          <h1>{p.name}</h1>
          <p className="cj-pt-hero-tagline">{p.tagline}</p>
          <div className="cj-pt-hero-meta">
            <span>{labels.duration}: {p.duration}</span>
            <span>{p.routeLine}</span>
            <span>{labels.bestSeason}: {p.bestSeasonShort}</span>
          </div>
          <p className="cj-pt-hero-caption">{p.imageCaption}</p>
        </div>
      </header>

      <div className="cj-pt-body">
        {/* 1 — Tour Overview */}
        <section className="cj-pt-sec cj-pt-sec--first" id="overview">
          <div className="cj-pt-sec-head">
            <h2>{labels.overview}</h2>
          </div>
          <p className="cj-pt-lead">{p.description}</p>
          {p.notice && <p className="cj-pt-notice">{p.notice}</p>}

          <h3 className="cj-pt-subhead">{labels.quickFacts}</h3>
          <div className="cj-pt-quick">
            <div className="cj-pt-quick-card">
              <p className="k">{labels.duration}</p>
              <p className="v">{p.duration}</p>
            </div>
            <div className="cj-pt-quick-card">
              <p className="k">{labels.route}</p>
              <p className="v">{p.routeLine}</p>
            </div>
            <div className="cj-pt-quick-card">
              <p className="k">{labels.bestSeason}</p>
              <p className="v">{p.bestSeasonShort}</p>
            </div>
          </div>
        </section>

        {/* 2 — Day-by-day itinerary */}
        <section className="cj-pt-sec" id="itinerary">
          <div className="cj-pt-sec-head">
            <h2>{labels.itinerary}</h2>
            <span className="kicker">
              {p.itinerarySuggested ? labels.suggestedItinerary : p.duration}
            </span>
          </div>
          {p.itinerarySuggested && <p className="cj-pt-duration-note">{labels.suggestedNote}</p>}
          <div className="cj-pt-stops">
            {p.itinerary.map((stop, i) => (
              <div key={`${stop.label}-${i}`} className="cj-pt-stop">
                <p className="label">{stop.label}</p>
                <div>
                  <h3>{stop.title}</h3>
                  <p>{stop.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3 — Highlights */}
        <section className="cj-pt-sec" id="highlights">
          <div className="cj-pt-sec-head">
            <h2>{labels.highlights}</h2>
          </div>
          <ul className="cj-pt-highlights">
            {p.highlights.map((h) => (
              <li key={h}>
                <span className="mark" aria-hidden>✦</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4 — Best Time to Visit + Seasonal Notes */}
        <section className="cj-pt-sec" id="best-time">
          <div className="cj-pt-sec-head">
            <h2>{labels.bestTime}</h2>
            <span className="kicker">{labels.bestSeason}: {p.bestSeasonShort}</span>
          </div>
          <div className="cj-pt-season-chips">
            {p.bestSeason.map((s) => (
              <span key={s} className="cj-pt-season-chip">{s}</span>
            ))}
          </div>
          <p className="cj-pt-lead cj-pt-lead--sm">{p.bestTime}</p>
          <h3 className="cj-pt-subhead">{labels.seasonalNotes}</h3>
          <ul className="cj-pt-boundaries">
            {p.seasonalNotes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </section>

        {/* 5 — Accommodation (only rendered when confirmed) */}
        {p.accommodation && (
          <section className="cj-pt-sec" id="accommodation">
            <div className="cj-pt-sec-head">
              <h2>{labels.accommodation}</h2>
            </div>
            <div className="cj-pt-accommodation">
              <h3>{p.accommodation.title}</h3>
              <p>{p.accommodation.text}</p>
            </div>
          </section>
        )}

        {/* 6 — What's Included */}
        <section className="cj-pt-sec" id="included">
          <div className="cj-pt-sec-head">
            <h2>{labels.included}</h2>
          </div>
          <ul className="cj-pt-boundaries">
            {p.included.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        {/* 7 — What's Not Included */}
        <section className="cj-pt-sec" id="not-included">
          <div className="cj-pt-sec-head">
            <h2>{labels.notIncluded}</h2>
          </div>
          <ul className="cj-pt-boundaries">
            {p.notIncluded.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        {/* 8 — Important Notes */}
        <section className="cj-pt-sec" id="important-notes">
          <div className="cj-pt-sec-head">
            <h2>{labels.importantNotes}</h2>
          </div>
          <ul className="cj-pt-boundaries">
            {p.boundaries.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </section>

        {/* 9 — FAQ */}
        <section className="cj-pt-sec" id="faq">
          <div className="cj-pt-sec-head">
            <h2>{labels.faq}</h2>
          </div>
          <div className="cj-pt-faq">
            {p.faq.map((item) => (
              <div key={item.q} className="cj-pt-faq-item">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 10 — Other private tours */}
        {related.length > 0 && (
          <aside className="cj-pt-sec" aria-labelledby="pt-related-title">
            <div className="cj-pt-sec-head">
              <h2 id="pt-related-title">{labels.related}</h2>
            </div>
            <div className="cj-pt-related">
              {related.map((r) => {
                const rp = t.raw(r.key) as unknown as ProductCopy;
                return (
                  <Link key={r.slug} href={`/${locale}/routes/${r.slug}`}>
                    <span className="k">{rp.duration}</span>
                    <span className="n">{rp.name}</span>
                    <span className="go">{labels.allTrips} →</span>
                  </Link>
                );
              })}
            </div>
          </aside>
        )}

        {/* 11 — Request a Quote CTA */}
        <section className="cj-pt-sec" id="quote">
          <div className="cj-pt-sec-head">
            <h2>{labels.pricing}</h2>
          </div>
          <div className="cj-pt-pricebox">
            <h3>{p.pricing.title}</h3>
            <p>{p.pricing.text}</p>
            <p className="fine">{p.pricing.note}</p>
            <p className="cj-pt-tierlink">
              <Link href={`/${locale}/routes/${charterRoute.slug}#tiers`}>
                {labels.pricingCharterLink} <span aria-hidden>→</span>
              </Link>
            </p>
            <div className="cj-pt-actions">
              <a
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="cj-pt-btn cj-pt-btn--light"
              >
                {p.cta} <span aria-hidden>→</span>
              </a>
              <Link href={bookingHref} className="cj-pt-textlink">
                {p.bookingLink} <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <div className="cj-pt-actions">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-pt-btn"
            >
              {p.cta} <span aria-hidden>→</span>
            </a>
            <Link href={`/${locale}/routes`} className="cj-pt-textlink">
              ← {labels.allTrips}
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
