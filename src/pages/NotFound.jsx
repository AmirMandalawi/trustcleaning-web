import { Link } from "react-router-dom";
import { usePageTitle } from "../components/Ui.jsx";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <section className="center">
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="sub">That page doesn't exist.</p>
        <Link className="btn" to="/">Back to home</Link>
      </div>
    </section>
  );
}
