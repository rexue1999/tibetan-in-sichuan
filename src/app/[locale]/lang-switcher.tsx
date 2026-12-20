'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales } from '../../i18n';

/** Top-level page roots that exist in every locale. */
const KNOWN_ROOTS = new Set([
  'routes',
  'about',
  'booking',
  'guides',
  'reviews',
  'tibet-without-permit',
]);

/**
 * Language switcher that keeps the visitor on the same page when the target
 * locale has that page. Every page root and route/guide slug is generated for
 * all four locales, so the current path can be kept as-is; an unknown path
 * falls back to the target locale's homepage.
 *
 * Client component: reading the pathname on the server would require request
 * headers and opt every page out of static rendering.
 */
export default function LangSwitcher({ locale }: { locale: string }) {
  const pathname = usePathname() || `/${locale}`;
  const parts = pathname.split('/');
  // Drop the leading empty segment and the current locale segment.
  const rest = parts.slice(2).join('/');
  const first = rest.split('/')[0];
  const keepPath = Boolean(rest) && KNOWN_ROOTS.has(first);

  return (
    /*
      Tighter on phones: the four chips plus the burger have to share the row
      with the wordmark, and at 320px every pixel counts. `gap-0.5` + `px-1.5`
      on small screens keeps all four codes tappable without wrapping.
    */
    <div className="flex items-center gap-0.5 sm:gap-1 text-[11px] sm:text-xs shrink-0">
      {locales.map((loc) => {
        const href = keepPath ? `/${loc}/${rest}` : `/${loc}`;
        return (
          <Link
            key={loc}
            href={href}
            className={`px-1.5 sm:px-2 py-1 rounded transition-colors ${
              loc === locale
                ? 'bg-[#8C3B2E] text-white'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            {loc.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
