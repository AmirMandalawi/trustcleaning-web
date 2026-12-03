import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { business, nav } from "../data/content.js";

export default function Layout() {
  const { pathname } = useLocation();

  // Scroll to top on route change.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <header className="site-header">
        <div className="wrap nav">
          <Link className="logo" to="/">
            {business.name}
          </Link>
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className="nav-link">
              {item.label}
            </NavLink>
          ))}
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
            <strong>{business.name}</strong>
            <br />
            {business.area}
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
