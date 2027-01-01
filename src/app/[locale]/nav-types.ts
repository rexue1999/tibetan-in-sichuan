export type NavChild = {
  label: string;
  description?: string;
  /** Locale-agnostic path, optionally with a hash, e.g. `/routes#day-trips`. */
  href: string;
};

export type NavItem = {
  id: string;
  label: string;
  /** Direct internal link (no dropdown), e.g. About. */
  href?: string;
  /**
   * Link that already contains its own locale, used for English-only pages
   * such as the Sichuan Travel Guide that must not be served under /es, /th
   * or /zh. Takes precedence over `href`.
   */
  absoluteHref?: string;
  /** Direct external link (no dropdown), e.g. the single Get a Quote CTA. */
  externalHref?: string;
  /** Render the direct link as the header's primary CTA button. */
  cta?: boolean;
  children?: NavChild[];
};
