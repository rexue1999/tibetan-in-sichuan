'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { whatsappLink, WA_INQUIRY } from '../content/company';

/**
 * Shared 404 body, used by both `app/not-found.tsx` (invalid locale or
 * unmatched path) and `app/[locale]/not-found.tsx` (unknown trip/guide slug).
 *
 * Styles are inline rather than Tailwind classes: the root 404 renders before
 * the `[locale]` layout — the only place the stylesheets are imported — so
 * utility classes would not exist there.
 *
 * The locale comes from the URL instead of params because not-found files
 * receive none. A visitor on /zh/... keeps Chinese copy and Chinese links.
 */
const COPY = {
  en: {
    label: '404',
    title: 'Page not found',
    body: 'The page you were looking for does not exist or has moved.',
    home: 'Back to home',
    trips: 'Trips & private car',
    wa: 'Ask on WhatsApp',
  },
  zh: {
    label: '404',
    title: '页面不存在',
    body: '你访问的页面不存在，或者已经移动。',
    home: '返回首页',
    trips: '查看线路与包车',
    wa: 'WhatsApp 咨询',
  },
  es: {
    label: '404',
    title: 'Página no encontrada',
    body: 'La página que buscas no existe o se ha movido.',
    home: 'Volver al inicio',
    trips: 'Rutas y coche privado',
    wa: 'Preguntar por WhatsApp',
  },
  th: {
    label: '404',
    title: 'ไม่พบหน้านี้',
    body: 'หน้าที่คุณกำลังหาอาจไม่มีอยู่หรือถูกย้ายไปแล้ว',
    home: 'กลับหน้าแรก',
    trips: 'ดูเส้นทางและรถส่วนตัว',
    wa: 'สอบถามทาง WhatsApp',
  },
} as const;

type LocaleKey = keyof typeof COPY;

export default function NotFoundBody() {
  const pathname = usePathname() ?? '';
  const match = pathname.match(/^\/(en|es|th|zh)(?:\/|$)/);
  const loc = (match?.[1] ?? 'en') as LocaleKey;
  const c = COPY[loc];

  const btnBase = {
    display: 'inline-block',
    padding: '12px 26px',
    borderRadius: 2,
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: 2,
    textTransform: 'uppercase' as const,
    textDecoration: 'none',
  };

  return (
    <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center', fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
      <p style={{ margin: 0, fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#8C3B2E' }}>
        {c.label}
      </p>
      <h1 style={{ margin: '16px 0 12px', fontWeight: 300, fontSize: 32, letterSpacing: -0.5, color: '#1F1F1F' }}>
        {c.title}
      </h1>
      <p style={{ margin: '0 0 28px', fontSize: 14, lineHeight: 1.7, color: '#78716C' }}>{c.body}</p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href={`/${loc}`} style={{ ...btnBase, background: '#1F1F1F', color: '#E8E1D9' }}>
          {c.home}
        </Link>
        <Link
          href={`/${loc}/routes`}
          style={{ ...btnBase, border: '1px solid #1F1F1F', color: '#1F1F1F' }}
        >
          {c.trips}
        </Link>
      </div>
      <p style={{ margin: '22px 0 0' }}>
        <a
          href={whatsappLink(WA_INQUIRY.general)}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: 11, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', color: '#8C3B2E', textDecoration: 'none' }}
        >
          {c.wa} →
        </a>
      </p>
    </div>
  );
}
