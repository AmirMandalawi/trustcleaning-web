import { Link } from "react-router-dom";
import { seo } from "../data/content.js";
import { usePageTitle, QuoteCta } from "../components/Ui.jsx";

export default function Services() {
  usePageTitle("Cleaning services in Wellington");
  return (
    <>
      <div className="service-hero">
        <div className="bleed">
          <span className="section-eyebrow">Our services</span>
          <h1>{seo.heading}</h1>
          <p className="service-intro">{seo.intro[0]}</p>
        </div>
      </div>
      <section className="service-others">
        <div className="bleed service-grid">
          {seo.services.map((s) => (
            <Link className="service-card" key={s.slug} to={`/services/${s.slug}`}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="go">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
