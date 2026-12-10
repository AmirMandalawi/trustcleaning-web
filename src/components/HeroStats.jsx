import { business } from "../data/content.js";
import { useGoogleRating } from "./GoogleRating.jsx";

// Minimal stats band at the bottom of the home page hero:
// big numbers between thin lines, with the three promises on a line underneath.
const PROMISES = ["Same team every visit", "Clear quotes upfront", "Same-day turnovers"];
export default function HeroStats() {
  const { rating, count } = useGoogleRating();
  const url = business.googleReviewsUrl;
  const hasUrl = url && url !== "FILL HERE";
  const RatingTag = hasUrl ? "a" : "div";

  return (
    <div className="hstats">
      <div className="hstats-row">
        <RatingTag className="hstat" {...(hasUrl && { href: url, target: "_blank", rel: "noopener noreferrer" })}>
          <strong>
            {rating ? rating.toFixed(1) : "5.0"}
            <span className="hstat-star" aria-hidden="true">★</span>
          </strong>
          <span>{count ? `${count} Google reviews` : "Google reviews"}</span>
        </RatingTag>
        <div className="hstat">
          <strong>{business.founded}</strong>
          <span>Established · Wellington</span>
        </div>
        <div className="hstat">
          <strong>{business.homesCleaned}</strong>
          <span>Homes cleaned</span>
        </div>
      </div>
      <p className="hstats-note">
        {PROMISES.map((p, i) => (
          <span key={p}>
            {i > 0 && <span className="hstats-dot" aria-hidden="true">·</span>}
            {p}
          </span>
        ))}
      </p>
    </div>
  );
}
