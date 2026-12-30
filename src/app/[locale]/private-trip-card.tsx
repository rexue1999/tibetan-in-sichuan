import Link from 'next/link';

/**
 * Single product card for the entire Private Tours catalog.
 *
 * Every category on `/<locale>/routes` (Chengdu Day Trips, Western Sichuan
 * Western Sichuan Private Tours, Custom Private Tours) renders this same component: one
 * 4:3 media slot, one tag/title/description/caption/CTA stack, one clickable
 * surface. Named itineraries link to their detail page; route ideas without a
 * published itinerary open a prefilled WhatsApp inquiry, so no card is a
 * dead end and no card gets a one-off layout.
 */
export type PrivateTripCardProps = {
  href: string;
  external?: boolean;
  image?: string;
  alt?: string;
  tag: string;
  title: string;
  text: string;
  caption?: string;
  cta: string;
  /** Legacy alias kept so existing visual audits keep targeting `#day-trips .cj-en-r-daycard`. */
  dayCard?: boolean;
};

export default function PrivateTripCard({
  href,
  external = false,
  image,
  alt,
  tag,
  title,
  text,
  caption,
  cta,
  dayCard = false,
}: PrivateTripCardProps) {
  const className = `cj-en-r-product${dayCard ? ' cj-en-r-daycard' : ''}`;

  const content = (
    <>
      <div className="pic">
        {image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={image} alt={alt ?? title} loading="lazy" />
        ) : (
          /* No verified destination photo exists for this idea: a neutral line
             motif keeps the card geometry uniform without passing off an
             unrelated image as a real photograph. */
          <div className="pic-placeholder" aria-hidden="true">
            <svg viewBox="0 0 96 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M4 46L28 20L44 36L60 16L92 46"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M4 53H92" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="74" cy="15" r="5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </div>
        )}
      </div>
      <div className="body">
        <p className="tag">{tag}</p>
        <h3>{title}</h3>
        <p className="desc">{text}</p>
        {caption ? (
          <p className="caption">{caption}</p>
        ) : (
          <p className="caption" aria-hidden="true" />
        )}
        <span className="go">{cta} →</span>
      </div>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
