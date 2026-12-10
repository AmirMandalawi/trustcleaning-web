import { useLocation } from "react-router-dom";
import { seo } from "../data/content.js";
import NavMenu from "./NavMenu.jsx";

// "Our services" dropdown in the header: one link per service page (/services/<slug>).
// Property management has its own link in the header, so it is left out here.
const OWN_HEADER_LINK = "property-management";
export default function ServicesMenu() {
  const { pathname } = useLocation();
  const current = pathname.startsWith("/services") ? pathname.split("/")[2] || "all" : null;
  return (
    <NavMenu
      id="services-menu"
      label="Our services"
      active={Boolean(current) && current !== OWN_HEADER_LINK}
      items={seo.services.filter((s) => s.slug !== OWN_HEADER_LINK).map((s) => ({ to: `/services/${s.slug}`, label: s.title, active: current === s.slug }))}
      footer={{ to: "/services", label: "See all services →", active: current === "all" }}
    />
  );
}
