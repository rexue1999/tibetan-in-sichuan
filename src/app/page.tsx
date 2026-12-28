import { permanentRedirect } from 'next/navigation';
import { defaultLocale } from '../i18n';

/**
 * The root path is a permanent redirect to the default locale. `/en` is the
 * canonical English homepage (self-canonical, listed in the sitemap and
 * targeted by x-default), so `/` must say "moved permanently" (308) rather
 * than the temporary 307 `redirect()` used to send.
 *
 * In practice next.config.mjs answers `/` first (redirects run before the
 * next-intl middleware, which would otherwise issue a 307). This page keeps
 * the same 308 as a fallback so the two can never disagree.
 */
export default function RootPage() {
  permanentRedirect(`/${defaultLocale}`);
}
