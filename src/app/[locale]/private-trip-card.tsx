import Link from 'next/link';

/**
 * Single product card for the entire Private Tours catalog.
 *
 * Every duration group on `/<locale>/routes` (1-Day, 2-Day, 2–3-Day,
 * 3–4-Day and 4+ Day Private Tours) renders this same component: one 4:3
 * media slot, one uniform stack — title, duration, route, core highlights,
 * short introduction, best season and View Itinerary — and one clickable
 * surface. Every named private tour links to its own detail page, so no card
 * is a dead end and no card gets a one-off layout.
 */
export type PrivateTripCardProps = {
  href: string;
  external?: boolean;
  image?: string;
  alt?: string;
  duration: string;
  title: string;
  routeLine: string;
  highlights: string[];
  text: string;
  seasonLabel: string;
  bestSeason: string;
  caption?: string;
  cta: string;
};

export default function PrivateTripCard({
  href,
  external = false,
  image,
  alt,
  duration,
  title,
  routeLine,
  highlights,
  text,
  seasonLabel,
  bestSeason,
  caption,
  cta,
}: PrivateTripCardProps) {
  const content = (
    <>
      <div className="pic">
        {image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={image} alt={alt ?? title} loading="lazy" />
        ) : (
          /* No verified destination photo exists: a neutral line motif keeps
             the card geometry uniform without passing off an unrelated image
             as a real photograph. */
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
        <h3>{title}</h3>
        <p className="tag">{duration}</p>
        <p className="route">{routeLine}</p>
        <ul className="hl">
          {highlights.slice(0, 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="desc">{text}</p>
        <p className="season">
          <span>{seasonLabel}</span> · {bestSeason}
        </p>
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
      <a href={href} target="_blank" rel="noopener noreferrer" className="cj-en-r-product">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className="cj-en-r-product">
      {content}
    </Link>
  );
}
