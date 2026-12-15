import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { business, footerNav } from "../data/content.js";
import ServicesMenu from "./ServicesMenu.jsx";
import AboutMenu from "./AboutMenu.jsx";

export default function Layout() {
  const { pathname, hash } = useLocation();

  // On route change scroll to the #section in the link (e.g. /#about), otherwise to the top.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <header className="site-header">
        <div className="nav">
          <Link className="logo" to="/">
            <img src="/logo-mark.png" alt="" width="44" height="44" />
            {business.name}
          </Link>
          <AboutMenu />
          <ServicesMenu />
          <NavLink to="/services/property-management" className="nav-link">
            Property management
          </NavLink>
          <Link className="btn small" to="/contact">
            Get a quote
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      {/* Floating call button, fixed to the bottom corner on every page */}
      <a className="call-fab" href={`tel:${business.phone}`} aria-label={`Call us on ${business.phone}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
        </svg>
        <span>Call us</span>
      </a>

      <footer className="site-footer">
        <div className="bleed footer-grid">
          <div>
            <div className="footer-brand">
              <img src="/logo-mark.png" alt="" width="40" height="40" />
              <strong>{business.name}</strong>
            </div>
            <p className="footer-area">{business.area}</p>
          </div>
          <div>
            {footerNav.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <a href={`tel:${business.phone}`}>{business.phone}</a>
            <br />© {new Date().getFullYear()} {business.name}
          </div>
        </div>
      </footer>
    </>
  );
}
