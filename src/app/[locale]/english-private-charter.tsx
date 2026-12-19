import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { whatsappLink, WA_INQUIRY } from '../../content/company';
import { charterRoute } from '../../content/routes';
import '../english-private-pages.css';

/**
 * English Private Charter page (`/en/routes/private-charter`).
 *
 * Rendered only when `locale === 'en'` (see routes/[slug]/page.tsx). The
 * zh/es/th detail pages keep the original template and copy. This component
 * owns the visible page and its FAQPage JSON-LD; the preserved BreadcrumbList
 * is passed in from the page so the breadcrumb markup stays unchanged.
 *
 * All facts follow the confirmed Private Car & Driver rules:
 *  - 5-seat SUV (2–4 guests) ¥1,200/day · 7-seat van (5–6 guests) ¥1,500/day
 *  - Up to 300 km or 9 hours per day, whichever comes first
 *  - Insurance / cancellation / overage details confirmed in the written quote
 *  - English-speaking driver, not automatically a professional tour guide
 *  - Styling lives under `.cj-en-pc-*` in english-private-pages.css
 */

type Rate = { vehicle: string; seats: string; price: string; unit: string };
type Fact = { k: string; v: string };
type TermCard = { title: string; text: string };
type Step = { title: string; text: string };
type Idea = { tag: string; title: string; text: string };
type FaqItem = { q: string; a: string };

export default async function EnglishPrivateCharter({
  locale,
  breadcrumbJsonLd,
}: {
  locale: string;
  breadcrumbJsonLd: unknown;
}) {
  const t = await getTranslations({ locale, namespace: 'privateCharterPage' });
  const tf = await getTranslations({ locale, namespace: 'privateCarFaq' });
  const tp = await getTranslations({ locale, namespace: 'privateCarHome' });

  const facts = (t.raw('hero.facts') as Fact[]) ?? [];
  const rates = (t.raw('pricing.rates') as Rate[]) ?? [];
  const included = (t.raw('pricing.included') as string[]) ?? [];
  const terms = (t.raw('pricing.terms') as string[]) ?? [];
  const termCards = (t.raw('pricing.cards') as TermCard[]) ?? [];
  const steps = (t.raw('process.steps') as Step[]) ?? [];
  const ideas = (tp.raw('referenceRoutes.cards') as Idea[]) ?? [];

  // Same source as the homepage FAQ, in the charter-specific order.
  const faqById = (tf.raw('byId') as Record<string, FaqItem>) ?? {};
  const charterOrder = (tf.raw('charterOrder') as string[]) ?? [];
  const faqItems = charterOrder.map((id) => faqById[id]).filter(Boolean);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const quoteHref = whatsappLink(WA_INQUIRY.privateCharter);

  return (
    <article className="cj-en-pc">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* HERO */}
      <header className="cj-en-pc-hero">
        <div className="cj-en-r-wrap cj-en-pc-hero-grid">
          <div>
            <p className="cj-en-r-eyebrow">{t('hero.eyebrow')}</p>
            <h1 className="cj-en-r-display">{t('hero.title')}</h1>
            <p className="cj-en-pc-sub">{t('hero.subtitle')}</p>
            <p className="cj-en-pc-lead">{t('hero.lead')}</p>
            <dl className="cj-en-pc-facts">
              {facts.map((fact) => (
                <div key={fact.k}>
                  <dt>{fact.k}</dt>
                  <dd>{fact.v}</dd>
                </div>
              ))}
            </dl>
            <div className="cj-en-r-actions">
              <a
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="cj-en-r-btn cj-en-r-btn--dark"
              >
                {t('hero.primaryCta')} <span aria-hidden>→</span>
              </a>
              <a href="#prices" className="cj-en-r-btn cj-en-pc-btn-outline">
                {t('hero.secondaryCta')} <span aria-hidden>↓</span>
              </a>
            </div>
          </div>

          <figure className="cj-en-pc-hero-fig">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={charterRoute.image} alt={t('hero.imageAlt')} />
            <figcaption>{t('hero.figureTag')}</figcaption>
          </figure>
        </div>
      </header>

      {/* RATES, VEHICLES, INCLUSIONS */}
      <section id="prices" className="cj-en-pc-pricing">
        <div className="cj-en-r-wrap">
          <div className="cj-en-pc-pricing-grid">
            <div className="cj-en-pc-pricing-copy">
              <p className="cj-en-r-eyebrow cj-en-pc-eyebrow-light">{t('pricing.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('pricing.title')}</h2>
              <p className="cj-en-pc-pricing-sub">{t('pricing.subtitle')}</p>
              <p className="cj-en-pc-pricing-note">{t('pricing.note')}</p>
              <div className="cj-en-r-actions">
                <a
                  href={quoteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cj-en-r-btn cj-en-r-btn--light"
                >
                  {t('pricing.cta')} <span aria-hidden>→</span>
                </a>
              </div>
            </div>

            <div className="cj-en-pc-card">
              <p className="label">{t('pricing.priceLabel')}</p>
              <ul className="cj-en-pc-rates">
                {rates.map((rate) => (
                  <li key={rate.vehicle}>
                    <span className="v">
                      {rate.vehicle}
                      <span className="seats">{rate.seats}</span>
                    </span>
                    <span className="amt">
                      {rate.price}
                      <span className="unit">{rate.unit}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="cj-en-pc-block">
                <p className="subhead">{t('pricing.includedTitle')}</p>
                <ul className="cj-en-pc-list">
                  {included.map((item) => (
                    <li key={item}>
                      <span className="tick" aria-hidden>
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="cj-en-pc-block">
                <p className="subhead">{t('pricing.termsTitle')}</p>
                <ul className="cj-en-pc-terms">
                  {terms.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="cj-en-pc-notecards">
            {termCards.map((card) => (
              <article key={card.title} className="cj-en-pc-notecard">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DRIVER BOUNDARY — English-speaking driver, not a guide */}
      <section id="driver" className="cj-en-pc-driver">
        <div className="cj-en-r-wrap cj-en-pc-driver-grid">
          <div>
            <p className="cj-en-r-eyebrow">{t('driver.eyebrow')}</p>
            <h2 className="cj-en-r-display">{t('driver.title')}</h2>
            <p className="cj-en-pc-driver-lead">{t('driver.lead')}</p>
            <p className="cj-en-pc-driver-note">{t('driver.note')}</p>
          </div>
          <div className="cj-en-pc-driver-cards">
            <article>
              <p className="k">{t('driver.guideLabel')}</p>
              <p>{t('driver.guideText')}</p>
            </article>
            <article>
              <p className="k">{t('driver.vehicleLabel')}</p>
              <p>{t('driver.vehicleText')}</p>
            </article>
          </div>
        </div>
      </section>

      {/* BOOKING PROCESS */}
      <section id="how-it-works" className="cj-en-pc-process">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{t('process.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('process.title')}</h2>
            </div>
            <p className="cj-en-r-side">{t('process.subtitle')}</p>
          </div>
          <ol className="cj-en-pc-steps">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="num" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="cj-en-pc-process-note">{t('process.note')}</p>
        </div>
      </section>

      {/* ROUTE IDEAS */}
      <section id="ideas" className="cj-en-pc-ideas">
        <div className="cj-en-r-wrap">
          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{t('ideas.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('ideas.title')}</h2>
            </div>
            <p className="cj-en-r-side">{t('ideas.subtitle')}</p>
          </div>
          <div className="cj-en-pc-ideas-grid">
            {ideas.map((idea) => (
              <article key={idea.title} className="cj-en-pc-idea">
                <p className="tag">{idea.tag}</p>
                <h3>{idea.title}</h3>
                <p>{idea.text}</p>
              </article>
            ))}
          </div>
          <div className="cj-en-r-actions">
            <Link href={`/${locale}/routes`} className="cj-en-r-btn cj-en-r-btn--dark">
              {t('ideas.cta')} <span aria-hidden>→</span>
            </Link>
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-link"
            >
              {t('ideas.waCta')} <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* SMALL-GROUP NOTE + FAQ */}
      <section id="faq" className="cj-en-pc-faqsec">
        <div className="cj-en-r-wrap">
          <aside className="cj-en-pc-sg">
            <div>
              <p className="cj-en-r-eyebrow">{t('smallGroup.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('smallGroup.title')}</h2>
              <p>{t('smallGroup.text')}</p>
            </div>
            <Link
              href={`/${locale}/routes#small-group`}
              className="cj-en-r-btn cj-en-pc-btn-outline"
            >
              {t('smallGroup.link')} <span aria-hidden>→</span>
            </Link>
          </aside>

          <div className="cj-en-r-head">
            <div>
              <p className="cj-en-r-eyebrow">{t('faq.eyebrow')}</p>
              <h2 className="cj-en-r-display">{t('faq.title')}</h2>
            </div>
            <p className="cj-en-r-side">{t('faq.subtitle')}</p>
          </div>

          <dl className="cj-en-pc-faq">
            {faqItems.map((item) => (
              <details key={item.q}>
                <summary>
                  <dt>
                    <span>{item.q}</span>
                  </dt>
                  <i aria-hidden>+</i>
                </summary>
                <dd>{item.a}</dd>
              </details>
            ))}
          </dl>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cj-en-pc-final">
        <div className="cj-en-r-wrap">
          <p className="cj-en-r-eyebrow cj-en-r-eyebrow--center">{t('finalCta.eyebrow')}</p>
          <h2 className="cj-en-r-display">{t('finalCta.title')}</h2>
          <p>{t('finalCta.text')}</p>
          <div className="cj-en-r-actions cj-en-r-actions--center">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="cj-en-r-btn cj-en-r-btn--light"
            >
              {t('finalCta.primary')} <span aria-hidden>→</span>
            </a>
            <Link href={`/${locale}/booking`} className="cj-en-r-btn cj-en-r-btn--ghost">
              {t('finalCta.secondary')}
            </Link>
            <Link href={`/${locale}/routes`} className="cj-en-pc-back">
              ← {t('finalCta.back')}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
