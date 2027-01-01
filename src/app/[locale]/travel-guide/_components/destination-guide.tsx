import Link from 'next/link';
import type { DestinationGuideData } from '../../../../content/travel-guide';
import { destinations, regionNav } from '../../../../content/travel-guide';
import { SITE_URL } from '../../../../lib/seo';
import { whatsappLink, WA_INQUIRY } from '../../../../content/company';
import RegionNav from './region-nav';
import '../../../travel-guide.css';

const toc = [
  { id: 'why-visit', label: 'Why visit' },
  { id: 'attractions', label: 'Main attractions' },
  { id: 'best-time', label: 'Best time' },
  { id: 'getting-there', label: 'Getting there' },
  { id: 'how-many-days', label: 'How many days' },
  { id: 'where-to-stay', label: 'Where to stay' },
  { id: 'what-to-eat', label: 'What to eat' },
  { id: 'travel-tips', label: 'Travel tips' },
  { id: 'itineraries', label: 'Itineraries' },
  { id: 'faq', label: 'FAQ' },
];

/**
 * Shared template for every destination guide.
 *
 * The order follows the brief: hero → intro → why visit → main attractions →
 * best time → getting there → how many days → where to stay → what to eat →
 * travel tips → suggested itineraries → related destinations → related tours
 * → private car entry → FAQ. All copy comes from the typed data module, so
 * pages never reuse one generic body with swapped place names.
 */
export default function DestinationGuide({
  destination,
  locale,
}: {
  destination: DestinationGuideData;
  locale: string;
}) {
  const region = regionNav.find((r) => r.id === destination.region)!;
  const isChengdu = destination.slug === 'chengdu';
  const url = `${SITE_URL}/${locale}/travel-guide/${destination.slug}`;
  const inquiryHref = whatsappLink(WA_INQUIRY.travelGuide(destination.name));
  const charterHref = `/${locale}/routes/private-charter`;

  const crumbs: { name: string; href?: string }[] = [
    { name: 'Home', href: `/${locale}` },
    { name: 'Sichuan Travel Guide', href: `/${locale}/travel-guide` },
  ];
  if (isChengdu) {
    crumbs.push({ name: 'Explore Chengdu' });
  } else {
    crumbs.push({ name: region.label, href: `/${locale}${region.href}` });
    crumbs.push({ name: destination.shortName });
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.href ? `${SITE_URL}${c.href}` : url,
    })),
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: destination.name,
    description: destination.metaDescription,
    image: destination.heroImage
      ? `${SITE_URL}${destination.heroImage}`
      : `${SITE_URL}/images/og-image.png`,
    datePublished: '2027-01-01',
    dateModified: destination.updated,
    inLanguage: 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Chengdu Journeys' },
    publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Chengdu Journeys' },
    about: {
      '@type': 'TouristDestination',
      name: destination.shortName,
      address: { '@type': 'PostalAddress', addressRegion: 'Sichuan', addressCountry: 'CN' },
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: destination.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="cj-tg">
      <header
        className={`cj-tg-dest-hero${destination.heroImage ? '' : ' cj-tg-dest-hero--type'}`}
      >
        {destination.heroImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="cj-tg-dest-hero-bg"
            src={destination.heroImage}
            alt={destination.heroImageAlt ?? destination.name}
            style={destination.heroImagePosition ? { objectPosition: destination.heroImagePosition } : undefined}
          />
        ) : null}
        <div className="inner">
          <div className="cj-tg-wrap cj-tg-onDark">
            <nav className="cj-tg-crumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={`${c.name}-${i}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                  {i < crumbs.length - 1 ? <span aria-hidden>/</span> : null}
                </span>
              ))}
            </nav>
            <p className="cj-tg-kicker cj-tg-kicker--onDark" style={{ marginTop: 22 }}>
              {destination.regionNumber} · {destination.regionLabel}
            </p>
            <h1>{destination.name}</h1>
            <p className="sub">{destination.subtitle}</p>
          </div>
        </div>
        {destination.heroImageCredit ? (
          <p className="credit">{destination.heroImageCredit}</p>
        ) : null}
      </header>

      <dl className="cj-tg-facts">
        {destination.quickFacts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="cj-tg-wrap" style={{ paddingTop: 26 }}>
        <RegionNav locale={locale} active={destination.region} />
      </div>

      {destination.notices && destination.notices.length > 0 ? (
        <div className="cj-tg-wrap">
          <div className="cj-tg-notice">
            <h2>Before you travel</h2>
            {destination.notices.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
        </div>
      ) : null}

      <div className="cj-tg-wrap cj-tg-body">
        <article className="cj-tg-article">
          <div className="cj-tg-lede-block">
            {destination.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* 1 — Why visit */}
          <section className="cj-tg-sec" id="why-visit">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">01</span>
              <h2>Why visit {destination.shortName}</h2>
            </div>
            <p className="cj-tg-sec-lead">{destination.whyVisit.lead}</p>
            <div className="cj-tg-points">
              {destination.whyVisit.points.map((point) => (
                <div key={point.title} className="cj-tg-point">
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2 — Main attractions */}
          <section className="cj-tg-sec" id="attractions">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">02</span>
              <h2>Main attractions</h2>
            </div>
            <p className="cj-tg-sec-lead">{destination.attractions.lead}</p>
            {destination.attractions.groups.map((group) => (
              <div key={group.title} className="cj-tg-group" id={group.id}>
                <h3>{group.title}</h3>
                {group.lead ? <p className="cj-tg-group-lead">{group.lead}</p> : null}
                <div className="cj-tg-items">
                  {group.items.map((item) => (
                    <div key={item.name} className="cj-tg-item">
                      <h4>{item.name}</h4>
                      <p>{item.text}</p>
                      {item.practical ? (
                        <p className="practical">
                          <strong>Practical:</strong> {item.practical}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* 3 — Best time to visit */}
          <section className="cj-tg-sec" id="best-time">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">03</span>
              <h2>Best time to visit</h2>
            </div>
            <p className="cj-tg-sec-lead">{destination.bestTime.lead}</p>
            <div className="cj-tg-seasons">
              {destination.bestTime.seasons.map((s) => (
                <div key={s.label} className="cj-tg-season">
                  <span className="label">{s.label}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
            <p className="cj-tg-note">{destination.bestTime.note}</p>
          </section>

          {/* 4 — How to get there */}
          <section className="cj-tg-sec" id="getting-there">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">04</span>
              <h2>How to get there</h2>
            </div>
            <p className="cj-tg-sec-lead">{destination.gettingThere.lead}</p>
            <div className="cj-tg-rows">
              {destination.gettingThere.options.map((opt) => (
                <div key={opt.mode} className="cj-tg-row">
                  <span className="k">{opt.mode}</span>
                  <p>{opt.detail}</p>
                </div>
              ))}
            </div>
            <p className="cj-tg-note">{destination.gettingThere.note}</p>
          </section>

          {/* 5 — How many days */}
          <section className="cj-tg-sec" id="how-many-days">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">05</span>
              <h2>How many days do you need?</h2>
            </div>
            <p className="cj-tg-sec-lead">{destination.days.lead}</p>
            <div className="cj-tg-rows">
              {destination.days.options.map((opt) => (
                <div key={opt.label} className="cj-tg-row">
                  <span className="k">{opt.label}</span>
                  <div>
                    <h3>{opt.title}</h3>
                    <p>{opt.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6 — Where to stay */}
          <section className="cj-tg-sec" id="where-to-stay">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">06</span>
              <h2>Where to stay</h2>
            </div>
            <p className="cj-tg-sec-lead">{destination.stay.lead}</p>
            <div className="cj-tg-places">
              {destination.stay.areas.map((area) => (
                <div key={area.name} className="cj-tg-place">
                  <h3>{area.name}</h3>
                  <p>{area.text}</p>
                </div>
              ))}
            </div>
            <p className="cj-tg-note">{destination.stay.note}</p>
          </section>

          {/* 7 — What to eat */}
          <section className="cj-tg-sec" id="what-to-eat">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">07</span>
              <h2>What to eat</h2>
            </div>
            <p className="cj-tg-sec-lead">{destination.eat.lead}</p>
            <div className="cj-tg-places">
              {destination.eat.dishes.map((dish) => (
                <div key={dish.name} className="cj-tg-place">
                  <h3>{dish.name}</h3>
                  <p>{dish.text}</p>
                </div>
              ))}
            </div>
            <p className="cj-tg-note">{destination.eat.note}</p>
          </section>

          {/* 8 — Travel tips */}
          <section className="cj-tg-sec" id="travel-tips">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">08</span>
              <h2>Travel tips</h2>
            </div>
            <p className="cj-tg-sec-lead">{destination.tips.lead}</p>
            <ol className="cj-tg-tips">
              {destination.tips.items.map((tip) => (
                <li key={tip.title} className="cj-tg-tip">
                  <h3>{tip.title}</h3>
                  <p>{tip.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 9 — Suggested itineraries */}
          <section className="cj-tg-sec" id="itineraries">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">09</span>
              <h2>Suggested itineraries</h2>
            </div>
            <p className="cj-tg-sec-lead">{destination.itineraries.lead}</p>
            <p className="cj-tg-note">{destination.itineraries.note}</p>
            <div className="cj-tg-itins">
              {destination.itineraries.ideas.map((idea) => (
                <div key={idea.title} className="cj-tg-itin">
                  <div className="cj-tg-itin-head">
                    <h3>{idea.title}</h3>
                    <span className="cj-tg-itin-duration">{idea.duration}</span>
                  </div>
                  <p>{idea.summary}</p>
                  <ol>
                    {idea.stops.map((stop) => (
                      <li key={stop}>{stop}</li>
                    ))}
                  </ol>
                  <div className="cj-tg-itin-foot">
                    <span className="best">{idea.bestFor ?? 'Suggested plan'}</span>
                    {idea.routeSlug ? (
                      <Link href={`/${locale}/routes/${idea.routeSlug}`}>
                        Related private tour →
                      </Link>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 10 — Related destinations */}
          <section className="cj-tg-sec" id="related-destinations">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">10</span>
              <h2>Related destinations</h2>
            </div>
            <div className="cj-tg-related">
              {destination.relatedDestinations.map((rel) => {
                const target = destinations[rel.slug];
                return (
                  <Link key={rel.slug} href={`/${locale}/travel-guide/${target.slug}`}>
                    <strong>{target.shortName}</strong>
                    <span>{rel.note}</span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* 11 — Related private tours */}
          <section className="cj-tg-sec" id="related-tours">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">11</span>
              <h2>Related private tours</h2>
            </div>
            {destination.relatedTours.length > 0 ? (
              <>
                <p className="cj-tg-sec-lead">
                  Published private itineraries that match this destination. Each is quoted for your dates and group,
                  with inclusions confirmed in writing before booking.
                </p>
                <div className="cj-tg-tours">
                  {destination.relatedTours.map((tour) => (
                    <Link
                      key={tour.routeSlug}
                      className="cj-tg-tour"
                      href={`/${locale}/routes/${tour.routeSlug}`}
                    >
                      <span className="txt">
                        <strong>{tour.name}</strong>
                        <span>{tour.note}</span>
                      </span>
                      <span className="go">View itinerary →</span>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="cj-tg-notice">
                <h3>No fixed tour published for this destination</h3>
                <p>
                  We do not currently sell a set private tour for {destination.shortName}, and we would rather tell
                  you that than advertise a product that does not exist. If you would like a private car and driver or
                  a tailor-made plan for this area, send us your dates and we will confirm what can be arranged.
                </p>
                <p style={{ marginTop: 12 }}>
                  <a className="cj-tg-btn cj-tg-btn--ghost" href={inquiryHref} target="_blank" rel="noopener noreferrer">
                    {destination.inquiryLabel} →
                  </a>
                </p>
              </div>
            )}

            {destination.alsoRelevant && destination.alsoRelevant.length > 0 ? (
              <>
                <h3 className="cj-tg-sub">Also relevant</h3>
                <div className="cj-tg-tours">
                  {destination.alsoRelevant.map((tour) => (
                    <Link
                      key={tour.routeSlug}
                      className="cj-tg-tour"
                      href={`/${locale}/routes/${tour.routeSlug}`}
                    >
                      <span className="txt">
                        <strong>{tour.name}</strong>
                        <span>{tour.note}</span>
                      </span>
                      <span className="go">View details →</span>
                    </Link>
                  ))}
                </div>
              </>
            ) : null}
          </section>

          {/* 12 — Private Car & Driver */}
          <section className="cj-tg-sec" id="private-car-driver">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">12</span>
              <h2>Private Car &amp; Driver</h2>
            </div>
            <div className="cj-tg-charter">
              <h3>A private vehicle for your group only</h3>
              <p>
                If you prefer to explore without a fixed group itinerary, Chengdu Journeys offers a Private Car &amp;
                Driver service from Chengdu. Standard comes with a Chinese-speaking driver; Premium includes an
                English-speaking driver by default. The daily allowance is up to 300 km or 9 hours, whichever comes
                first, and fuel and tolls are included.
              </p>
              <p>
                Exact vehicle model and driver language availability are confirmed in writing before booking. A driver
                is not a tour guide; a professional English-speaking guide can be arranged separately.
              </p>
              <div className="cj-tg-charter-actions">
                <Link className="cj-tg-btn cj-tg-btn--ghost" href={charterHref}>
                  Compare private car tiers →
                </Link>
                <a
                  className="cj-tg-textlink"
                  href={whatsappLink(WA_INQUIRY.charter)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask for a car quote →
                </a>
              </div>
            </div>
          </section>

          {/* 13 — FAQ */}
          <section className="cj-tg-sec" id="faq">
            <div className="cj-tg-sec-head">
              <span className="cj-tg-sec-num">13</span>
              <h2>Frequently asked questions</h2>
            </div>
            <div className="cj-tg-faq">
              {destination.faq.map((item) => (
                <details key={item.q}>
                  <summary>
                    <h3>{item.q}</h3>
                    <span className="pm" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </article>

        <aside className="cj-tg-aside" aria-label="Trip planning">
          <div className="cj-tg-planner">
            <p className="label">Plan this trip</p>
            <h2>Make it a private journey</h2>
            <p>
              This guide is free and independent. If you would like help turning it into a route, we can quote a
              published private tour or a private car and driver for your dates.
            </p>
            {destination.relatedTours.length > 0 ? (
              <div className="cj-tg-planner-links">
                {destination.relatedTours.map((tour) => (
                  <Link key={tour.routeSlug} href={`/${locale}/routes/${tour.routeSlug}`}>
                    {tour.name}
                    <span>Private tour · quoted for your group</span>
                  </Link>
                ))}
              </div>
            ) : null}
            <a
              className="cj-tg-btn cj-tg-btn--block"
              href={inquiryHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {destination.inquiryLabel} →
            </a>
            <div className="cj-tg-toc">
              <p>On this page</p>
              <ul>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <div className="cj-tg-wrap cj-tg-bottom">
        <section className="cj-tg-band" aria-labelledby="tg-dest-band-title">
          <div className="cj-tg-band-inner">
            <div>
              <h2 id="tg-dest-band-title">Use the guide, then choose how you travel.</h2>
              <p>
                The Travel Guide is free travel information. Private Tours are complete named itineraries quoted for
                your dates; Private Car &amp; Driver is vehicle and driver only. We confirm what is included in
                writing before you book.
              </p>
            </div>
            <div className="cj-tg-band-actions">
              <a
                className="cj-tg-btn cj-tg-btn--solid"
                href={inquiryHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on WhatsApp
              </a>
              <Link className="cj-tg-btn" href={`/${locale}/routes`}>
                Private Tours
              </Link>
              <Link className="cj-tg-btn" href={charterHref}>
                Private Car &amp; Driver
              </Link>
            </div>
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </div>
  );
}
