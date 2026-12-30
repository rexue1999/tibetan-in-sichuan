import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { charterRoute } from '../../content/routes';
import '../home-business-lines.css';

/**
 * Homepage business-line overview. Shows the two distinct travel products
 * (Private Tours vs Small Group Tours) and the premium transportation service,
 * without repeating individual route cards on the homepage.
 */

type Category = { eyebrow: string; title: string; text: string; href: string };
type Vehicle = { name: string; model: string; text: string };

export default async function HomeBusinessLines({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'ia' });
  const home = t.raw('home') as {
    privateEyebrow: string;
    privateTitle: string;
    privateIntro: string;
    privateCta: string;
    smallEyebrow: string;
    smallTitle: string;
    smallIntro: string;
    smallCta: string;
    transportEyebrow: string;
    transportTitle: string;
    transportIntro: string;
    transportCta: string;
    vehicles: Vehicle[];
    vehicleNote: string;
    smallNote: string;
  };
  const categories = (t.raw('privateTours.categories') as Category[]) ?? [];

  return (
    <>
      {/* 1 — PRIVATE TOURS */}
      <section id="private-tours" className="cj-hb cj-hb--private">
        <div className="cj-wrap">
          <div className="cj-hb-head">
            <div>
              <p className="cj-eyebrow">{home.privateEyebrow}</p>
              <h2 className="cj-display">{home.privateTitle}</h2>
            </div>
            <p className="cj-hb-intro">{home.privateIntro}</p>
          </div>

          <div className="cj-hb-cats">
            {categories.map((cat) => (
              <Link key={cat.title} href={`/${locale}${cat.href}`} className="cj-hb-cat">
                <span className="k">{cat.eyebrow}</span>
                <h3>{cat.title}</h3>
                <p>{cat.text}</p>
                <span className="go" aria-hidden>→</span>
              </Link>
            ))}
          </div>

          <div className="cj-hb-actions">
            <Link href={`/${locale}/routes`} className="cj-en-r-link">
              {home.privateCta} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2 — SMALL GROUP TOURS (independent shared travel) */}
      <section id="small-groups" className="cj-hb cj-hb--small">
        <div className="cj-wrap">
          <div className="cj-hb-split">
            <div>
              <p className="cj-eyebrow">{home.smallEyebrow}</p>
              <h2 className="cj-display">{home.smallTitle}</h2>
              <p className="cj-hb-intro" style={{ marginTop: 16 }}>{home.smallIntro}</p>
              <p className="cj-hb-note">{home.smallNote}</p>
              <div className="cj-hb-actions">
                <Link href={`/${locale}/small-groups`} className="cj-en-r-link">
                  {home.smallCta} <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
            <div className="cj-sg-compare" aria-label={home.smallTitle}>
              <table>
                <thead>
                  <tr>
                    <th scope="col" aria-label={home.smallTitle} />
                    <th scope="col">{home.privateTitle}</th>
                    <th scope="col">{home.smallTitle}</th>
                  </tr>
                </thead>
                <tbody>
                  {((t.raw('comparison.rows') as { label: string; private: string; small: string }[]) ?? []).map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.private}</td>
                      <td>{row.small}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — PREMIUM PRIVATE TRANSPORTATION */}
      <section id="premium-transportation" className="cj-hb cj-hb--transport">
        <div className="cj-wrap">
          <p className="cj-eyebrow cj-en-r-eyebrow">{home.transportEyebrow}</p>
          <h2 className="cj-display">{home.transportTitle}</h2>
          <p className="cj-hb-intro" style={{ marginTop: 14, maxWidth: 760 }}>{home.transportIntro}</p>

          <div className="cj-hb-vehicles">
            {home.vehicles.map((v) => (
              <div key={v.name} className="cj-hb-vehicle">
                <h3>{v.name}</h3>
                <p className="model">{v.model}</p>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
          <p className="cj-hb-vehicle-note">{home.vehicleNote}</p>

          <div className="cj-hb-actions">
            <Link href={`/${locale}/routes/${charterRoute.slug}`} className="cj-en-r-link">
              {home.transportCta} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
