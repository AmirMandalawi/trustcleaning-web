import { useEffect, useRef, useState } from "react";
import { business, googleReviews, testimonials } from "../data/content.js";

// Reviews section: the 5-star Google reviews saved in content.js (googleReviews),
// followed by a small row of client testimonials (testimonials).
export default function Testimonials() {
  const { rating, count } = business.googleRating;
  const items = googleReviews;

  const track = useRef(null);
  const [progress, setProgress] = useState({ start: 0, size: 1 });
  const updateProgress = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth;
    setProgress({ start: el.scrollLeft / max, size: Math.min(1, el.clientWidth / max) });
  };
  // Re-measure whenever the row or its cards change size (fonts loading, window resizing).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    updateProgress();
    const ro = new ResizeObserver(updateProgress);
    ro.observe(el);
    [...el.children].forEach((c) => ro.observe(c));
    document.fonts?.ready.then(updateProgress);
    return () => ro.disconnect();
  }, [items.length]);

  // The bar under the cards is a scrollbar: drag the dark part, click anywhere on the bar
  // to jump there, or use the arrow keys when it is focused.
  const bar = useRef(null);
  const drag = useRef(null);
  const onBarDown = (e) => {
    const el = track.current;
    const b = bar.current;
    if (!el || !b) return;
    e.preventDefault();
    const rect = b.getBoundingClientRect();
    const scale = el.scrollWidth / rect.width; // px of scrolling per px of bar
    const thumbLeft = rect.left + (el.scrollLeft / el.scrollWidth) * rect.width;
    const thumbWidth = (el.clientWidth / el.scrollWidth) * rect.width;
    // Clicking the bar outside the thumb moves the thumb's centre to the pointer first.
    if (e.clientX < thumbLeft || e.clientX > thumbLeft + thumbWidth) {
      el.style.scrollSnapType = "none";
      el.scrollLeft = (e.clientX - rect.left - thumbWidth / 2) * scale;
    }
    el.style.scrollSnapType = "none"; // snapping would fight the drag; restored on release
    el.style.scrollBehavior = "auto";
    drag.current = { x: e.clientX, left: el.scrollLeft, scale };
    b.setPointerCapture(e.pointerId);
    b.focus();
  };
  const onBarMove = (e) => {
    if (!drag.current) return;
    track.current.scrollLeft = drag.current.left + (e.clientX - drag.current.x) * drag.current.scale;
  };
  const onBarUp = () => {
    if (!drag.current) return;
    drag.current = null;
    const el = track.current;
    el.style.scrollSnapType = "";
    el.style.scrollBehavior = "";
  };
  const onBarKey = (e) => {
    const el = track.current;
    const card = el.firstElementChild?.getBoundingClientRect().width || el.clientWidth;
    const step = { ArrowRight: card, ArrowLeft: -card, Home: -el.scrollWidth, End: el.scrollWidth }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    el.scrollBy({ left: step, behavior: "smooth" });
  };

  const reviewsUrl = business.googleReviewsUrl;

  return (
    <section className="testimonials" aria-labelledby="reviews-heading">
      <div className="bleed">
        <div className="reviews-head">
          <h2 id="reviews-heading">Trusted by Wellington homeowners</h2>
          <a className="reviews-badge" href={reviewsUrl} target="_blank" rel="noopener noreferrer">
            <GoogleG />
            <span className="reviews-badge-name">Google Reviews</span>
            {rating && <strong>{rating.toFixed(1)}</strong>}
            <span className="review-stars" aria-label="5 stars">★★★★★</span>
            {count && <span className="reviews-count">{count} reviews</span>}
          </a>
        </div>

        <div className="reviews-track" id="reviews-track" ref={track} onScroll={updateProgress}>
          {items.map((r, i) => (
            <ReviewCard key={i} review={r} />
          ))}
        </div>

        {/* Only when some cards are off screen (small margin for rounding) */}
        {progress.size < 0.98 && (
          <div
            className="reviews-progress"
            ref={bar}
            role="scrollbar"
            aria-controls="reviews-track"
            aria-orientation="horizontal"
            aria-label="Scroll reviews"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round((progress.start / (1 - progress.size)) * 100)}
            tabIndex={0}
            onPointerDown={onBarDown}
            onPointerMove={onBarMove}
            onPointerUp={onBarUp}
            onPointerCancel={onBarUp}
            onKeyDown={onBarKey}
          >
            <span style={{ left: `${progress.start * 100}%`, width: `${progress.size * 100}%` }} />
          </div>
        )}

        {testimonials.length > 0 && (
          <div className="client-words" aria-labelledby="client-words-heading">
            <h3 id="client-words-heading" className="section-eyebrow">More from our clients</h3>
            <div className="client-words-grid">
              {testimonials.map((q) => (
                <figure className="client-word" key={q.name + q.quote.slice(0, 20)}>
                  <blockquote>“{q.quote}”</blockquote>
                  <figcaption>
                    <Avatar name={q.name} photo={null} />
                    <span>
                      <strong>{q.name}</strong>
                      <small>{q.role}</small>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ReviewCard({ review }) {
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);
  const textRef = useRef(null);

  // Show "Read more" only when the text is cut off; re-check when the card resizes.
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const check = () => !el.classList.contains("is-open") && setClamped(el.scrollHeight > el.clientHeight + 1);
    check();
    document.fonts?.ready.then(check); // text re-wraps once the web fonts load
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [review.text]);

  return (
    <figure className="review-card">
      <span className="review-stars" aria-label="5 stars">★★★★★</span>
      <blockquote ref={textRef} className={open ? "is-open" : undefined}>
        {review.text}
      </blockquote>
      {(clamped || open) && (
        <button type="button" className="review-more" onClick={() => setOpen((o) => !o)}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <figcaption>
        <Avatar name={review.name} photo={review.photo} />
        <span>
          <strong>{review.name}</strong>
          {review.date && <small>{review.date} · Google review</small>}
        </span>
      </figcaption>
    </figure>
  );
}

// Reviewer's Google photo, or their initials if they have none (or it fails to load).
function Avatar({ name, photo }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  if (photo && !failed) {
    return (
      <img
        className="review-avatar"
        src={photo}
        alt=""
        width="44"
        height="44"
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    );
  }
  return <span className="review-avatar is-initials" aria-hidden="true">{initials}</span>;
}

function GoogleG() {
  return (
    <svg className="google-g" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
