import { Link } from "react-router-dom";
import { business, trustBadges, audiences, testimonials, seo } from "../data/content.js";
import { usePageTitle, QuoteCta, Reveal } from "../components/Ui.jsx";
import GoogleRating from "../components/GoogleRating.jsx";
import AboutSection from "../components/AboutSection.jsx";

export default function Home() {
  usePageTitle("");
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <h1>Cleaning you don't have to think about.</h1>
          
          <div className="audiences">
            {audiences.map((a) => {
              const inner = (
                <>
                  <span className="eyebrow">{a.eyebrow}</span>
                  <h3>{a.title}</h3>
                  {a.text && <p>{a.text}</p>}
                  {a.link && <span className="go">{a.link}</span>}
                </>
              );
              const cls = a.dark ? "audience dark" : "audience";
              return a.href ? (
                <a key={a.title} href={a.href} className={cls}>{inner}</a>
              ) : (
                <Link key={a.title} to={a.to} className={cls}>{inner}</Link>
              );
            })}
          </div>
        </div>

        <div className="hero-footer">
          <div className="wrap hero-facts">
            <div className="hero-fact">
              <strong>Since {business.founded}</strong>
              <span>cleaning Wellington homes</span>
            </div>
            <GoogleRating />
            <div className="hero-fact">
              <strong>{business.homesCleaned}</strong>
              <span>homes cleaned</span>
            </div>
          </div>
        </div>
      </div>

      <div className="trust-strip">
        <div className="wrap trust-row">
          <div className="stats">
            {trustBadges.map((b) => (
              <div className="stat" key={b.title}>
                <strong>{b.title}</strong>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
          <div className="clients">
            <span className="clients-label">Trusted by</span>
            {business.clients.map((c) => <span className="chip" key={c}>{c}</span>)}
          </div>
        </div>
      </div>

      <Reveal as="section" id="services" className="seo-section" aria-labelledby="seo-heading">
        <div className="bleed">
          <h2 id="seo-heading" className="seo-heading">{seo.heading}</h2>
          <span className="section-eyebrow">What we do</span>
          <div className="seo-list">
            {seo.services.map((s) => (
              <Link className="seo-item" key={s.slug} to={`/services/${s.slug}`}>
                <h3>{s.title} <span className="seo-go" aria-hidden="true">→</span></h3>
                <p>{s.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      <AboutSection />

      <section className="testimonials">
        <div className="bleed">
          <span className="section-eyebrow">What clients say</span>
          <h2>From people who've actually used us.</h2>
        </div>
        <div className="marquee">
          <div className="marquee-track">
            {/* List is rendered twice so the scroll loops seamlessly */}
            {[...testimonials, ...testimonials].map((t, i) => (
              <figure className="t-card" key={i} aria-hidden={i >= testimonials.length || undefined}>
                <blockquote>"{t.quote}"</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
