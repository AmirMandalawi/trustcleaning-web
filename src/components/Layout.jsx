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
          <a className="nav-link phone" href={`tel:${business.phone}`}>
            {business.phoneDisplay}
          </a>
          <Link className="btn small" to="/contact">
            Get a quote
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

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
