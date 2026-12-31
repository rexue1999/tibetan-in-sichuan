import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { locales, defaultLocale } from '../../../i18n';
import { SITE_URL, buildLocalizedAlternates } from '../../../lib/seo';
import { privateTours } from '../../../content/routes';
import { SocialLinks } from '../../../components/SocialLinks';
import { contactChannels, CONTACT, type ContactChannel } from '../../../content/company';
import BookingProductPreselect, { type ProductOption } from './product-preselection';

/** Presentation for each contact channel. Link data comes from `contactChannels`. */
const channelStyle: Record<ContactChannel, { icon: JSX.Element; color: string }> = {
  whatsapp: {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
      </svg>
    ),
    color: 'border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white',
  },
  phone: {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/>
      </svg>
    ),
    color: 'border border-[#8C3B2E] text-[#8C3B2E] hover:bg-[#8C3B2E] hover:text-white',
  },
  email: {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    color: 'border border-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-white',
  },
};

const steps = [
  { key: 'step1' as const },
  { key: 'step2' as const },
  { key: 'step3' as const },
];

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const tb = await getTranslations({ locale, namespace: 'booking' });
  const tp = await getTranslations({ locale, namespace: 'seoPages' });

  const title = tp('bookingTitle');
  const description = tp('bookingDesc');

  return {
    title,
    description,
    alternates: buildLocalizedAlternates(locale, '/booking'),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}/booking`,
      siteName: 'Chengdu Journeys',
      locale: locale === 'zh' ? 'zh_CN' : locale === 'es' ? 'es_ES' : locale === 'th' ? 'th_TH' : 'en_US',
      type: 'website',
      images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/og-image.png'],
    },
  };
}

export default async function BookingPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const tb = await getTranslations({ locale, namespace: 'booking' });
  const th = await getTranslations({ locale, namespace: 'howItWorks' });
  const tr = await getTranslations({ locale, namespace: 'routes' });
  // Reuse the footer's label rather than duplicating the same four strings
  // into the booking namespace.
  const tf = await getTranslations({ locale, namespace: 'footer' });

  // Product pre-selection happens in the browser (hash or legacy query), so
  // the server HTML is identical for every `/<locale>/booking` URL.
  const tp = await getTranslations({ locale, namespace: 'privateTours' });
  const tpEn = await getTranslations({ locale: 'en', namespace: 'privateTours' });
  const products: ProductOption[] = privateTours.map((route) => ({
    slug: route.slug,
    name: tp(`${route.key}.name` as any),
    enName: tpEn(`${route.key}.name` as any),
  }));

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 bg-[#D9D0C5]">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-light tracking-[-0.5px] leading-tight mb-6">
            {tb('title')}
          </h1>
          <p className="text-base leading-relaxed text-stone-600 max-w-lg mx-auto">
            {tb('subtitle')}
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <BookingProductPreselect
            locale={locale}
            products={products}
            labels={{ productLabel: tb('productLabel'), productView: tb('productView') }}
          />
          {/*
            Three columns only from `md`, not `sm`. At 640–767px each column is
            ~137px wide but `info@chengdujourneys.com` needs ~240px, so the
            button used to spill past the card border. Two columns fit the
            longest string comfortably; three only do once there is real room.
          */}
          <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {contactChannels.map(({ key, href, external, labelKey }) => {
              const { icon, color } = channelStyle[key];
              // The heading names the action ("Chat on WhatsApp", "Call us"),
              // so the button must NOT repeat it — it shows where the link
              // actually goes, which the card does not otherwise say.
              const buttonText =
                key === 'email' ? tb('emailHandle' as any) : CONTACT.phoneDisplay;
              const channelHref = href;
              return (
                <div key={key} className="border border-stone-200 rounded-sm p-5 sm:p-6 flex flex-col items-center text-center gap-3">
                  <div className="text-stone-600 mb-1">{icon}</div>
                  <span className="text-xs font-medium tracking-[2px] uppercase text-stone-500">
                    {tb(labelKey as any)}
                  </span>
                  {/*
                    The address must fit on ONE line: `info@chengdujourneys.com`
                    is the longest string on the page, and breaking it mid-word
                    ("...chengdujo / urneys.com") makes the most important CTA
                    unreadable. It fits if the tracking is relaxed and the
                    horizontal padding is trimmed for that button only.
                    min-w-0 + max-w-full are the overflow guard; they let the
                    flex item shrink instead of escaping the card border.
                  */}
                  <a
                    href={channelHref}
                    {...(key === 'whatsapp' ? { 'data-booking-whatsapp': '' } : {})}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`inline-flex items-center justify-center min-w-0 max-w-full py-2.5 text-center leading-snug rounded-sm transition-all mt-auto font-medium ${
                      key === 'email'
                        ? 'normal-case tracking-[0.2px] px-2.5 text-[11px] whitespace-nowrap'
                        : 'uppercase gap-2 px-3 sm:px-5 text-xs tracking-[0.5px] sm:tracking-[1.5px] whitespace-nowrap'
                    } ${color}`}
                  >
                    {buttonText}
                  </a>
                </div>
              );
            })}
          </div>
          {/* States plainly how booking actually works: no form, no online
              checkout — the visitor messages us and we confirm directly. */}
          <p className="mt-8 text-center text-sm leading-relaxed text-stone-600 max-w-xl mx-auto">
            {tb('note')}
          </p>
          <div className="mt-12 text-center">
            <p className="text-[10px] font-medium tracking-[3px] uppercase text-stone-400 mb-4">
              {tf('follow')}
            </p>
            <SocialLinks tone="light" size={20} className="justify-center" label={tf('follow')} />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-[#F5F2ED]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-medium tracking-[-0.3px] mb-10 text-center">{th('title')}</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {steps.map(({ key }, i) => (
              <div key={key} className="text-center">
                <div className="w-10 h-10 rounded-full bg-[#8C3B2E] text-white flex items-center justify-center mx-auto mb-4 text-sm font-medium">
                  {i + 1}
                </div>
                <h3 className="text-sm font-medium mb-2">{th(`${key}Title` as any)}</h3>
                <p className="text-xs text-stone-500 leading-relaxed">{th(`${key}Text` as any)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-6 bg-white text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-lg font-medium tracking-[-0.3px] mb-3">{tb('pricing')}</h2>
          <p className="text-sm text-stone-500 leading-relaxed mb-8">{tb('pricingNote')}</p>
          {/* Two ways on from the booking page: the charter service this page
              most often answers questions about, and the full trip list. */}
          <div className="flex flex-col items-center gap-3">
            <Link
              href={`/${locale}/routes/private-charter`}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[2px] uppercase text-[#8C3B2E] hover:text-[#1F1F1F] transition-colors"
            >
              {tb('charterLink')} <span aria-hidden>→</span>
            </Link>
            <Link
              href={`/${locale}/routes`}
              className="text-xs tracking-[2px] uppercase text-stone-400 hover:text-[#8C3B2E] transition-colors"
            >
              ← {tr('ctaAll')}
            </Link>
          </div>

          {/* Direct internal links from an established booking page to every
              named private itinerary, so visitors and crawlers can reach the
              product details without passing through a single hub. */}
          <div className="mt-12 pt-8 border-t border-stone-200 text-left">
            <h3 className="text-[10px] font-medium tracking-[3px] uppercase text-stone-500 text-center mb-2">
              {tb('popularToursTitle')}
            </h3>
            <p className="text-xs text-stone-500 text-center mb-6">
              {tb('popularToursSubtitle')}
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/${locale}/routes/${product.slug}`}
                    className="text-sm text-[#1F1F1F] hover:text-[#8C3B2E] underline decoration-stone-300 underline-offset-4 transition-colors"
                  >
                    {product.name} <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
