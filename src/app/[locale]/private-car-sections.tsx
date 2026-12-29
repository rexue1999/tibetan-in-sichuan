import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { charterRoute } from '../../content/routes';
import { whatsappLink, WA_INQUIRY } from '../../content/company';

/**
 * English-only homepage blocks for the Private Car & Driver positioning.
 *
 * These are rendered exclusively by `english-home.tsx` (locale === 'en'), so
 * the zh/es/th homepages keep their existing copy, components and order.
 * Styling lives in `english-private-car.css`, imported by `english-home.tsx`.
 */

type Rate = { vehicle: string; model?: string; seats: string; price: string };
type ServiceCard = { title: string; text: string; cta: string };
type WhyItem = { title: string; text: string };
type RouteIdea = { tag: string; title: string; text: string };

export async function EnglishPriceBand({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'privateCarHome' });
  const rates = (t.raw('price.rates') as Rate[]) ?? [];
  const included = (t.raw('price.included') as string[]) ?? [];
  const terms = (t.raw('price.terms') as string[]) ?? [];

  return (
    <section id="private-car" className="cj-en-price scroll-mt-16">
      <div className="cj-wrap cj-en-price-grid">
        <div className="cj-en-price-copy">
          <p className="cj-eyebrow cj-en-eyebrow-light">{t('price.eyebrow')}</p>
          <h2 className="cj-display">{t('price.title')}</h2>
          <p className="cj-en-price-lead">{t('price.lead')}</p>
          <p className="cj-en-price-luggage">{t('price.luggage')}</p>
          <p className="cj-en-price-note">{t('price.vehicleNote')}</p>
          <p className="cj-en-price-note">{t('price.note')}</p>
        </div>

        <div className="cj-en-price-card">
          <p className="label">{t('price.priceLabel')}</p>
          <ul className="cj-en-rates">
            {rates.map((rate) => (
              <li key={rate.vehicle}>
                <span className="v">
                  {rate.vehicle}
                  {rate.model && <span className="model">{rate.model}</span>}
                  <span className="seats">{rate.seats}</span>
                </span>
                <span className="amt">{rate.price}</span>
              </li>
            ))}
          </ul>

          <div className="cj-en-price-block">
            <p className="subhead">{t('price.includedTitle')}</p>
            <ul className="cj-en-included">
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="cj-en-price-block">
            <p className="subhead">{t('price.termsTitle')}</p>
            <ul className="cj-en-terms">
              {terms.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="cta-row">
            <a
              href={whatsappLink(WA_INQUIRY.privateCharter)}
              target="_blank"
              rel="noopener noreferrer"
              className="cta"
            >
              {t('price.cta')} <span aria-hidden>→</span>
            </a>
            <Link href={`/${locale}/routes/${charterRoute.slug}`} className="more">
              {t('price.secondary')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICE_WA = [
  WA_INQUIRY.dayTrip,
  WA_INQUIRY.westernSichuan,
  WA_INQUIRY.custom,
] as const;

export async function EnglishServiceEntries({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'privateCarHome' });
  const cards = (t.raw('services.cards') as ServiceCard[]) ?? [];

  return (
    <section id="services" className="cj-sec scroll-mt-16">
      <div className="cj-wrap">
        <div className="cj-head">
          <div>
            <p className="cj-eyebrow">{t('services.eyebrow')}</p>
            <h2 className="cj-display">{t('services.title')}</h2>
          </div>
          <p className="cj-side">{t('services.subtitle')}</p>
        </div>

        <div className="cj-en-services">
          {cards.map((card, i) => (
            <article key={card.title} className="cj-en-service">
              <span className="num" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <a
                href={whatsappLink(SERVICE_WA[i] ?? WA_INQUIRY.custom)}
                target="_blank"
                rel="noopener noreferrer"
                className="go"
              >
                {card.cta} <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function EnglishWhy({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'privateCarHome' });
  const items = (t.raw('why.items') as WhyItem[]) ?? [];

  return (
    <section className="cj-sec cj-en-why" style={{ background: 'var(--paper)' }}>
      <div className="cj-wrap">
        <div className="cj-head">
          <div>
            <p className="cj-eyebrow">{t('why.eyebrow')}</p>
            <h2 className="cj-display">{t('why.title')}</h2>
          </div>
          <p className="cj-side">{t('why.subtitle')}</p>
        </div>

        <div className="cj-en-why-grid">
          {items.map((item, i) => (
            <article key={item.title} className="cj-en-why-item">
              <span className="num" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function EnglishReferenceRoutes({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'privateCarHome' });
  const cards = (t.raw('referenceRoutes.cards') as RouteIdea[]) ?? [];

  return (
    <section className="cj-sec cj-en-routes-sec scroll-mt-16">
      <div className="cj-wrap">
        <div className="cj-head">
          <div>
            <p className="cj-eyebrow">{t('referenceRoutes.eyebrow')}</p>
            <h2 className="cj-display">{t('referenceRoutes.title')}</h2>
          </div>
          <p className="cj-side">{t('referenceRoutes.subtitle')}</p>
        </div>

        <div className="cj-en-ideas">
          {cards.map((card) => (
            <article key={card.title} className="cj-en-idea">
              <p className="tag">{card.tag}</p>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <a
                href={whatsappLink(WA_INQUIRY.custom)}
                target="_blank"
                rel="noopener noreferrer"
                className="go"
              >
                {t('referenceRoutes.cta')} <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function EnglishFinalCta({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'privateCarHome' });

  return (
    <section id="contact" className="cj-cta">
      <div className="cj-wrap">
        <p className="cj-eyebrow justify-center" style={{ justifyContent: 'center' }}>
          {t('finalCta.label')}
        </p>
        <h2 className="cj-display mt-6">{t('finalCta.title')}</h2>
        <p>{t('finalCta.text')}</p>
        <div className="row">
          <a
            href={whatsappLink(WA_INQUIRY.privateCharter)}
            target="_blank"
            rel="noopener noreferrer"
            className="cj-btn cj-btn-dark"
          >
            {t('finalCta.primary')} <span aria-hidden>→</span>
          </a>
          <Link
            href={`/${locale}/routes/${charterRoute.slug}`}
            className="cj-btn cj-btn-outline"
          >
            {t('finalCta.secondary')}
          </Link>
        </div>
      </div>
    </section>
  );
}
