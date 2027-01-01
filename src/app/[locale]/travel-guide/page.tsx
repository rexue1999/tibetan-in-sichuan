import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import {
  TRAVEL_GUIDE_ROOT,
  TRAVEL_GUIDE_UPDATED,
  hubDestinations,
  regionCards,
} from '../../../content/travel-guide';
import { SITE_URL } from '../../../lib/seo';
import { whatsappLink, WA_INQUIRY } from '../../../content/company';
import RegionNav from './_components/region-nav';
import { travelGuideMetadata } from './_components/seo';
import '../../travel-guide.css';

/**
 * Sichuan Travel Guide hub (English-only, Phase 1).
 *
 * The guide is free destination information and is kept separate from the
 * paid services: Private Tours are named itineraries, Private Car & Driver is
 * vehicle and driver only. Every link below points at a page that exists.
 */
export function generateStaticParams() {
  return [{ locale: 'en' }];
}

export const dynamicParams = false;

export function generateMetadata(): Metadata {
  return travelGuideMetadata({
    title: 'Sichuan Travel Guide: Chengdu, Day Trips & the West | Chengdu Journeys',
    description:
      'Free Sichuan travel guides: Chengdu, day trips around the city, and the mountains and Tibetan valleys of Western Sichuan — seasons, days and transport.',
    path: TRAVEL_GUIDE_ROOT,
    keywords: [
      'Sichuan travel guide',
      'Chengdu travel guide',
      'Western Sichuan travel guide',
      'day trips from Chengdu',
      'Sichuan itinerary ideas',
    ],
  });
}

const DEST_COUNT = hubDestinations.length;
const REGION_COUNT = regionCards.length;

const hubFaq = [
  {
    q: 'Do I need to book a tour to use this Sichuan travel guide?',
    a: 'No. The Travel Guide is free, independent information. You can plan a trip on your own with it, and nothing on these pages requires a booking. Private Tours and Private Car & Driver are separate services if you decide you want help on the ground.',
  },
  {
    q: 'What is the difference between the Travel Guide, Private Tours and Private Car & Driver?',
    a: 'The Travel Guide is free destination advice. Private Tours are named, complete itineraries with a private vehicle and driver, quoted for your dates and group. Private Car & Driver is vehicle and driver only, with no fixed itinerary. We publish a private tour only where we actually run it.',
  },
  {
    q: 'Which parts of Sichuan does the guide cover?',
    a: 'Three regions: Chengdu itself, the day trips and short breaks around Chengdu such as Dujiangyan, Leshan and Mount Emei, and Western Sichuan — the mountains, grasslands and Tibetan valleys of Ganzi and Aba. Each region has its own entry page and a set of destination guides.',
  },
  {
    q: 'Is the Sichuan Travel Guide available in other languages?',
    a: 'Phase 1 of the Travel Guide is published in English only, so there are no Spanish, Thai or Chinese versions of these pages yet. Our main website, booking page and private tour pages are available in English, Spanish, Thai and Chinese.',
  },
];

export default function TravelGuideHubPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (locale !== 'en') notFound();
  setRequestLocale(locale);

  const inquiryHref = whatsappLink(WA_INQUIRY.general);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/${locale}` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Sichuan Travel Guide',
        item: `${SITE_URL}/${locale}${TRAVEL_GUIDE_ROOT}`,
      },
    ],
  };

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Sichuan Travel Guide',
    description:
      'Free destination guides to Chengdu, the day trips around Chengdu and Western Sichuan.',
    url: `${SITE_URL}/${locale}${TRAVEL_GUIDE_ROOT}`,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: 'Chengdu Journeys', url: SITE_URL },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: regionCards.map((region, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: region.name,
        url: `${SITE_URL}/${locale}${region.href}`,
      })),
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: hubFaq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="cj-tg">
      <header className="cj-tg-hub-hero">
        <div className="cj-tg-wrap">
          <nav className="cj-tg-crumbs" aria-label="Breadcrumb" style={{ paddingTop: 0, marginBottom: 26 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Link href={`/${locale}`}>Home</Link>
              <span aria-hidden>/</span>
              <span aria-current="page">Sichuan Travel Guide</span>
            </span>
          </nav>
          <p className="cj-tg-kicker">Chengdu Journeys · Travel Guide</p>
          <h1>Sichuan Travel Guide</h1>
          <p className="sub">
            Explore Chengdu, discover its surroundings, and venture into Western Sichuan.
          </p>
          <p className="lede">
            Planning a trip to Sichuan usually starts with the same questions: how many days does Chengdu need, which
            day trips are actually worth the drive, and how do you get into the mountains of the west without
            overpaying or rushing. This guide answers those one destination at a time — free, independent and
            written by people based in Chengdu.
          </p>
          <div className="cj-tg-hub-meta">
            <span>{REGION_COUNT} regions</span>
            <span>{DEST_COUNT} destination guides</span>
            <span>Free to read</span>
            <span>Updated {TRAVEL_GUIDE_UPDATED}</span>
          </div>
        </div>
      </header>

      <div className="cj-tg-wrap">
        <RegionNav locale={locale} />
      </div>

      <div className="cj-tg-wrap">
        <div className="cj-tg-region-stack">
          {regionCards.map((region) => (
            <article key={region.id} className="cj-tg-region-card">
              <div className="cj-tg-region-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={region.image} alt={region.imageAlt} loading="lazy" />
                {region.imageCredit ? <p className="credit">{region.imageCredit}</p> : null}
              </div>
              <div className="cj-tg-region-body">
                <p className="num">{region.number}</p>
                <h2>{region.name}</h2>
                <p className="tagline">{region.tagline}</p>
                <p className="desc">{region.description}</p>
                <div className="cj-tg-region-links">
                  {region.links.map((link) => (
                    <Link key={link.href} href={`/${locale}${link.href}`}>
                      {link.label}
                    </Link>
                  ))}
                </div>
                <Link className="cta" href={`/${locale}${region.href}`}>
                  Open the {region.name} guide <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="cj-tg-wrap">
        <section className="cj-tg-section" id="destinations">
          <div className="cj-tg-section-head">
            <h2>Destination guides</h2>
            <p>
              Each guide covers why to go, what to see, the best time of year, how many days to allow, where to stay,
              what to eat and the practical details in between.
            </p>
          </div>
          <div className="cj-tg-dest-grid">
            {hubDestinations.map((dest) => (
              <Link
                key={dest.slug}
                className="cj-tg-dest-card"
                href={`/${locale}${TRAVEL_GUIDE_ROOT}/${dest.slug}`}
              >
                {dest.image ? (
                  <div className="cj-tg-dest-thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={dest.image} alt={dest.imageAlt ?? dest.name} loading="lazy" />
                    {dest.imageCredit ? <p className="credit">{dest.imageCredit}</p> : null}
                  </div>
                ) : (
                  <div className="cj-tg-dest-thumb cj-tg-dest-thumb--type">
                    <span>{dest.name}</span>
                  </div>
                )}
                <div className="cj-tg-dest-body">
                  <p className="region">{dest.region}</p>
                  <h3>{dest.name}</h3>
                  <p>{dest.note}</p>
                  <span className="go">Read the guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="cj-tg-wrap">
        <section className="cj-tg-section" id="how-to-use">
          <div className="cj-tg-section-head">
            <h2>Three different things, clearly separated</h2>
            <p>
              The guide is free information. If you want us to arrange part of the trip, there are two distinct
              services — and we keep the line between them clear.
            </p>
          </div>
          <div className="cj-tg-lanes">
            <div className="cj-tg-lane">
              <span className="n">01</span>
              <h3>Travel Guide</h3>
              <p>
                Free destination articles like this one. We do not sell anything on these pages; they exist to help
                you plan, whether you travel with us or on your own.
              </p>
              <Link href="#destinations">Browse destinations →</Link>
            </div>
            <div className="cj-tg-lane">
              <span className="n">02</span>
              <h3>Private Tours</h3>
              <p>
                Named, complete itineraries with a private vehicle, driver and a planned route — quoted for your
                dates and group size. Published only where we actually run the tour.
              </p>
              <Link href={`/${locale}/routes`}>See the private tours →</Link>
            </div>
            <div className="cj-tg-lane">
              <span className="n">03</span>
              <h3>Private Car &amp; Driver</h3>
              <p>
                Vehicle and driver only, by the day. Standard with a Chinese-speaking driver or Premium with an
                English-speaking driver by default. No fixed itinerary — you decide where to stop.
              </p>
              <Link href={`/${locale}/routes/private-charter`}>Compare car and driver →</Link>
            </div>
          </div>
        </section>
      </div>

      <div className="cj-tg-wrap">
        <section className="cj-tg-section" id="faq">
          <div className="cj-tg-section-head">
            <h2>Frequently asked questions</h2>
            <p>About this guide and how it relates to our private tours and car service.</p>
          </div>
          <div className="cj-tg-faq">
            {hubFaq.map((item) => (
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
        <section className="cj-tg-band" aria-labelledby="tg-hub-band-title">
          <div className="cj-tg-band-inner">
            <div>
              <h2 id="tg-hub-band-title">Have a question the guide does not answer?</h2>
              <p>
                Tell us your dates, group size and what you would like to see. We are based in Chengdu and answer
                personally — whether you need a private tour, a car and driver, or just a sanity check on your plan.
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
              <Link className="cj-tg-btn" href={`/${locale}/routes/private-charter`}>
                Private Car &amp; Driver
              </Link>
            </div>
          </div>
        </section>
        <p className="cj-tg-endnote">
          The Sichuan Travel Guide is free editorial content. Private Tours and Private Car &amp; Driver are separate
          services with their own inclusions, confirmed in writing before booking. Opening hours, ticket rules and
          access policies can change — always check current conditions before you travel.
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
