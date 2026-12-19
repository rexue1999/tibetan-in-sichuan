import type { Locale } from '../i18n';

/** Locale → BCP 47 tag for the document `<html lang>`. */
export const LOCALE_HTML_LANG: Record<string, string> = {
  en: 'en',
  es: 'es',
  th: 'th',
  zh: 'zh-CN',
};

export type HtmlLangLocale = Extract<Locale, keyof typeof LOCALE_HTML_LANG>;
