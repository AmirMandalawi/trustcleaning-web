import { Link } from "react-router-dom";
import { faqs } from "../data/content.js";
import { Reveal } from "./Ui.jsx";

// FAQ section at the bottom of the home page (linked from the footer as /#faq).
export default function HomeFaq() {
  return (
    <Reveal as="section" id="faq" className="home-faq" aria-labelledby="faq-heading">
      <div className="bleed home-faq-grid">
        <div className="home-faq-intro">
          <span className="section-eyebrow">Frequently Asked Questions - Wellington Cleaners</span>
          <h2 id="faq-heading">Questions we get asked</h2>
          <p>Can't see your question? <Link to="/#contact">Send us a message</Link> and we'll reply within a few hours.</p>
        </div>
        <div className="home-faq-list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
