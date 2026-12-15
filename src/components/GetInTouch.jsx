import { business } from "../data/content.js";
import QuoteForm from "./QuoteForm.jsx";

// "Get in touch" section at the bottom of the home page: contact details on the left,
// enquiry form on the right. Enquiries are sent by QuoteForm (see the note there).
export default function GetInTouch() {
  const hasPhone = business.phone && business.phone !== "FILL HERE";

  return (
    <section id="contact" className="touch" aria-labelledby="touch-heading">
      <div className="bleed touch-grid">
        <div className="touch-intro">
          <span className="section-eyebrow">Get in touch</span>
          <h2 id="touch-heading"><span>Tell us what cleaning you need.</span> <span>We'll send a quote.</span></h2>
          <p>Free, no-obligation quotes for cleaning homes, rentals and shared spaces across Wellington. We reply within a few hours.</p>
          <ul className="touch-details">
            {hasPhone && (
              <li>
                <span>Call</span>
                <a href={`tel:${business.phone}`}>{business.phoneDisplay || business.phone}</a>
              </li>
            )}
            <li>
              <span>Area</span>
              {business.area}
            </li>
            <li>
              <span>Reply</span>
              Within a few hours
            </li>
          </ul>
        </div>
        <div className="touch-card">
          <QuoteForm submitLabel="Send enquiry" />
        </div>
      </div>
    </section>
  );
}
