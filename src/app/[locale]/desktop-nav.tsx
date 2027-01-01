'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavItem } from './nav-types';

/**
 * Desktop primary navigation.
 *
 * Top-level entries sit centred in the header. Entries with children
 * open a light dropdown on hover or click and close on mouse leave, Escape,
 * outside click or route change. The parent entry is a real button so the
 * menu is usable by keyboard and touch as well as a mouse.
 */
export default function DesktopNav({
  locale,
  items,
  label,
}: {
  locale: string;
  items: NavItem[];
  label: string;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpenId(null);
  }, [pathname]);

  useEffect(() => {
    if (!openId) return;
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenId(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenId(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openId]);

  return (
    <nav ref={navRef} className="cj-desktop-nav" aria-label={label}>
      {items.map((item) => {
        if (!item.children?.length) {
          if (item.externalHref) {
            return (
              <div key={item.id} className="cj-nav-item">
                <a
                  href={item.externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`cj-nav-link${item.cta ? ' cj-nav-link--cta' : ''}`}
                >
                  {item.label}
                </a>
              </div>
            );
          }
          const href = item.absoluteHref ?? `/${locale}${item.href ?? '/'}`;
          const active = item.absoluteHref
            ? pathname === href || pathname.startsWith(`${href}/`)
            : pathname === `/${locale}${item.href}`;
          return (
            <div key={item.id} className="cj-nav-item">
              <Link href={href} className={`cj-nav-link${active ? ' is-active' : ''}`}>
                {item.label}
              </Link>
            </div>
          );
        }

        const isOpen = openId === item.id;
        const panelId = `cj-nav-panel-${item.id}`;
        return (
          <div
            key={item.id}
            className={`cj-nav-item${isOpen ? ' is-open' : ''}`}
            onMouseEnter={() => setOpenId(item.id)}
            onMouseLeave={() => setOpenId((current) => (current === item.id ? null : current))}
          >
            <button
              type="button"
              className="cj-nav-link cj-nav-trigger"
              aria-expanded={isOpen}
              aria-haspopup="true"
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              {item.label}
              <svg className="cj-nav-chevron" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div id={panelId} className="cj-dropdown" aria-hidden={!isOpen}>
              <div className="cj-dropdown-panel">
                {item.children.map((child) => (
                  <Link
                    key={`${child.href}-${child.label}`}
                    href={`/${locale}${child.href}`}
                    className="cj-dropdown-link"
                    onClick={() => setOpenId(null)}
                    tabIndex={isOpen ? 0 : -1}
                  >
                    <span className="cj-dropdown-title">{child.label}</span>
                    {child.description ? (
                      <span className="cj-dropdown-desc">{child.description}</span>
                    ) : null}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
