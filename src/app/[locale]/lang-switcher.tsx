'use client';

import { useEffect, useRef, useState } from 'react';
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

const LANG_NAMES: Record<string, string> = {
  en: 'English',
  es: 'Español',
  th: 'ไทย',
  zh: '中文',
};

/**
 * Compact language dropdown.
 *
 * Shows the current language code and opens a small menu with all four
 * locales. It keeps the current path when the target locale has that page
 * and otherwise falls back to the target locale's homepage.
 *
 * Client component: reading the pathname on the server would require request
 * headers and opt every page out of static rendering.
 */
export default function LangSwitcher({ locale, label }: { locale: string; label: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() || `/${locale}`;
  const parts = pathname.split('/');
  // Drop the leading empty segment and the current locale segment.
  const rest = parts.slice(2).join('/');
  const first = rest.split('/')[0];
  const keepPath = Boolean(rest) && KNOWN_ROOTS.has(first);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="cj-lang" ref={wrapRef}>
      <button
        type="button"
        className="cj-lang-btn"
        aria-label={`${label}: ${LANG_NAMES[locale] ?? locale}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="cj-lang-current">{locale.toUpperCase()}</span>
        <svg className="cj-lang-chevron" viewBox="0 0 10 6" fill="none" aria-hidden="true">
          <path
            d="M1 1L5 5L9 1"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className={`cj-lang-panel${open ? ' is-open' : ''}`} role="menu" aria-label={label}>
        {locales.map((loc) => {
          const href = keepPath ? `/${loc}/${rest}` : `/${loc}`;
          return (
            <Link
              key={loc}
              href={href}
              role="menuitem"
              tabIndex={open ? 0 : -1}
              aria-current={loc === locale ? 'true' : undefined}
              className={`cj-lang-option${loc === locale ? ' is-current' : ''}`}
              onClick={() => setOpen(false)}
            >
              <span className="cj-lang-code">{loc.toUpperCase()}</span>
              <span className="cj-lang-name">{LANG_NAMES[loc] ?? loc}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
