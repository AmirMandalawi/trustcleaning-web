import { useEffect, useState } from "react";
import { business } from "../data/content.js";

// Live rating from Google Places API (New). Needs, in .env:
//   VITE_GOOGLE_PLACES_KEY  - an API key restricted to your domain (HTTP referrer)
//   VITE_GOOGLE_PLACE_ID    - your business's Place ID
// Without them, or if the request fails, it falls back to business.googleRating.
const KEY = import.meta.env.VITE_GOOGLE_PLACES_KEY;
const PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID;
const CACHE_KEY = "google-rating";
const CACHE_MS = 24 * 60 * 60 * 1000; // one request per visitor per day keeps API costs down

function readCache() {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY));
    return c && Date.now() - c.at < CACHE_MS ? c.data : null;
  } catch {
    return null;
  }
}

export function useGoogleRating() {
  const [data, setData] = useState(() => readCache() || business.googleRating);

  useEffect(() => {
    if (!KEY || !PLACE_ID || readCache()) return;
    const ctrl = new AbortController();
    fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}`, {
      headers: { "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": "rating,userRatingCount" },
      signal: ctrl.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((p) => {
        if (typeof p.rating !== "number") return;
        const fresh = { rating: p.rating, count: p.userRatingCount ?? null };
        localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: fresh }));
        setData(fresh);
      })
      .catch(() => {}); // keep the fallback
    return () => ctrl.abort();
  }, []);

  return data;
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
