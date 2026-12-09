import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { seo } from "../data/content.js";

// On PC a service lights up and opens its description on hover.
// Phones can't hover, so there the service passing the middle of the screen gets the same effect.
export default function ServicesList() {
  const listRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const items = [...listRef.current.querySelectorAll(".seo-item")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.dataset.slug);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="seo-list" ref={listRef}>
      {seo.services.map((s) => (
        <Link
          className={s.slug === active ? "seo-item is-active" : "seo-item"}
          key={s.slug}
          data-slug={s.slug}
          to={`/services/${s.slug}`}
        >
          <h3>{s.title} <span className="seo-go" aria-hidden="true">→</span></h3>
          <p>{s.text}</p>
        </Link>
      ))}
    </div>
  );
}
