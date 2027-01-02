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
import '../header.css';
import MobileMenu from './mobile-menu';
import LangSwitcher from './lang-switcher';
import DesktopNav from './desktop-nav';
import type { NavItem } from './nav-types';
import InquiryBar from './inquiry-bar';
import { SocialLinks } from '../../components/SocialLinks';
import { activeSocialLinks, CONTACT, whatsappLink, WA_INQUIRY } from '../../content/company';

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
    // Brand icons, declared once via the Metadata API. Next still injects its
    // own <link rel="icon" href="/favicon.ico" sizes="16x16"> for the
    // src/app/favicon.ico convention, so that file is deliberately NOT listed
    // under `icon` here — otherwise the favicon link would be emitted twice.
    // `shortcut` reuses the same multi-size .ico for legacy bookmarks.
    icons: {
      icon: [
        { url: '/icons/icon.svg', type: 'image/svg+xml' },
        { url: '/icons/favicon-32.png', type: 'image/png', sizes: '32x32' },
      ],
      shortcut: [{ url: '/favicon.ico', type: 'image/x-icon' }],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
  };
}



export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages({ locale });
  const tn = await getTranslations({ locale, namespace: 'nav' });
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

  type SchemaMessages = {
    availableLanguage: string[];
    areaServed: string[];
    serviceType: string;
    serviceArea?: string;
    charterOffers: {
      suv: { name: string; description: string };
      van: { name: string; description: string };
    };
    tours: {
      route1: {
        name: string;
        description: string;
        touristType: string[];
        itinerary: string[];
      };
      route2: { name: string; description: string; touristType: string[] };
      route3: { name: string; description: string; touristType: string[] };
    };
  };
  const schema = (messages as unknown as { schema?: SchemaMessages }).schema;
  const offerName = (key: 'suv' | 'van') =>
    schema?.charterOffers?.[key]?.name ??
    (key === 'suv'
      ? 'Private Car & Driver — 5-Seat Premium SUV, by the day'
      : 'Private Car & Driver — 7-Seat Premium MPV, by the day');
  const offerDescription = (key: 'suv' | 'van') =>
    schema?.charterOffers?.[key]?.description ??
    `${key === 'suv' ? 'A 5-seat premium SUV for 2–4 guests' : 'A 7-seat premium MPV for 5–6 guests'} with an English-speaking driver, fuel and tolls. Up to 300 km or 9 hours per day, whichever comes first. Exact vehicle model confirmed before booking and subject to availability. Insurance: Coverage details will be confirmed in your written quotation.`;
  const tourOffer = (key: 'route1' | 'route2' | 'route3') => ({
    name: schema?.tours?.[key]?.name ?? '',
    description: schema?.tours?.[key]?.description ?? '',
    touristType: schema?.tours?.[key]?.touristType ?? [],
  });
  const areaServed =
    schema?.areaServed?.length
      ? schema.areaServed
      : [
          'Chengdu',
          'Western Sichuan',
          'Ganzi Tibetan Autonomous Prefecture',
          'Aba Tibetan and Qiang Autonomous Prefecture',
          'Tibet',
        ];
  const availableLanguage =
    schema?.availableLanguage?.length
      ? schema.availableLanguage
      : ['English', 'Chinese', 'Thai', 'Spanish', 'Tibetan'];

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
          'Premium Private Car & Driver service in Sichuan from Chengdu',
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
          availableLanguage,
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
        areaServed: areaServed.map((name) => ({ '@type': 'Place', name })),
        knowsLanguage: ['en', 'zh', 'th', 'es'],
        makesOffer: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'TouristTrip',
              ...tourOffer('route1'),
              url: `${SITE_URL}/${locale}/routes/tibetan-walk-chengdu`,
              itinerary: {
                '@type': 'ItemList',
                numberOfItems: schema?.tours?.route1?.itinerary?.length ?? 4,
                itemListElement: (
                  schema?.tours?.route1?.itinerary ?? [
                    'Meet & Greet',
                    'Tibetan Quarter Walk',
                    'Tibetan Tea & Snacks',
                    'Tibetan Guozhuang Dance',
                  ]
                ).map((name, i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  name,
                })),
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
              ...tourOffer('route2'),
              url: `${SITE_URL}/${locale}/routes/go-west-go-tibet`,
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
              ...tourOffer('route3'),
              url: `${SITE_URL}/${locale}/routes/tibetan-nomad`,
            },
            price: '999',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            // The camp is a fixed-cost stay, so the per-person rate falls as
            // the group grows. Entry price shown on the page matches price;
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
              itinerary and the price does not move with group size. Two offers,
              not one aggregate: the SUV and the van are different vehicles at
              different prices. unitText: DAY because this is the only
              product on the site priced by the day rather than by the trip.
            */
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              serviceType: schema?.serviceType ?? 'Private car with driver',
              name: offerName('suv'),
              description: offerDescription('suv'),
              url: `${SITE_URL}/${locale}/routes/private-charter`,
              areaServed: { '@type': 'Place', name: schema?.serviceArea ?? 'Sichuan' },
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
              serviceType: schema?.serviceType ?? 'Private car with driver',
              name: offerName('van'),
              description: offerDescription('van'),
              url: `${SITE_URL}/${locale}/routes/private-charter`,
              areaServed: { '@type': 'Place', name: schema?.serviceArea ?? 'Sichuan' },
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

  const quoteHref = whatsappLink(WA_INQUIRY.general);

  // Six primary entries in every locale. Private Car & Driver leads as the
  // core acquisition business and is a direct link, never buried in a
  // submenu. Private Tours is the value-added complete-itinerary service,
  // Sichuan Travel Guide is free English-only destination advice, Small Group
  // Tours is an independent supplement, and Get a Quote remains the
  // single highlighted CTA in the desktop nav and mobile drawer footer.
  const navItems: NavItem[] = [
    {
      id: 'private-car-driver',
      label: tn('privateCarDriver'),
      href: '/routes/private-charter',
    },
    {
      id: 'private-tours',
      label: tn('privateTours'),
      children: [
        {
          label: tn('subnav.overview.label'),
          description: tn('subnav.overview.desc'),
          href: '/routes',
        },
        {
          label: tn('subnav.dayTrips.label'),
          description: tn('subnav.dayTrips.desc'),
          href: '/routes#one-day',
        },
        {
          label: tn('subnav.westernSichuanTrips.label'),
          description: tn('subnav.westernSichuanTrips.desc'),
          href: '/routes#two-day',
        },
        {
          label: tn('subnav.customJourneys.label'),
          description: tn('subnav.customJourneys.desc'),
          href: '/routes#custom',
        },
      ],
    },
    {
      id: 'travel-guide',
      // English-only in Phase 1, so the link always points at /en. The labels
      // in es/th/zh are translated, but the destination page is English.
      label: tn('travelGuide'),
      absoluteHref: '/en/travel-guide',
    },
    {
      id: 'small-groups',
      label: tn('smallGroupTours'),
      children: [
        {
          label: tn('subnav.smallGroupsOverview.label'),
          description: tn('subnav.smallGroupsOverview.desc'),
          href: '/small-groups',
        },
        {
          label: tn('subnav.smallGroupsWestern.label'),
          description: tn('subnav.smallGroupsWestern.desc'),
          href: '/small-groups#western-sichuan-small-groups',
        },
        {
          label: tn('subnav.smallGroupsCulture.label'),
          description: tn('subnav.smallGroupsCulture.desc'),
          href: '/small-groups#tibetan-culture',
        },
      ],
    },
    { id: 'about', label: tn('about'), href: '/about' },
    { id: 'quote', label: tn('quote'), externalHref: quoteHref, cta: true },
  ];

  return (
    <html lang={LOCALE_HTML_LANG[locale] ?? locale}>
      <body className="bg-[#F5F2ED] text-[#1F1F1F] min-h-screen">
        <NextIntlClientProvider messages={messages}>
          <header className="cj-header">
            <div className="cj-header-bar">
              <Link href={`/${locale}`} className="cj-brand">
                <Image
                  src="/icon.svg"
                  alt=""
                  width={30}
                  height={30}
                  className="cj-brand-mark"
                />
                <span className="cj-brand-word">CHENGDU JOURNEYS</span>
              </Link>

              <DesktopNav locale={locale} items={navItems} label={tn('mainNav')} />

              <div className="cj-header-right">
                <LangSwitcher locale={locale} label={tn('language')} />
                <MobileMenu
                  locale={locale}
                  items={navItems.filter((item) => item.id !== 'quote')}
                  quoteHref={quoteHref}
                  quoteLabel={tn('quote')}
                  openLabel={tn('menuOpen')}
                  closeLabel={tn('menuClose')}
                  menuLabel={tn('menu')}
                />
              </div>
            </div>
          </header>
          <main>{children}</main>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          {/* Bottom padding clears the fixed mobile inquiry bar so the
              copyright line is never hidden behind it. */}
          <footer className="bg-[#1F1F1F] pt-12 pb-28 md:pb-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-white/50 text-[10px] tracking-[2px] uppercase">
              <nav
                aria-label={tn('footerNav')}
                className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-[11px] tracking-[1.5px]"
              >
                <Link
                  href={`/${locale}/routes/private-charter`}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  {tn('privateCarDriver')}
                </Link>
                <Link href="/en/travel-guide" className="text-white/60 hover:text-white transition-colors">
                  {tn('travelGuide')}
                </Link>
                <Link href={`/${locale}/guides`} className="text-white/60 hover:text-white transition-colors">
                  {tn('guides')}
                </Link>
                <Link href={`/${locale}/reviews`} className="text-white/60 hover:text-white transition-colors">
                  {tn('reviews')}
                </Link>
                <Link href={`/${locale}/booking`} className="text-white/60 hover:text-white transition-colors">
                  {tn('contact')}
                </Link>
              </nav>
              <SocialLinks tone="dark" label={tf('follow')} />
              <p>{tf('base')}</p>
              <p>{tf('copyright')}</p>
              <p className="normal-case tracking-normal text-[9px] leading-relaxed">
                DENZA D9 reference photo:{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Denza_D9_IAA_2023_1X7A0031.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  Alexander-93 / Wikimedia Commons
                </a>{' '}
                ·{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  CC BY-SA 4.0
                </a>{' '}
                (cropped)
              </p>
              <p className="normal-case tracking-normal text-[9px] leading-relaxed">
                Vehicle reference photos:{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:HONDA_CIVIC_SEDAN_(FE,FL)_China_(10).jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  Honda Civic — Dinkun Chen / Wikimedia Commons
                </a>{' '}
                ·{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  CC BY-SA 4.0
                </a>{' '}
                ·{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:2007_Porsche_Cayenne_interior.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  Cayenne interior — Adrià garcía / Wikimedia Commons
                </a>{' '}
                ·{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/2.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  CC BY-SA 2.0
                </a>{' '}
                ·{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:2024_Denza_D9_interior.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  DENZA D9 interior — User3204 / Wikimedia Commons
                </a>{' '}
                ·{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  CC BY-SA 4.0
                </a>{' '}
                ·{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Wuling_Starlight_730_001.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  Wuling Starlight 730 — JustAnotherCarDesigner / Wikimedia Commons
                </a>{' '}
                ·{' '}
                <a
                  href="https://creativecommons.org/publicdomain/zero/1.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  CC0 1.0
                </a>{' '}
                (cropped)
              </p>
              <p className="normal-case tracking-normal text-[9px] leading-relaxed">
                Destination reference photos:{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:36665-Dujiangyan_%2830418293747%29.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  Dujiangyan — xiquinhosilva / Wikimedia Commons
                </a>{' '}
                ·{' '}
                <a
                  href="https://creativecommons.org/licenses/by/2.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  CC BY 2.0
                </a>{' '}
                ·{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Chengdu_Sichuan_China_Panda-breeding-and-research-center-02.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  Chengdu Panda Base — CEphoto, Uwe Aranas / Wikimedia Commons
                </a>{' '}
                ·{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/3.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  CC BY-SA 3.0
                </a>{' '}
                (cropped)
              </p>
            </div>
          </footer>
          <InquiryBar />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
