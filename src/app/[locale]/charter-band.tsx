import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { charterRoute } from '../../content/routes';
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
export default async function CharterBand({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'charter' });
  const facts = (t.raw('facts') as string[]) ?? [];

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
          <p className="amount">{t('price')}</p>
          <p className="note">{t('note')}</p>
          <Link href={`/${locale}/routes/${charterRoute.slug}`} className="cta">
            {t('cta')} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
