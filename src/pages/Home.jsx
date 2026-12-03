import { Link } from "react-router-dom";
import { business, trustBadges, testimonials } from "../data/content.js";
import { usePageTitle, QuoteCta } from "../components/Ui.jsx";

export default function Home() {
  usePageTitle("");
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <h1>Cleaning you don't have to think about.</h1>
          <p>
            Reliable, consistent cleaning for Wellington homes and rental portfolios. The same
            team, upfront pricing, no surprises.
          </p>
          <div className="cta">
            <Link className="btn" to="/homeowners">I'm a homeowner</Link>
            <Link className="btn alt" to="/property-managers">I'm a property manager</Link>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="trust">
          {trustBadges.map((b) => <span key={b}>{b}</span>)}
        </div>
        <div className="trusted">Trusted by {business.clients.join(", ")}</div>
      </div>

      <section>
        <div className="wrap">
          <h2>What clients say</h2>
          <p className="sub">Replace these placeholders with real testimonials.</p>
          <div className="grid">
            {testimonials.map((t) => (
              <div className="card" key={t.who}>
                <blockquote className="quote">“{t.quote}”</blockquote>
                <div className="who">{t.who}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
