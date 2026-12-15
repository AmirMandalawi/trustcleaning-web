import { guarantee } from "../data/content.js";
import { Reveal } from "./Ui.jsx";

// The 24-hour re-clean guarantee band with its round seal. Used on the home page and "Our process".
export default function Guarantee() {
  return (
    <Reveal as="section" className="pr-guarantee" id="guarantee" aria-labelledby="guarantee-heading">
      <div className="bleed pr-guarantee-inner">
        <div className="pr-seal" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs>
              <path id="seal-ring" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
            </defs>
            <circle cx="100" cy="100" r="96" />
            <circle cx="100" cy="100" r="62" className="inner" />
            <text><textPath href="#seal-ring">RE-CLEAN GUARANTEE · FREE OF CHARGE · </textPath></text>
          </svg>
          <span className="pr-seal-mid"><b>24</b>hours</span>
        </div>
        <div>
          <span className="section-eyebrow">Our promise</span>
          <h2 id="guarantee-heading">{guarantee.title}</h2>
          <p>{guarantee.text}</p>
        </div>
      </div>
    </Reveal>
  );
}
