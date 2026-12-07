import { useEffect, useRef, useState } from "react";

// Fades its content in once it scrolls into view.
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setShown(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${shown ? "is-visible" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
import { Link } from "react-router-dom";

// Sets the document title per page (good enough without a head-manager library).
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | Trust Cleaning`
      : "Trust Cleaning | Reliable cleaning in Wellington";
  }, [title]);
}

export function PageHeader({ title, sub }) {
  return (
    <div className="page-header">
      <div className="wrap">
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </div>
  );
}

export function CardGrid({ items, icons = false }) {
  return (
    <div className="grid">
      {items.map((item) => (
        <div className="card" key={item.title}>
          {icons && item.icon && <div className="ico">{item.icon}</div>}
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export function QuoteCta({ heading = "Ready for a quote?", to = "/contact", label = "Get a quote" }) {
  return (
    <section className="alt-bg center">
      <div className="wrap">
        <h2>{heading}</h2>
        <p className="sub">Quotes are free and upfront. We reply within a few hours.</p>
        <Link className="btn" to={to}>
          {label}
        </Link>
      </div>
    </section>
  );
}
