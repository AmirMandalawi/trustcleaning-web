import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { seo } from "../data/content.js";

// "Our services" dropdown in the header. Each item links to its service page
// (/services/<slug>); the page you are on is highlighted.
export default function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const hovering = useRef(false); // mouse over the menu: a click keeps it open instead of toggling
  const { pathname, hash } = useLocation();

  // Close on navigation, outside click and Escape.
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = pathname.startsWith("/services") ? pathname.split("/")[2] || "all" : null;

  return (
    <div
      ref={ref}
      className={open ? "nav-dd is-open" : "nav-dd"}
      onMouseEnter={() => { hovering.current = true; setOpen(true); }}
      onMouseLeave={() => { hovering.current = false; setOpen(false); }}
    >
      <button
        type="button"
        className={current ? "nav-link nav-dd-btn active" : "nav-link nav-dd-btn"}
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((o) => hovering.current || !o)}
      >
        Our services <span className="nav-dd-caret" aria-hidden="true">▾</span>
      </button>
      <ul id="services-menu" className="nav-dd-menu">
        {seo.services.map((s) => (
          <li key={s.slug}>
            <Link
              to={`/services/${s.slug}`}
              className={current === s.slug ? "active" : undefined}
              aria-current={current === s.slug ? "location" : undefined}
            >
              {s.title}
            </Link>
          </li>
        ))}
        <li className="nav-dd-all">
          <Link to="/services" className={current === "all" ? "active" : undefined}>See all services →</Link>
        </li>
      </ul>
    </div>
  );
}
