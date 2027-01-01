import Link from 'next/link';
import type { RegionHubData } from '../../../../content/travel-guide';
import { TRAVEL_GUIDE_ROOT } from '../../../../content/travel-guide';
import { SITE_URL } from '../../../../lib/seo';
import { whatsappLink, WA_INQUIRY } from '../../../../content/company';
import RegionNav from './region-nav';
import '../../../travel-guide.css';

/**
 * Shared template for a region entry page (Around Chengdu, Western Sichuan).
 *
 * Every destination card links only to a published guide or an existing
 * product; places without either are marked "planned" and offer an inquiry
 * instead of a dead link.
 */
export default function RegionHub({ hub, locale }: { hub: RegionHubData; locale: string }) {
  const url = `${SITE_URL}/${locale}${TRAVEL_GUIDE_ROOT}/${hub.slug}`;
  const inquiryHref = whatsappLink(WA_INQUIRY.travelGuide(hub.name));

  const crumbs: { name: string; href?: string }[] = [
    { name: 'Home', href: `/${locale}` },
    { name: 'Sichuan Travel Guide', href: `/${locale}${TRAVEL_GUIDE_ROOT}` },
    { name: hub.name },
  ];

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

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: hub.name,
    description: hub.metaDescription,
    url,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: 'Chengdu Journeys', url: SITE_URL },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: hub.destinations
        .filter((d) => d.guideSlug)
        .map((d, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: d.name,
          url: `${SITE_URL}/${locale}${TRAVEL_GUIDE_ROOT}/${d.guideSlug}`,
        })),
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: hub.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="cj-tg">
      <header className={`cj-tg-region-hero${hub.heroImage ? '' : ' cj-tg-region-hero--type'}`}>
        {hub.heroImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="cj-tg-region-hero-bg"
            src={hub.heroImage}
            alt={hub.heroImageAlt ?? hub.name}
          />
        ) : null}
        <div className="inner">
          <div className="cj-tg-wrap cj-tg-onDark">
            <nav className="cj-tg-crumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span
                  key={`${c.name}-${i}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  {c.href ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                  {i < crumbs.length - 1 ? <span aria-hidden>/</span> : null}
                </span>
              ))}
            </nav>
            <p className="cj-tg-kicker cj-tg-kicker--onDark" style={{ marginTop: 22 }}>
              {hub.number} · Region guide
            </p>
            <h1>{hub.name}</h1>
            <p className="sub">{hub.subtitle}</p>
          </div>
        </div>
        {hub.heroImageCredit ? <p className="credit">{hub.heroImageCredit}</p> : null}
      </header>

      <dl className="cj-tg-facts">
        {hub.quickFacts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="cj-tg-wrap" style={{ paddingTop: 26 }}>
        <RegionNav locale={locale} active={hub.id} />
      </div>

      {hub.notices && hub.notices.length > 0 ? (
        <div className="cj-tg-wrap">
          <div className="cj-tg-notice">
            <h2>Before you travel</h2>
            {hub.notices.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
        </div>
      ) : null}

      <div className="cj-tg-wrap">
        <section className="cj-tg-region-intro">
          <div className="cj-tg-region-intro-grid">
            <div className="lede">
              {hub.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="cj-tg-character">
              {hub.character.map((item) => (
                <div key={item.title} className="cj-tg-character-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="cj-tg-wrap">
        <section className="cj-tg-section" id="destinations">
          <div className="cj-tg-section-head">
            <h2>Places in {hub.name}</h2>
            <p>
              Published guides are marked as such. Places where we can arrange a private car and driver but have not
              yet written a full guide show that honestly.
            </p>
          </div>
          <div className="cj-tg-area-grid">
            {hub.destinations.map((dest) => (
              <article key={dest.name} className="cj-tg-area-card">
                {dest.image ? (
                  <div className="cj-tg-area-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={dest.image} alt={dest.imageAlt ?? dest.name} loading="lazy" />
                    {dest.imageCredit ? <p className="credit">{dest.imageCredit}</p> : null}
                  </div>
                ) : (
                  <div className="cj-tg-area-media cj-tg-area-media--type">
                    <span>{dest.name}</span>
                  </div>
                )}
                <div className="cj-tg-area-body">
                  <span className={`status status--${dest.status}`}>
                    {dest.status === 'guide' ? 'Travel guide' : 'Guide in preparation'}
                  </span>
                  <h3>{dest.name}</h3>
                  <p>{dest.text}</p>
                  <div className="cj-tg-area-actions">
                    {dest.guideSlug ? (
                      <Link href={`/${locale}${TRAVEL_GUIDE_ROOT}/${dest.guideSlug}`}>
                        Read the guide →
                      </Link>
                    ) : null}
                    {dest.productSlug ? (
                      <Link href={`/${locale}/routes/${dest.productSlug}`}>Private tour →</Link>
                    ) : null}
                    {dest.status === 'planned' && !dest.productSlug ? (
                      <a href={inquiryHref} target="_blank" rel="noopener noreferrer">
                        Ask about visiting →
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {hub.planned && hub.planned.length > 0 ? (
        <div className="cj-tg-wrap">
          <section className="cj-tg-section" id="more-places">
            <div className="cj-tg-section-head">
              <h2>More places in the region</h2>
              <p>
                These are not covered by a dedicated guide yet. They can still be worked into a custom itinerary or a
                private car and driver booking — ask us and we will tell you honestly whether they fit your dates.
              </p>
            </div>
            <ul className="cj-tg-planned">
              {hub.planned.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ) : null}

      <div className="cj-tg-wrap">
        <section className="cj-tg-section" id="private-tours">
          <div className="cj-tg-section-head">
            <h2>{hub.products.title}</h2>
            <p>{hub.products.lead}</p>
          </div>
          <div className="cj-tg-tours">
            {hub.products.tours.map((tour) => (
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
          {hub.products.note ? <p className="cj-tg-note">{hub.products.note}</p> : null}
        </section>
      </div>

      <div className="cj-tg-wrap">
        <section className="cj-tg-section" id="itineraries">
          <div className="cj-tg-section-head">
            <h2>Suggested itineraries</h2>
            <p>Starting points, not fixed packages. Mix them, shorten them or add a day.</p>
          </div>
          <div className="cj-tg-itins">
            {hub.itineraries.map((idea) => (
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
                    <Link href={`/${locale}/routes/${idea.routeSlug}`}>Related private tour →</Link>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="cj-tg-wrap">
        <section className="cj-tg-section" id="faq">
          <div className="cj-tg-section-head">
            <h2>Frequently asked questions</h2>
            <p>Practical answers about travelling in {hub.name}.</p>
          </div>
          <div className="cj-tg-faq">
            {hub.faq.map((item) => (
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
      </div>

      <div className="cj-tg-wrap cj-tg-bottom">
        <section className="cj-tg-band" aria-labelledby="tg-region-band-title">
          <div className="cj-tg-band-inner">
            <div>
              <h2 id="tg-region-band-title">Use the guide, then choose how you travel.</h2>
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
                {hub.inquiryLabel} →
              </a>
              <Link className="cj-tg-btn" href={`/${locale}/routes`}>
                Private Tours
              </Link>
              <Link className="cj-tg-btn" href={`/${locale}/routes/private-charter`}>
                Private Car &amp; Driver
              </Link>
            </div>
          </div>
        </section>
        <p className="cj-tg-endnote">
          Opening hours, ticket rules, road conditions and access policies in Sichuan can change. This guide is
          checked periodically, but always confirm current conditions before you travel.
        </p>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </div>
  );
}
