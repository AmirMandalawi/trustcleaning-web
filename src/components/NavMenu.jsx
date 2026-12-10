import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// Header dropdown: opens on hover or click, closes on navigation, outside click and Escape.
// items: [{ to, label, active }]; footer: optional { to, label, active } shown under a divider.
export default function NavMenu({ id, label, items, footer, active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const hovering = useRef(false); // mouse over the menu: a click keeps it open instead of toggling
  const { pathname, hash } = useLocation();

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

  return (
    <div
      ref={ref}
      className={open ? "nav-dd is-open" : "nav-dd"}
      onMouseEnter={() => { hovering.current = true; setOpen(true); }}
      onMouseLeave={() => { hovering.current = false; setOpen(false); }}
    >
      <button
        type="button"
        className={active ? "nav-link nav-dd-btn active" : "nav-link nav-dd-btn"}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => hovering.current || !o)}
      >
        {label} <span className="nav-dd-caret" aria-hidden="true">▾</span>
      </button>
      <ul id={id} className="nav-dd-menu">
        {items.map((it) => (
          <li key={it.to}>
            <Link to={it.to} className={it.active ? "active" : undefined} aria-current={it.active ? "location" : undefined}>
              {it.label}
            </Link>
          </li>
        ))}
        {footer && (
          <li className="nav-dd-all">
            <Link to={footer.to} className={footer.active ? "active" : undefined}>{footer.label}</Link>
          </li>
        )}
      </ul>
    </div>
  );
}
