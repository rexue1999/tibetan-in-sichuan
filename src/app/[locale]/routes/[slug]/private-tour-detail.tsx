import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { whatsappLink, WA_INQUIRY } from '../../../../content/company';
import { charterRoute, privateTours, type RouteMeta } from '../../../../content/routes';
import '../../../private-tour.css';

type Stop = { label: string; title: string; text: string };
type Vehicle = { name: string; model: string; text: string };
type ProductCopy = {
  name: string;
  tagline: string;
  duration: string;
  routeLine: string;
  eyebrow: string;
  description: string;
  highlights: string[];
  itinerary: Stop[];
  suitableFor: string;
  vehicles: Vehicle[];
  vehicleNote: string;
  pricing: { title: string; text: string; note: string };
  boundaries: string[];
  cta: string;
  bookingLink: string;
  imageCaption: string;
};

/**
 * Dedicated detail page for the two named private tours:
 *   /<locale>/routes/xiling-snow-mountain-private-day-trip
 *   /<locale>/routes/guergou-hot-springs-bipenggou-private-tour
 *
 * They are private, quoted-on-request itineraries — not small-group departures
 * and not the per-day charter — so they get their own template instead of the
 * per-person price / fixed-departure layout used by routes 1–3. All copy lives
 * in `messages/*.json` under `privateTours.<key>` and `privateTours.labels`.
 */
export default async function PrivateTourDetail({
  locale,
  route,
}: {
  locale: string;
  route: RouteMeta;
}) {
  const t = await getTranslations({ locale, namespace: 'privateTours' });
  const tr = await getTranslations({ locale, namespace: 'routes' });
  const ten = await getTranslations({ locale: 'en', namespace: 'privateTours' });

  const labels = {
    itinerary: t('labels.itinerary' as any),
    highlights: t('labels.highlights' as any),
    suitableFor: t('labels.suitableFor' as any),
    vehicles: t('labels.vehicles' as any),
    vehicleNote: t('labels.vehicleNote' as any),
    pricing: t('labels.pricing' as any),
    boundaries: t('labels.boundaries' as any),
    related: t('labels.related' as any),
    duration: t('labels.duration' as any),
    quote: t('labels.quote' as any),
    allTrips: t('labels.allTrips' as any),
    pricingLabel: tr('labels.price' as any),
  };

  const p = (t.raw(route.key) as unknown as ProductCopy) ?? null;
  if (!p) return null;

  const enName = (ten.raw(route.key) as unknown as ProductCopy)?.name ?? p.name;
  // The product name AND slug travel with the WhatsApp quote request so the
  // team can identify the route in the existing inquiry / ops notes workflow.
  const quoteHref = whatsappLink(WA_INQUIRY.product(enName, route.slug));
  const bookingHref = `/${locale}/booking?product=${encodeURIComponent(route.slug)}`;
  const related = [
    charterRoute,
    ...privateTours.filter((r) => r.slug !== route.slug),
  ];

  return (
    <article className="cj-pt">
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
          </div>
          <p className="cj-pt-hero-caption">{p.imageCaption}</p>
        </div>
      </header>

      <div className="cj-pt-body">
        <p className="cj-pt-lead">{p.description}</p>

        <div className="cj-pt-quick">
          <div className="cj-pt-quick-card">
            <p className="k">{labels.duration}</p>
            <p className="v">{p.duration}</p>
          </div>
          <div className="cj-pt-quick-card">
            <p className="k">{labels.pricingLabel}</p>
            <p className="v">{p.pricing.note}</p>
          </div>
          <div className="cj-pt-quick-card">
            <p className="k">{labels.vehicles}</p>
            <p className="v">{p.vehicles.map((v) => v.name).join(' · ')}</p>
          </div>
        </div>

        {/* Itinerary */}
        <section className="cj-pt-sec" id="itinerary">
          <div className="cj-pt-sec-head">
            <h2>{labels.itinerary}</h2>
            <span className="kicker">{p.duration}</span>
          </div>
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

        {/* Highlights */}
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

        {/* Suitable for */}
        <section className="cj-pt-sec" id="suitable-for">
          <div className="cj-pt-sec-head">
            <h2>{labels.suitableFor}</h2>
          </div>
          <p className="cj-pt-note">{p.suitableFor}</p>
        </section>

        {/* Vehicles */}
        <section className="cj-pt-sec" id="vehicles">
          <div className="cj-pt-sec-head">
            <h2>{labels.vehicles}</h2>
          </div>
          <div className="cj-pt-vehicles">
            {p.vehicles.map((v) => (
              <div key={v.name} className="cj-pt-vehicle">
                <h3>{v.name}</h3>
                <p className="model">{v.model}</p>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
          <p className="cj-pt-note">{labels.vehicleNote}: {p.vehicleNote}</p>
        </section>

        {/* Quote & boundaries */}
        <section className="cj-pt-sec" id="quote">
          <div className="cj-pt-sec-head">
            <h2>{labels.pricing}</h2>
          </div>
          <div className="cj-pt-pricebox">
            <h3>{p.pricing.title}</h3>
            <p>{p.pricing.text}</p>
            <p className="fine">{p.pricing.note}</p>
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
        </section>

        {/* Important details — same section hierarchy as every other block */}
        <section className="cj-pt-sec" id="important-details">
          <div className="cj-pt-sec-head">
            <h2>{labels.boundaries}</h2>
          </div>
          <ul className="cj-pt-boundaries">
            {p.boundaries.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        {/* Related experiences */}
        <aside className="cj-pt-sec" aria-labelledby="pt-related-title">
          <div className="cj-pt-sec-head">
            <h2 id="pt-related-title">{labels.related}</h2>
          </div>
          <div className="cj-pt-related">
            {related.map((r) => (
              <Link key={r.slug} href={`/${locale}/routes/${r.slug}`}>
                <span className="k">{tr(`${r.key}.duration` as any)}</span>
                <span className="n">{tr(`${r.key}.name` as any)}</span>
                <span className="go">{labels.allTrips} →</span>
              </Link>
            ))}
          </div>
        </aside>

        <div className="cj-pt-actions" style={{ marginTop: 48 }}>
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
      </div>
    </article>
  );
}
