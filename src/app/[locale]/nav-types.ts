export type NavChild = {
  label: string;
  description?: string;
  /** Locale-agnostic path, optionally with a hash, e.g. `/routes#day-trips`. */
  href: string;
};

export type NavItem = {
  id: string;
  label: string;
  /** Direct link (no dropdown), e.g. About. */
  href?: string;
  children?: NavChild[];
};
