import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { teamMembers } from '../../content/company';

/**
 * The argument blocks, rebuilt on the editorial layout.
 *
 * Same order and same copy as before — three regions, then the permit, then the
 * comparison, then the land, then the people. What changed is the form: the
 * regions are now photographs with the region name set into the frame instead
 * of a dark card grid, and the permit facts sit on the brick band that used to
 * be reserved for the closing statement.
 *
 * All copy still comes from `messages/*.json`, so the four locales cannot drift
 * apart; the only literals here are image paths and the chip styling.
 */

type Fact = { n: string; title: string; text: string };
type CompareRow = { k: string; tar: string; kham: string };
type LandItem = { name: string; meta: string; text: string };
type RegionCard = {
  cn: string;
  rom: string;
  local: string;
  where: string;
  text: string;
  status: string;
  state: 'closed' | 'open' | 'split';
};

/**
 * One photograph per region, in the same order as `three.cards` — Ü-Tsang,
 * Amdo, Kham. They are 3:4 crops, cut in the file rather than by the browser:
 * the cards are one width on desktop and another on a phone, and `object-fit`
 * on a 4:3 source would ship the middle third of a mountain.
 */
const REGION_IMAGES = [
  '/images/home/region-utsang.jpg?v=1',
  '/images/home/region-amdo.jpg?v=1',
  '/images/home/region-kham.jpg?v=1',
] as const;

export async function ThreeRegionsSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'three' });
  const cards = t.raw('cards') as RegionCard[];

  return (
    <section id="three" className="cj-sec">
      <div className="cj-wrap">
        <div className="cj-head">
          <div>
            <p className="cj-eyebrow">{t('label')}</p>
            <h2 className="cj-display">{t('title')}</h2>
          </div>
          <p className="cj-side">{t('lede')}</p>
        </div>

        <div className="cj-regions">
          {cards.map((c, i) => (
            <article key={c.rom} className="cj-region">
              <div className="cj-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={REGION_IMAGES[i]} alt={c.where} loading="lazy" />
                <span className={'cj-chip' + (c.state === 'open' ? ' is-open' : '')}>
                  {c.status}
                </span>
                <div className="cj-name">
                  <div className="cn">{locale === 'zh' ? c.cn : c.local}</div>
                  <div className="en">
                    {locale === 'zh'
                      ? c.rom
                      : locale === 'th'
                        ? `${c.rom} · ${c.cn}`
                        : `(${c.cn})`}
                  </div>
                </div>
              </div>
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#8C3B2E] mt-4 mb-2">
                {c.where}
              </p>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function PermitSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'permit' });
  const tl = await getTranslations({ locale, namespace: 'permitPage' });
  const facts = t.raw('facts') as Fact[];

  return (
    <section id="permit" className="cj-band scroll-mt-16">
      <div className="cj-wrap cj-inner">
        <p className="cj-mark">{t('label')}</p>
        <h2 className="cj-display">{t('title')}</h2>
        <p className="cj-lede">{t('lede')}</p>

        <div className="cj-facts">
          {facts.map((f) => (
            <div key={f.n} className="cj-fact">
              <p className="n">{f.n}</p>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>

        {/*
          The turn. Same dark block as before, but it no longer needs its own
          background: sitting at the foot of the brick band with a hairline above
          it, the contrast does the work and the page keeps one band instead of
          three stacked panels.
        */}
        <div className="cj-turn">
          <div>
            <p>{t('turnTitle')}</p>
            <p className="cj-note">{t('turnText')}</p>
          </div>
          <Link href={`/${locale}/tibet-without-permit`} className="cj-link-light">
            {tl('link')} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export async function CompareSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'compare' });
  const rows = t.raw('rows') as CompareRow[];
  const head = t.raw('head') as string[];

  return (
    <section id="why" className="cj-sec scroll-mt-16">
      <div className="cj-wrap">
        <div className="cj-head">
          <div>
            <p className="cj-eyebrow">{t('label')}</p>
            <h2 className="cj-display">{t('title')}</h2>
          </div>
          <p className="cj-side">{t('lede')}</p>
        </div>

        <div className="cj-compare">
          <div className="cj-row is-head">
            <span>{head[0]}</span>
            <span>{head[1]}</span>
            <span>{head[2]}</span>
          </div>
          {rows.map((r) => (
            <div key={r.k} className="cj-row">
              <div className="k">{r.k}</div>
              {/* `data-label` feeds the column header back in on phones, where
                  the header row is hidden and three columns of prose would be
                  unreadable. One copy of the text, two layouts. */}
              <div className="tar" data-label={head[1]}>
                {r.tar}
              </div>
              <div className="kham" data-label={head[2]}>
                {r.kham}
              </div>
            </div>
          ))}
        </div>

        <p className="cj-note">{t('note')}</p>
      </div>
    </section>
  );
}

export async function LandSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'land' });
  const items = t.raw('items') as LandItem[];

  return (
    <section id="land" className="cj-sec scroll-mt-16" style={{ background: 'var(--paper)' }}>
      <div className="cj-wrap">
        <div className="cj-head">
          <div>
            <p className="cj-eyebrow">{t('label')}</p>
            <h2 className="cj-display">{t('title')}</h2>
          </div>
          <p className="cj-side">{t('lede')}</p>
        </div>

        <div className="cj-land">
          {items.map((item) => (
            <div key={item.name}>
              <p className="meta">{item.meta}</p>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function WhoSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'who' });
  const ta = await getTranslations({ locale, namespace: 'about' });

  return (
    <section id="who" className="cj-sec cj-people scroll-mt-16">
      <div className="cj-wrap">
        <div className="cj-head">
          <div>
            <p className="cj-eyebrow">{t('label')}</p>
            <h2 className="cj-display">{t('title')}</h2>
          </div>
          <p className="cj-side">{t('lede')}</p>
        </div>

        <div className="cj-people-grid">
          {teamMembers.map((m) => (
            <figure key={m.id} className="cj-person">
              <div className="card">
                <div className="pic">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photo} alt={m.name} loading="lazy" />
                  ) : null}
                </div>
                <figcaption className="meta">
                  <div className="row">
                    <div className="nm">{m.name}</div>
                    <div className="role">
                      {m.i18nKey ? ta(`team.${m.i18nKey}.role` as any) : m.role}
                    </div>
                  </div>
                  <p className="bio">{t(`${m.id}Quote` as any)}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        <div className="cj-people-cta">
          <Link href={`/${locale}/about`} className="cj-btn cj-btn-outline">
            {t('cta')} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
