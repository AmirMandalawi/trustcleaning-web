import { useState } from "react";

// DRAFT: big "Trust Cleaning" on the home page.
// The text starts grimy; the hand and cloth from the logo wipe across it left to right,
// leaving shiny clean text behind. Click the heading to play it again.
const LINES = ["Trust", "Cleaning"];
const SPARKLES = [
  { left: "-3%", top: "-4%", size: 0.32, delay: 0 },
  { left: "96%", top: "-8%", size: 0.42, delay: 0.25 },
  { left: "99%", top: "70%", size: 0.26, delay: 0.5 },
  { left: "47%", top: "44%", size: 0.2, delay: 0.7 },
];

export default function HeroBrand() {
  const [run, setRun] = useState(0);
  const lines = LINES.map((l) => <span key={l}>{l}</span>);

  return (
    <h1 className="hero-brand" aria-label="Trust Cleaning">
      <span className="brand-wipe" key={run} onClick={() => setRun((n) => n + 1)} aria-hidden="true">
        <span className="brand-dirty">{lines}</span>
        <span className="brand-clean">{lines}</span>
        <img className="brand-hand" src="/hand-cloth.png" alt="" />
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="brand-sparkle"
            style={{ left: s.left, top: s.top, "--s": `${s.size}em`, animationDelay: `calc(var(--wipe-end) + ${s.delay}s)` }}
          />
        ))}
      </span>
    </h1>
  );
}
