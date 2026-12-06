import Link from 'next/link';
import type { useTranslations } from 'next-intl';
import type { RouteMeta } from '../../content/routes';
import '../route-card.css';

type Translations = ReturnType<typeof useTranslations<'routes'>>;

interface Props {
  route: RouteMeta;
  locale: string;
  tr: Translations;
}

/**
 * Route card, rebuilt for the editorial grid.
 *
 * The old card stacked six blocks of text — duration, tagline, name,
 * description, price, group size, insurance badge, CTA — inside a 1px border,
 * which read as a spec sheet and buried the photograph under 300px of copy.
 * This one keeps the photograph at 4:3, puts the duration above the name, and
 * leaves price + arrow as the only things in the footer: the two facts someone
 * actually compares between cards.
 *
 * The insurance badge moved out of the card entirely. It is repeated on all
 * three routes, which made it read as a disclaimer rather than a promise; it
 * belongs in the booking flow, not beside the price.
 */
export default function RouteCard({ route, locale, tr }: Props) {
  const routeKey = route.key;

  return (
    <Link href={`/${locale}/routes/${route.slug}`} className="cj-route group">
      <div className="pic">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${route.image})` }}
        />
        <span className={`tier ${route.tierColor}`}>{tr(`${routeKey}.tier` as any)}</span>
      </div>
      <div className="body">
        <p className="dur">{tr(`${routeKey}.duration` as any)}</p>
        <h3>{tr(`${routeKey}.name` as any)}</h3>
        <p className="tag line-clamp-3">{tr(`${routeKey}.description` as any)}</p>
        <div className="foot">
          <div>
            <p className="price">{tr(`${routeKey}.pricing` as any)}</p>
            <p className="text-[11px] text-[#8a8175] mt-1">
              {tr(`${routeKey}.groupSize` as any)}
            </p>
          </div>
          <span className="arrow" aria-hidden>
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
