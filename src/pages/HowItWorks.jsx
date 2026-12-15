import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { business, processSteps } from "../data/content.js";
import { usePageTitle } from "../components/Ui.jsx";
import { useGoogleRating } from "../components/GoogleRating.jsx";
import GetInTouch from "../components/GetInTouch.jsx";
import Guarantee from "../components/Guarantee.jsx";

// "Our process" page: hero, a flow chart of the four steps, the steps in detail,
// the 24-hour guarantee, then the enquiry form.
const ICONS = {
  phone: <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />,
  chat: (
    <>
      <path d="M4 5h16v11H9l-5 4V5Z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l2-2.5h6L17 8h3v11H4V8Z" />
      <circle cx="12" cy="13" r="3.4" />
    </>
  ),
  house: (
    <>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
      <path d="M4 10h16M8 3.5v4M16 3.5v4" />
      <path d="m9 15 2 2 4-4" />
    </>
  ),
  sparkle: <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z" />,
};

function Icon({ name, filled }) {
  return (
    <svg viewBox="0 0 24 24" className={filled ? "pr-ico filled" : "pr-ico"} aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const pad = (n) => String(n).padStart(2, "0");

export default function HowItWorks() {
  usePageTitle("Our process");
  const { rating, count } = useGoogleRating();
  const tel = `tel:${business.phone}`;

  // "What to expect": on PC a step opens on hover. Phones can't hover, so there
  // the step passing the middle of the screen opens (tapping one opens it too).
  const stepsRef = useRef(null);
  const [openStep, setOpenStep] = useState(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setOpenStep(Number(e.target.dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    stepsRef.current.querySelectorAll(".pr-step").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="pr-hero">
        {/* Background: a cleaned-home photo under a soft light wash, with colour glows */}
        <div className="pr-bg" aria-hidden="true">
          <span className="pr-photo" />
          <span className="pr-glow pr-glow-a" />
          <span className="pr-glow pr-glow-b" />
          <span className="pr-glow pr-glow-c" />
          <span className="pr-dots" />
        </div>
        <div className="bleed pr-hero-inner">
          <span className="section-eyebrow">HOW IT WORKS</span>
          <h1 className="pr-title">Our process</h1>
          <p className="pr-trust">
            <span className="pr-stars" aria-hidden="true">★★★★★</span>
            {rating ? rating.toFixed(1) : "5.0"} from {count} Google reviews
            <span className="pr-trust-line">Free, no-obligation quotes</span>
            <span className="pr-trust-guarantee">24-hour re-clean guarantee, free of charge</span>
          </p>
        </div>

        {/* The process as a connected flow, attached to the header */}
        <div className="bleed">
          <div className="pr-flow">
          <ol className="pr-chart" aria-label="Our process in four steps">
            {processSteps.map((s, i) => (
              <li className="pr-node" key={s.title} style={{ "--i": i }}>
                <div className="pr-bubble">
                  <Icon name={s.icon} />
                  <span className="pr-num">{pad(i + 1)}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                {s.options && (
                  <div className="pr-fork" aria-label="Either">
                    <span><Icon name="camera" /> {s.options[0]}</span>
                    <em>or</em>
                    <span><Icon name="house" /> {s.options[1]}</span>
                  </div>
                )}
              </li>
            ))}
            <li className="pr-node pr-finish" style={{ "--i": processSteps.length }}>
              <div className="pr-bubble">
                <Icon name="sparkle" filled />
              </div>
              <h3>Spotless!</h3>
              <p>We clean, you relax</p>
            </li>
          </ol>
          </div>
          <div className="pr-actions pr-flow-actions">
            <Link className="btn" to="#contact">Get a free quote</Link>
            <a className="btn alt" href={tel}>Call {business.phone}</a>
          </div>
        </div>
      </section>

      {/* Steps in detail */}
      <section className="pr-detail" aria-labelledby="pr-detail-heading">
        <div className="bleed pr-detail-grid">
          <div className="pr-detail-intro">
            <span className="section-eyebrow">Step by step</span>
            <h2 id="pr-detail-heading" className="pr-h2">What to <em>expect</em></h2>
            <p>Booking a clean should be the easy part. Here's exactly what happens after you reach out.</p>
            <p>
              Every job is different, so we take the time to understand your home before we price it. That way the
              quote you get is the price you pay, and the team that turns up knows exactly what you're expecting.
            </p>          </div>
          <ol className="pr-steps" ref={stepsRef}>
            {processSteps.map((s, i) => (
              <li
                className={openStep === i ? "pr-step is-active" : "pr-step"}
                key={s.title}
                data-i={i}
                tabIndex={0}
                onClick={() => setOpenStep((open) => (open === i ? null : i))}
                aria-expanded={openStep === i}
              >
                <span className="pr-step-num" aria-hidden="true">{pad(i + 1)}</span>
                <div>
                  <h3>{s.title} <span className="pr-step-go" aria-hidden="true">→</span></h3>
                  <div className="pr-step-more"><p>{s.text}</p></div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Guarantee />

      <GetInTouch />
    </>
  );
}
