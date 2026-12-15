import { useState } from "react";
import { Link } from "react-router-dom";
import { business, workCompare, workGallery } from "../data/content.js";
import { Reveal } from "./Ui.jsx";

// "Our work" section on the home page: a bento grid with one big before/after slider
// and the finished-job photos. Photos live in public/work/, listed in content.js.
function Photo({ src, alt, kind, style }) {
  if (src) return <img src={src} alt={alt} loading="lazy" draggable="false" style={style} />;
  return (
    <div className={`work-ph work-ph-${kind}`} role="img" aria-label={`${kind} photo to come`}>
      <span>Add {kind} photo</span>
    </div>
  );
}

// Optional zoom on the "after" photo so it lines up with the "before" shot.
const alignStyle = (a) => a && { transform: `scale(${a.scale})`, transformOrigin: a.origin };

function BeforeAfter({ item }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="work-tile work-feature">
      <div className="work-compare" style={{ "--pos": `${pos}%` }}>
        <div className="work-layer">
          <Photo src={item.after} alt={`${item.title}, after`} kind="after" style={alignStyle(item.afterAlign)} />
        </div>
        <div className="work-layer work-before">
          <Photo src={item.before} alt={`${item.title}, before`} kind="before" />
        </div>
        <span className="work-tag work-tag-before" aria-hidden="true">Before</span>
        <span className="work-tag work-tag-after" aria-hidden="true">After</span>
        <span className="work-handle" aria-hidden="true"><span>‹ ›</span></span>
        <input
          type="range" min="0" max="100" value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Drag to compare before and after: ${item.title}`}
        />
      </div>
      <figcaption className="work-cap">
        <span>Drag the slider to see the difference</span>
        <strong>{item.title}{item.place ? `, ${item.place}` : ""}</strong>
      </figcaption>
    </figure>
  );
}

export default function OurWork() {
  return (
    <Reveal as="section" id="our-work" className="work" aria-labelledby="work-heading">
      <div className="bleed">
        <div className="work-head">
          <div>
            <span className="section-eyebrow">Our work</span>
            <h2 id="work-heading">See the magic - House Cleaners Wellington </h2>
          </div>
          <p>Real homes we've cleaned around Wellington.</p>
        </div>

        <div className="work-bento">
          <BeforeAfter item={workCompare} />
          {workGallery.map((g, i) => (
            <figure key={i} className="work-tile work-shot">
              <Photo src={g.src} alt={g.caption} kind="after" />
              <figcaption className="work-cap">
                <span>After</span>
                <strong>{g.caption}</strong>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="work-cta">
          <p>Want your place cleaned like this?</p>
          <div className="work-cta-btns">
            <Link className="btn" to="/#contact">Get a free quote</Link>
            <a className="btn alt" href={`tel:${business.phone}`}>Call us</a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
