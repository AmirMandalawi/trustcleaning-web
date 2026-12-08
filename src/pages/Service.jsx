import { Link, useParams } from "react-router-dom";
import { business, seo, trustBadges } from "../data/content.js";
import { usePageTitle, QuoteCta } from "../components/Ui.jsx";
import NotFound from "./NotFound.jsx";

export default function Service() {
  const { slug } = useParams();
  const service = seo.services.find((s) => s.slug === slug);
  usePageTitle(service ? `${service.title} | Wellington` : "Page not found");
  if (!service) return <NotFound />;

  const others = seo.services.filter((s) => s.slug !== slug);

  return (
    <>
      <div className="service-hero">
        <div className="bleed">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/services">Our services</Link> <span aria-hidden="true">/</span> {service.title}
          </nav>
          <h1>{service.title}</h1>
          <p className="service-intro">{service.intro}</p>
          <div className="service-actions">
            <Link className="btn" to="/contact">Get a free quote</Link>
            <a className="btn alt" href={`tel:${business.phone}`}>Call us</a>
          </div>
        </div>
      </div>

      <section className="service-body">
        <div className="bleed service-cols">
          <div>
            <span className="section-eyebrow">What's included</span>
            <ul className="service-checks">
              {service.included.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div>
            <span className="section-eyebrow">Ideal for</span>
            <ul className="service-checks">
              {service.idealFor.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <span className="section-eyebrow">Why Trust Cleaning</span>
            <ul className="service-why">
              {trustBadges.map((b) => (
                <li key={b.title}><strong>{b.title}</strong> {b.text}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="service-others">
        <div className="bleed">
          <span className="section-eyebrow">Other services</span>
          <div className="service-grid">
            {others.map((s) => (
              <Link className="service-card" key={s.slug} to={`/services/${s.slug}`}>
                <h3>{s.title}</h3>
                <span className="go">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
