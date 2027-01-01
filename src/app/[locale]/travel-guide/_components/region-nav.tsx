import Link from 'next/link';
import { regionNav } from '../../../../content/travel-guide';
import type { RegionId } from '../../../../content/travel-guide';

/**
 * Three-region switcher used on region hubs and destination guides.
 * Current page is exposed with `aria-current="page"`; the others are real
 * links to the published region pages.
 */
export default function RegionNav({
  locale,
  active,
}: {
  locale: string;
  active?: RegionId;
}) {
  return (
    <nav className="cj-tg-regions" aria-label="Sichuan Travel Guide regions">
      {regionNav.map((r) => {
        const current = r.id === active;
        return (
          <Link
            key={r.id}
            href={`/${locale}${r.href}`}
            className="cj-tg-region-tab"
            aria-current={current ? 'page' : undefined}
          >
            <span className="n">{r.number}</span>
            <span className="t">{r.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
