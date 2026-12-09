import { business } from "../data/content.js";

// Google score, set by hand in content.js (business.googleRating).
export function useGoogleRating() {
  return business.googleRating;
}

export default function GoogleRating() {
  const { rating, count } = useGoogleRating();
  const url = business.googleReviewsUrl;
  const hasUrl = url && url !== "FILL HERE";
  const Tag = hasUrl ? "a" : "div";

  return (
    <Tag
      className="hero-fact google-rating"
      {...(hasUrl && { href: url, target: "_blank", rel: "noopener noreferrer" })}
    >
      <strong>
        {rating ? `${rating.toFixed(1)} ` : "Google reviews "}
        <span className="stars" role="img" aria-label="5 stars">★★★★★</span>
      </strong>
      <span>{rating && count ? `from ${count} Google reviews` : "Rated by our clients on Google"}</span>
    </Tag>
  );
}
