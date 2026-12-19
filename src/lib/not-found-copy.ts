/**
 * Copy for the 404 page, shared by the React component (`NotFound.tsx`, used
 * by the root `not-found.tsx` boundary) and the server-side HTML generator in
 * `not-found-html.ts` (used by the locale-aware 404 route handler).
 */
export const NOT_FOUND_COPY = {
  en: {
    label: '404',
    title: 'Page not found',
    body: 'The page you were looking for does not exist or has moved.',
    home: 'Back to home',
    trips: 'Trips & private car',
    wa: 'Ask on WhatsApp',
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
  zh: {
    label: '404',
    title: '页面不存在',
    body: '你访问的页面不存在，或者已经移动。',
    home: '返回首页',
    trips: '查看线路与包车',
    wa: 'WhatsApp 咨询',
  },
} as const;

export type NotFoundLocale = keyof typeof NOT_FOUND_COPY;

export const NOT_FOUND_LOCALES: readonly NotFoundLocale[] = ['en', 'es', 'th', 'zh'];

export function resolveNotFoundLocale(value: string | null | undefined): NotFoundLocale {
  return value && (NOT_FOUND_LOCALES as readonly string[]).includes(value)
    ? (value as NotFoundLocale)
    : 'en';
}
