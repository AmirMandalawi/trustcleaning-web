import { useLocation } from "react-router-dom";
import { aboutMenu } from "../data/content.js";
import NavMenu from "./NavMenu.jsx";

// "About us" dropdown in the header (About us section on the home page, How it works page).
export default function AboutMenu() {
  const { pathname } = useLocation();
  const items = aboutMenu.map((it) => ({ ...it, active: !it.to.includes("#") && pathname === it.to }));
  return <NavMenu id="about-menu" label="About us" active={items.some((i) => i.active)} items={items} />;
}
