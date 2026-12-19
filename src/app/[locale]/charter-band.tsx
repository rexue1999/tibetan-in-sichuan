import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { charterRoute } from '../../content/routes';
import { whatsappLink, WA_INQUIRY } from '../../content/company';
import '../charter.css';

/**
 * The per-day charter, as a full-width band rather than a fourth card.
 *
 * It is not the same product as the three itineraries: no fixed route, and the
 * price is per car instead of per person, so dropping it into the 3-up card
 * grid would both break the "three ways" rhythm and imply a comparison that
 * does not hold. The band gives it its own type scale and its own price block.
 *
 * Styles live in charter.css and are imported here, not in home.css: this
 * component also renders on /routes, which never loads the homepage sheet.
 */
type Rate = { vehicle: string; seats: string; price: string };

export default async function CharterBand({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'charter' });
  const facts = (t.raw('facts') as string[]) ?? [];
  // Two rates, not one. A single big number invited the wrong assumption: that
  // the van costs the same as the SUV, which is what the first version said.
  const rates = (t.raw('rates') as Rate[]) ?? [];

  return (
    <section className="cj-charter">
      <div className="cj-charter-wrap">
        <div className="cj-charter-copy">
          <p className="cj-charter-eyebrow">{t('eyebrow')}</p>
          <h2 className="cj-charter-title">{t('title')}</h2>
          <p className="cj-charter-lead">{t('lead')}</p>
          <ul className="cj-charter-facts">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>

        <div className="cj-charter-price">
          <p className="label">{t('priceLabel')}</p>
          <ul className="rates">
            {rates.map((rate) => (
              <li key={rate.vehicle}>
                <span className="v">
                  {rate.vehicle}
                  <span className="seats">{rate.seats}</span>
                </span>
                <span className="amt">{rate.price}</span>
              </li>
            ))}
          </ul>
          <p className="note">{t('note')}</p>
          <div className="cta-row">
            {/* Primary action is WhatsApp: these bookings start there, and a
                visitor who has already seen the rates should not have to read
                a second page before they can ask. The detail page stays one
                tap away as the secondary link. */}
            <a
              href={whatsappLink(WA_INQUIRY.charter)}
              target="_blank"
              rel="noopener noreferrer"
              className="cta"
            >
              {t('waCta')} <span aria-hidden>→</span>
            </a>
            <Link href={`/${locale}/routes/${charterRoute.slug}`} className="more">
              {t('cta')} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
