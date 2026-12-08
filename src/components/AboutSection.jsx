import { Link } from "react-router-dom";
import { about, business } from "../data/content.js";
import { Reveal } from "./Ui.jsx";
import { useGoogleRating } from "./GoogleRating.jsx";

export default function AboutSection() {
  const { rating } = useGoogleRating();
  const left = about.columns[0];
  const right = about.columns[1];

  return (
    <Reveal as="section" id="about" className="about-section" aria-labelledby="about-heading">
      <div className="about-stage">
        <div className="about-card">
          <div className="about-top">
            <div>
              <h2 id="about-heading" className="about-title">{about.title}</h2>
              <p className="about-subtitle">{about.subtitle}</p>
              <span className="about-rule" />
              <ul className="about-meta">
                {about.meta.map((m) => <li key={m}>{m}</li>)}
              </ul>
              <p className="about-tagline">{about.tagline}</p>
            </div>
            <p className="about-intro">{about.intro}</p>
          </div>

          <div className="about-cols">
            <div>
              {left.map((p, i) => <p key={p} className={i === 0 ? "about-lead" : undefined}>{p}</p>)}
            </div>
            <div>
              {right.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>

          <Link className="about-btn" to={about.cta.to}>
            {about.cta.label} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <figure className={about.photo ? "about-photo" : "about-photo is-logo"}>
          <img src={about.photo || "/logo-mark.png"} alt={about.photo ? about.photoCaption : ""} />
          <figcaption>{about.photoCaption}</figcaption>
        </figure>

        <ul className="about-stats">
          <li>
            <strong>{business.founded}</strong>
            <span className="about-stat-label">Est. in<br />Wellington</span>
          </li>
          <li>
            <a href={business.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
              <strong className={rating ? undefined : "about-stars"}>{rating ? rating.toFixed(1) : "★★★★★"}</strong>
              <span className="about-stat-label">Rated on<br />Google ↗</span>
            </a>
          </li>
          <li>
            <strong>{business.homesCleaned}</strong>
            <span className="about-stat-label">Homes<br />cleaned</span>
          </li>
          <li>
            <svg className="about-shield" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" />
              <path d="m8.5 12 2.5 2.5 4.5-5" />
            </svg>
            <span className="about-stat-label">Same team<br />every visit</span>
          </li>
        </ul>
      </div>
    </Reveal>
  );
}
