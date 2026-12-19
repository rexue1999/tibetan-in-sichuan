import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '../../i18n';
import { SITE_URL, OG_LOCALES, buildLocalizedAlternates } from '../../lib/seo';
import { LOCALE_HTML_LANG } from '../../lib/locale';
import '../globals.css';
import '../tokens.css';
import MobileMenu from './mobile-menu';
import InquiryBar from './inquiry-bar';
import { SocialLinks } from '../../components/SocialLinks';
import { activeSocialLinks, CONTACT } from '../../content/company';

/*
  Enumerate the locales at build time so every public page under `[locale]`
  is prerendered and can be served from the CDN cache. Without this, the
  dynamic segment has no params to build from and each request renders on the
  server (the old `Cache-Control: no-store`, ~1.2s TTFB).
*/
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/*
  Only the locales generated above are valid. With `dynamicParams = true`
  (the default) an unknown segment like /llms.txt would still render on
  demand — the `notFound()` guard below caught it, but as a client-side error
  shell. `false` rejects it at the router, before any page renders.
*/
export const dynamicParams = false;

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const ts = await getTranslations({ locale, namespace: 'seo' });
  const tp = await getTranslations({ locale, namespace: 'seoPages' });

  const title = tp('homeTitle');
  const description = tp('homeDesc');

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: buildLocalizedAlternates(locale, ''),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}`,
      siteName: 'Chengdu Journeys',
      locale: OG_LOCALES[locale] ?? 'en_US',
      alternateLocale: locales.filter((loc) => loc !== locale).map((loc) => OG_LOCALES[loc]),
      type: 'website',
      images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/og-image.png'],
    },
    robots: { index: true, follow: true },
    verification: { google: 'PxCoM2vTKeM9_A0VDPQSkVSZjhaTof13lLe7VPGXlEA' },
  };
}

function LangSwitcher({ locale }: { locale: string }) {
  return (
    /*
      Tighter on phones: the four chips plus the burger have to share the row
      with the wordmark, and at 320px every pixel counts. `gap-0.5` + `px-1.5`
      on small screens keeps all four codes tappable without wrapping.
    */
    <div className="flex items-center gap-0.5 sm:gap-1 text-[11px] sm:text-xs shrink-0">
      {locales.map((loc) => (
        <Link
          key={loc}
          href={`/${loc}`}
          className={`px-1.5 sm:px-2 py-1 rounded transition-colors ${
            loc === locale
              ? 'bg-[#8C3B2E] text-white'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          {loc.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

const navLinks = [
  // "Trips" points at the routes hub — a real index page — not at the
  // homepage's #trips anchor, which is invisible to the nav from inner pages.
  { href: '/routes', key: 'trips' },
  // The three-region block is the argument the whole site rests on, so it gets
  // a top-level entry rather than sitting buried below the fold.
  { href: '/#three', key: 'three' },
  { href: '/guides', key: 'guides' },
  { href: '/about', key: 'about' },
  { href: '/reviews', key: 'reviews' },
  { href: '/booking', key: 'contact' },
] as const;

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages({ locale });
  const t = await getTranslations({ locale, namespace: 'nav' });
  const ts = await getTranslations({ locale, namespace: 'seoPages' });
  const tf = await getTranslations({ locale, namespace: 'footer' });

  // Soft-404 guard. Paths that skip the i18n middleware (anything containing a
  // dot, e.g. /llms.txt or /foo.bar) fall through to this dynamic segment with
  // the first segment as `locale`; next-intl then silently falls back to `en`
  // and the homepage renders with HTTP 200. Any segment that is not a real
  // locale must be a genuine 404 instead.
  if (!locales.includes(locale as Locale)) notFound();

  // Enables static rendering for every next-intl call made below this point
  // (getMessages/getTranslations without an explicit locale read request
  // headers, which would opt the whole subtree into dynamic rendering).
  setRequestLocale(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Chengdu Journeys',
        alternateName: '成都旅程',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.svg`,
          caption: 'Chengdu Journeys',
        },
        description:
          messages.seo?.description ||
          'Small-group journeys from Chengdu into Tibetan culture and Western China',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Chengdu',
          addressRegion: 'Sichuan',
          addressCountry: 'CN',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: CONTACT.phone,
          email: CONTACT.email,
          availableLanguage: ['English', 'Chinese', 'Thai', 'Spanish', 'Tibetan'],
        },
        // Only official social profiles belong here. A WhatsApp chat link is a
        // contact channel, not an identity profile — it is already declared in
        // `contactPoint` above and was previously polluting `sameAs`.
        sameAs: activeSocialLinks().map(({ url }) => url),
      },
      {
        '@type': 'TravelAgency',
        '@id': `${SITE_URL}/${locale}/#agency`,
        name: 'Chengdu Journeys',
        url: `${SITE_URL}/${locale}`,
        image: `${SITE_URL}/images/og-image.png`,
        priceRange: '$$',
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Chengdu',
          addressRegion: 'Sichuan',
          addressCountry: 'CN',
        },
        areaServed: [
          { '@type': 'Place', name: 'Chengdu' },
          { '@type': 'Place', name: 'Western Sichuan' },
          { '@type': 'Place', name: 'Ganzi Tibetan Autonomous Prefecture' },
          { '@type': 'Place', name: 'Aba Tibetan and Qiang Autonomous Prefecture' },
          { '@type': 'Place', name: 'Tibet' },
        ],
        knowsLanguage: ['en', 'zh', 'th', 'es'],
        makesOffer: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'TouristTrip',
              name: 'Chengdu Tibetan Walking Tour',
              description:
                'A two-hour introduction to Tibetan culture hidden inside the city - temples, tea houses, and living traditions.',
              url: `${SITE_URL}/${locale}/routes/tibetan-walk-chengdu`,
              touristType: ['Cultural travellers', 'Solo travellers', 'Couples'],
              itinerary: {
                '@type': 'ItemList',
                numberOfItems: 4,
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Meet & Greet' },
                  { '@type': 'ListItem', position: 2, name: 'Tibetan Quarter Walk' },
                  { '@type': 'ListItem', position: 3, name: 'Tibetan Tea & Snacks' },
                  { '@type': 'ListItem', position: 4, name: 'Tibetan Guozhuang Dance' },
                ],
              },
            },
            price: '39',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'TouristTrip',
              name: 'Highland Roads & Temple Views',
              description:
                'Explore highland roads, ancient temples, and mountain panoramas across the Tibetan plateau eastern edge, from Kangding to Tagong and Xinduqiao.',
              url: `${SITE_URL}/${locale}/routes/go-west-go-tibet`,
              touristType: ['Adventure travellers', 'Photographers', 'Small groups'],
            },
            price: '690',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            // 3 days from US$690 up to 7 days at US$1,390 per person;
            // longer itineraries cost less per day.
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'USD',
              minPrice: '690',
              maxPrice: '1390',
              valueAddedTaxIncluded: false,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'TouristTrip',
              name: 'Nomad Between Earth & Sky',
              description:
                'A four-day nomadic homestay on the Zoige-Hongyuan grasslands: yak milking, butter tea, black tent camping and plateau horse riding.',
              url: `${SITE_URL}/${locale}/routes/tibetan-nomad`,
              touristType: ['Culture seekers', 'Families', 'Small groups'],
            },
            price: '999',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            // The camp is a fixed-cost stay, so the per-person rate falls as
            // the group grows. Entry price shown on the page matches `price`;
            // the full ladder is declared here so the markup does not
            // contradict the tiers listed on the route page.
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'USD',
              minPrice: '875',
              maxPrice: '1490',
              valueAddedTaxIncluded: false,
            },
          },
          {
            /*
              The charter is a Service, not a TouristTrip: there is no fixed
              itinerary and the price does not move with group size. Declaring
              it per person would misprice it to anyone reading the markup.

              Two offers, not one aggregate: the SUV and the van are different
              vehicles at different prices, and an AggregateOffer would have
              collapsed that back into a range that says nothing about which
              car you get. `unitText: DAY` is the part that matters — this is
              the only product on the site priced by the day rather than by the
              trip.
            */
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              serviceType: 'Private car with driver',
              name:
                locale === 'en'
                  ? 'Private Car & Driver — 5-seat SUV, by the day'
                  : 'Private Charter — 5-seat SUV, by the day',
              description:
                locale === 'en'
                  ? 'A 5-seat SUV for 2–4 guests with an English-speaking driver, fuel and tolls. Up to 300 km or 9 hours per day, whichever comes first. Insurance: Coverage details will be confirmed in your written quotation.'
                  : 'A 5-seat SUV for 2–4 guests with an English-speaking driver, fuel, tolls and insurance included. Up to 300 km or 9 hours per day across western Sichuan. Driver’s food and lodging included on multi-day trips.',
              url: `${SITE_URL}/${locale}/routes/private-charter`,
              areaServed: { '@type': 'Place', name: 'Sichuan' },
            },
            price: '1200',
            priceCurrency: 'CNY',
            availability: 'https://schema.org/InStock',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '1200',
              priceCurrency: 'CNY',
              unitText: 'DAY',
              referenceQuantity: {
                '@type': 'QuantitativeValue',
                value: 1,
                unitCode: 'DAY',
              },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              serviceType: 'Private car with driver',
              name:
                locale === 'en'
                  ? 'Private Car & Driver — 7-seat van, by the day'
                  : 'Private Charter — 7-seat van, by the day',
              description:
                locale === 'en'
                  ? 'A 7-seat van for 5–6 guests with an English-speaking driver, fuel and tolls. Up to 300 km or 9 hours per day, whichever comes first. Insurance: Coverage details will be confirmed in your written quotation.'
                  : 'A 7-seat van for 5–6 guests with an English-speaking driver, fuel, tolls and insurance included. Up to 300 km or 9 hours per day across western Sichuan. Driver’s food and lodging included on multi-day trips.',
              url: `${SITE_URL}/${locale}/routes/private-charter`,
              areaServed: { '@type': 'Place', name: 'Sichuan' },
            },
            price: '1500',
            priceCurrency: 'CNY',
            availability: 'https://schema.org/InStock',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '1500',
              priceCurrency: 'CNY',
              unitText: 'DAY',
              referenceQuantity: {
                '@type': 'QuantitativeValue',
                value: 1,
                unitCode: 'DAY',
              },
            },
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Chengdu Journeys',
        description: ts('homeDesc'),
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['en', 'es', 'th', 'zh-CN'],
      },
    ],
  };

  // NOTE: the site-wide FAQPage schema is intentionally NOT emitted here.
  // The 6 questions in the `faq` namespace are only rendered on the homepage,
  // and Google requires FAQ markup to match content visible on the page.
  // Emitting it layout-wide also collided with the per-route FAQPage blocks.
  // It now lives in src/app/[locale]/page.tsx, next to the visible FAQ.

  return (
    <html lang={LOCALE_HTML_LANG[locale] ?? locale}>
      <body className="bg-[#F5F2ED] text-[#1F1F1F] min-h-screen">
        <NextIntlClientProvider messages={messages}>
          <nav className="fixed top-0 w-full z-50 bg-[#F5F2ED]/90 backdrop-blur-md border-b border-black/5 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
              {/*
                The wordmark needs ~245px on one line at text-lg / tracking-[4px].
                Below 540px there is not that much room, so it used to wrap to two
                lines and the second line ran underneath the language switcher.
                `whitespace-nowrap` stops the wrap; the responsive font size and
                letter-spacing bring the required width down to roughly:
                  phone   text-[11px] tracking-[1.5px] -> ~118px
                  sm      text-sm     tracking-[2.5px] -> ~165px
                  md+     text-lg     tracking-[4px]   -> ~245px
                The icon also hides on the narrowest screens to free up width.
              */}
              <Link
                href={`/${locale}`}
                className="flex items-center gap-2 sm:gap-3 text-[#1F1F1F] shrink-0 min-w-0"
              >
                <Image
                  src="/icon.svg"
                  alt="Chengdu Journeys — Sichuan & Tibet small-group tours"
                  width={36}
                  height={36}
                  className="hidden xs:block sm:block w-7 h-7 sm:w-9 sm:h-9 shrink-0"
                />
                <span className="text-[11px] xs:text-xs sm:text-sm md:text-lg font-light tracking-[1.5px] xs:tracking-[2px] sm:tracking-[2.5px] md:tracking-[4px] whitespace-nowrap">
                  CHENGDU JOURNEYS
                </span>
              </Link>
              {/*
                Inline nav starts at `lg`, not `md`. At 768-1023px the wordmark
                (~245px) + six nav links + four language chips cannot all fit,
                which is what pushed the wordmark onto a second line on tablets.
                Below `lg` the burger menu carries the links instead.

                The gap is 16px at `lg` and opens up at `xl`: with the sixth
                entry ("Three Tibets") the Spanish labels overflowed the row by
                15px at exactly 1024, and Spanish is the longest of the four.
              */}
              <div className="hidden lg:flex items-center gap-4 xl:gap-8 text-xs tracking-[2px] uppercase">
                {navLinks.map(({ href, key }) => (
                  <Link key={key} href={`/${locale}${href}`} className="text-stone-500 hover:text-[#8C3B2E] transition-colors whitespace-nowrap">
                    {t(key)}
                  </Link>
                ))}
              </div>
              <LangSwitcher locale={locale} />
              <MobileMenu locale={locale} navLinks={navLinks.map(({ href, key }) => ({ href: `${href}`, label: t(key) }))} />
            </div>
          </nav>
          <main>{children}</main>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          {/* Bottom padding clears the fixed mobile inquiry bar so the
              copyright line is never hidden behind it. */}
          <footer className="bg-[#1F1F1F] pt-12 pb-28 md:pb-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-white/50 text-[10px] tracking-[2px] uppercase">
              <SocialLinks tone="dark" label={tf('follow')} />
              <p>{tf('copyright')}</p>
            </div>
          </footer>
          <InquiryBar />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
