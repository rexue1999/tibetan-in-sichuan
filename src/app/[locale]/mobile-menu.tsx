'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavItem } from './nav-types';

/**
 * Mobile navigation drawer.
 *
 * The button stays in the header's right group (next to the language
 * dropdown). The drawer opens from the right below the header, lists the
 * same primary sections as desktop, lets each dropdown expand/collapse
 * in place, and ends with the single Get a Quote CTA.
 */
export default function MobileMenu({
  locale,
  items,
  quoteHref,
  quoteLabel,
  openLabel,
  closeLabel,
  menuLabel,
}: {
  locale: string;
  items: NavItem[];
  quoteHref: string;
  quoteLabel: string;
  openLabel: string;
  closeLabel: string;
  menuLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setExpanded(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <>
      <button
        type="button"
        className={`cj-burger${open ? ' is-open' : ''}`}
        onClick={() => {
          setOpen((value) => !value);
          setExpanded(null);
        }}
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls="cj-mobile-drawer"
      >
        <span />
        <span />
      </button>

      <div
        className={`cj-drawer-scrim${open ? ' is-open' : ''}`}
        onClick={close}
        aria-hidden="true"
      />

      <aside
        id="cj-mobile-drawer"
        className={`cj-mobile-drawer${open ? ' is-open' : ''}`}
        aria-hidden={!open}
      >
        <nav className="cj-mobile-nav" aria-label={menuLabel}>
          {items.map((item) => {
            if (!item.children?.length) {
              return (
                <div key={item.id} className="cj-m-group">
                  <Link
                    href={item.absoluteHref ?? `/${locale}${item.href ?? '/'}`}
                    className="cj-m-top-link"
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            }

            const isExpanded = expanded === item.id;
            const panelId = `cj-m-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className={`cj-m-group${isExpanded ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="cj-m-trigger"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => setExpanded(isExpanded ? null : item.id)}
                >
                  <span>{item.label}</span>
                  <svg className="cj-m-chevron" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <div id={panelId} className="cj-m-panel">
                  <div className="cj-m-panel-inner">
                    <div className="cj-m-sublist">
                      {item.children.map((child) => (
                        <Link
                          key={`${child.href}-${child.label}`}
                          href={`/${locale}${child.href}`}
                          className="cj-m-sublink"
                          onClick={close}
                        >
                          <span className="cj-m-sublink-title">{child.label}</span>
                          {child.description ? (
                            <span className="cj-m-sublink-desc">{child.description}</span>
                          ) : null}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="cj-mobile-footer">
          <a
            href={quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="cj-drawer-quote"
            onClick={close}
          >
            {quoteLabel}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </aside>
    </>
  );
}
