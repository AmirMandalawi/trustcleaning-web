import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { business, nav } from "../data/content.js";
import ServicesMenu from "./ServicesMenu.jsx";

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
        <div className="wrap nav">
          <Link className="logo" to="/">
            <img src="/logo-mark.png" alt="" width="44" height="44" />
            {business.name}
          </Link>
          {nav.map((item, i) => [
            i === 1 && <ServicesMenu key="services-menu" />,
            item.to.includes("#") ? (
              <Link key={item.to} to={item.to} className="nav-link">
                {item.label}
              </Link>
            ) : (
              <NavLink key={item.to} to={item.to} className="nav-link">
                {item.label}
              </NavLink>
            ),
          ])}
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
        <div className="wrap footer-grid">
          <div>
            <div className="footer-brand">
              <img src="/logo-mark.png" alt="" width="40" height="40" />
              <strong>{business.name}</strong>
            </div>
            <p className="footer-area">{business.area}</p>
          </div>
          <div>
            {nav.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <Link to="/contact">Contact</Link>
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
