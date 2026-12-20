import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import {
  teamMembers,
  whatsappLink,
  WA_INQUIRY,
  type TeamMember,
} from '../../content/company';
import { SITE_URL } from '../../lib/seo';
import '../english-private-pages.css';

/**
 * English About page (`/en/about`).
 *
 * Rendered only when `locale === 'en'` (see about/page.tsx). The zh/es/th
 * About pages keep the original template and copy.
 *
 * Confirmed positioning and rules:
 *  - Private Car & Driver is the main service; small-group experiences are
 *    separate products with their own arrangements.
 *  - Founder's 39-country experience is kept.
 *  - Aaron's role is "Founder"; Yinn's role and bio are unchanged.
 *  - Real team photos are kept; no stock photography replaces them.
 *  - Unverified headline numbers (founding year, team size, language count,
 *    route count) are removed rather than restated.
 *  - A driver is not automatically a professional tour guide.
 *  - BreadcrumbList + AboutPage JSON-LD keep the original shape.
 *  - Styling lives under `.cj-en-ab-*` in english-private-pages.css.
 */

type StorySection = { title: string; paragraphs: string[] };
type ValueItem = { title: string; text: string };
type TeamCopy = { role?: string; bio?: string };
type Card = { title: string; text: string };

export default async function EnglishAbout({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'about' });

  const intro = (t.raw('intro') as string[]) ?? [];
  const story = (t.raw('story') as StorySection[]) ?? [];
  const services = (t.raw('services.items') as Card[]) ?? [];
  const valuesMap = (t.raw('values') as Record<string, ValueItem>) ?? {};
  const valueOrder = (t.raw('valuesOrder') as string[]) ?? [];
  const teamText = (t.raw('team') as Record<string, TeamCopy>) ?? {};
  const langNames = (t.raw('langNames') as Record<string, string>) ?? {};

  const memberText = (m: TeamMember) => {
    if (!m.i18nKey) return { role: m.role, bio: m.bio };
    const entry = teamText[m.i18nKey];
    if (!entry || !entry.role || !entry.bio) return { role: m.role, bio: m.bio };
    return { role: entry.role, bio: entry.bio };
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('home'), item: `${SITE_URL}/${locale}` },
      {
        '@type': 'ListItem',
        position: 2,
        name: t('label'),
        item: `${SITE_URL}/${locale}/about`,
      },
    ],
  };

  // AboutPage schema tied to the site's Organisation entity (@id unchanged).
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: t('title'),
    description: t('subtitle'),
    url: `${SITE_URL}/${locale}/about`,
    mainEntity: { '@id': `${SITE_URL}/#organization` },
    inLanguage: locale,
  };

  const quoteHref = whatsappLink(WA_INQUIRY.privateCharter);
  const glance = (t.raw('glance') as { k: string; v: string }[]) ?? [];

  return (
    <article className="cj-en-ab">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      {/* HERO */}
      <header className="cj-en-ab-hero">
        <div className="cj-en-ab-wrap cj-en-ab-hero-grid">
          <div>
            <p className="cj-en-ab-eyebrow">{t('label')}</p>
            <h1 className="cj-en-ab-display">{t('title')}</h1>
            <p className="cj-en-ab-sub">{t('subtitle')}</p>
            <p className="cj-en-ab-lead">{t('lead')}</p>
            <div className="cj-en-ab-actions">
              <a
                className="cj-en-ab-btn cj-en-ab-btn--primary"
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('heroCta')}
              </a>
              <Link className="cj-en-ab-btn cj-en-ab-btn--ghost" href={`/${locale}/routes/private-charter`}>
                {t('heroSecondary')}
              </Link>
            </div>
          </div>

          {glance.length > 0 ? (
            <dl className="cj-en-ab-glance">
              {glance.map((item) => (
                <div key={item.k}>
                  <dt>{item.k}</dt>
                  <dd>{item.v}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </header>

      {/* STORY — keeps the founder's 39-country experience */}
      <section className="cj-en-ab-sec" id="story">
        <div className="cj-en-ab-wrap cj-en-ab-story-grid">
          <div>
            <p className="cj-en-ab-eyebrow">{t('storyTitle')}</p>
            <h2 className="cj-en-ab-h2">{t('storyHead')}</h2>
          </div>
          <div>
            {intro.map((paragraph, i) => (
              <p key={`intro-${i}`} className="cj-en-ab-p cj-en-ab-p--lead">
                {paragraph}
              </p>
            ))}
            {story.map((block) => (
              <div key={block.title} className="cj-en-ab-story-block">
                <h3>{block.title}</h3>
                {block.paragraphs.map((paragraph, i) => (
                  <p key={i} className="cj-en-ab-p">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE DO — driver boundary, vehicles, small-group & guide lock */}
      <section className="cj-en-ab-sec cj-en-ab-sec--cream" id="how-we-work">
        <div className="cj-en-ab-wrap">
          <div className="cj-en-ab-head">
            <div>
              <p className="cj-en-ab-eyebrow">{t('services.eyebrow')}</p>
              <h2 className="cj-en-ab-h2">{t('services.title')}</h2>
            </div>
            <p className="cj-en-ab-side">{t('services.lede')}</p>
          </div>

          <div className="cj-en-ab-cards">
            {services.map((card) => (
              <div key={card.title} className="cj-en-ab-card">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>

          <div className="cj-en-ab-boundary">
            <div>
              <p className="cj-en-ab-mini">{t('services.driverLabel')}</p>
              <p className="cj-en-ab-statement">{t('services.driverStatement')}</p>
            </div>
            <div>
              <p className="cj-en-ab-mini">{t('services.groupLabel')}</p>
              <p className="cj-en-ab-statement">{t('services.groupStatement')}</p>
            </div>
          </div>

          <div className="cj-en-ab-actions cj-en-ab-actions--left">
            <Link className="cj-en-ab-btn cj-en-ab-btn--dark" href={`/${locale}/routes/private-charter`}>
              {t('services.cta')}
            </Link>
            <Link className="cj-en-ab-btn cj-en-ab-btn--ghost-dark" href={`/${locale}/routes`}>
              {t('services.ctaRoutes')}
            </Link>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="cj-en-ab-sec" id="values">
        <div className="cj-en-ab-wrap">
          <div className="cj-en-ab-head">
            <div>
              <p className="cj-en-ab-eyebrow">{t('valuesTitle')}</p>
              <h2 className="cj-en-ab-h2">{t('valuesHead')}</h2>
            </div>
            <p className="cj-en-ab-side">{t('valuesLede')}</p>
          </div>

          <div className="cj-en-ab-values">
            {valueOrder.map((key, i) => {
              const v = valuesMap[key];
              if (!v) return null;
              return (
                <div key={key} className="cj-en-ab-value">
                  <div className="cj-en-ab-num">{String(i + 1).padStart(2, '0')}</div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TEAM — real photos, Aaron = Founder, Yinn unchanged */}
      <section className="cj-en-ab-sec cj-en-ab-sec--cream" id="team">
        <div className="cj-en-ab-wrap">
          <div className="cj-en-ab-head cj-en-ab-head--center">
            <div>
              <p className="cj-en-ab-eyebrow">{t('teamTitle')}</p>
              <h2 className="cj-en-ab-h2">{t('teamHead')}</h2>
            </div>
            <p className="cj-en-ab-side">{t('teamNote')}</p>
          </div>

          <div className="cj-en-ab-team">
            {teamMembers.map((member) => {
              const { role, bio } = memberText(member);
              return (
                <div key={member.id} className="cj-en-ab-person">
                  <div className="cj-en-ab-pic">
                    {member.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={member.photo} alt={member.name} />
                    ) : (
                      <span>{member.name.slice(0, 1)}</span>
                    )}
                  </div>
                  <div className="cj-en-ab-person-meta">
                    <h3>{member.name}</h3>
                    <div className="cj-en-ab-role">{role}</div>
                    <p>{bio}</p>
                    <div className="cj-en-ab-speaks">
                      {t('speaks')}: {member.languages.map((l) => langNames[l] ?? l).join(', ')}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cj-en-ab-final">
        <div className="cj-en-ab-wrap">
          <p className="cj-en-ab-eyebrow">{t('ctaTitle')}</p>
          <h2>{t('ctaHead')}</h2>
          <p className="cj-en-ab-final-text">{t('ctaText')}</p>
          <div className="cj-en-ab-actions cj-en-ab-actions--center">
            <a
              className="cj-en-ab-btn cj-en-ab-btn--primary"
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('ctaWhatsapp')}
            </a>
            <Link className="cj-en-ab-btn cj-en-ab-btn--ghost-light" href={`/${locale}/booking`}>
              {t('ctaBooking')}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
