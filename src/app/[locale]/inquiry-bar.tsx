'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { whatsappLink, WA_INQUIRY } from '../../content/company';
import '../inquiry-bar.css';

/**
 * Mobile-only sticky inquiry bar.
 *
 * Most WhatsApp threads start on a phone, and on a long page (the homepage,
 * guides, a route detail) the nearest WhatsApp button can be several screens
 * away. This keeps one tap available everywhere on small screens without
 * changing the desktop layout at all.
 *
 * Hidden on /booking — that page is already the contact page, so a second
 * floating button would only repeat the three channels above it.
 */
export default function InquiryBar() {
  const t = useTranslations('inquiryBar');
  const pathname = usePathname() ?? '';
  const [shown, setShown] = useState(false);

  /*
    Slide in only after the first screen has been scrolled away. At the top of
    a page the hero (or the charter strip under it) already carries its own
    WhatsApp button — showing the bar there would stack a second green button
    on top of the first one.
  */
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (/^\/(en|es|th|zh)\/booking\/?$/.test(pathname)) return null;

  return (
    <div className={`cj-inquiry-bar${shown ? ' is-shown' : ''}`} role="region" aria-label={t('cta')}>
      <span className="cj-inquiry-bar-note">{t('note')}</span>
      <a
        href={whatsappLink(WA_INQUIRY.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="cj-inquiry-bar-cta"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
        {t('cta')}
      </a>
    </div>
  );
}
