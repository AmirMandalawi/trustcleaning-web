import { partners } from "../data/content.js";
import { Reveal } from "./Ui.jsx";

// "Our partners" band on the home page: the property companies we clean for.
export default function Partners() {
  return (
    <Reveal as="section" className="partners" aria-labelledby="partners-heading">
      <div className="bleed partners-inner">
        <div className="partners-intro">
          <span className="section-eyebrow">Our partners</span>
          <h2 id="partners-heading">Trusted by Wellington's property managers</h2>
        </div>
        <ul className="partners-list">
          {partners.map((p) => (
            <li key={p.name}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="partner-card" aria-label={`${p.name} (opens their website)`}>
                <img src={p.logo} alt={p.name} loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
