import { useState } from "react";
import { business, seo } from "../data/content.js";

// Free form backend: https://web3forms.com (250 submissions/month free).
// Put your key in a .env file as VITE_WEB3FORMS_KEY=xxxxxxxx
// Enquiries are emailed to the address you signed up to Web3Forms with.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function QuoteForm({ submitLabel = "Request a quote" }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget; // keep a reference: React clears currentTarget after the await
    setStatus("sending");
    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", `New enquiry from ${data.get("name") || "the website"}`);
    data.append("from_name", "Trust Cleaning website");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="notice ok form-sent" role="status">
        <strong>Thanks, we've got your enquiry.</strong>
        <span>We'll be in touch within a few hours.</span>
      </div>
    );
  }

  const hasPhone = business.phone && business.phone !== "FILL HERE";

  return (
    <form onSubmit={handleSubmit} className="form">
      <p className="form-note"><span className="req">*</span> Required</p>
      <div className="form-row">
        <label>
          <span>Name <span className="req" aria-hidden="true">*</span></span>
          <input name="name" autoComplete="name" required aria-required="true" />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <label>
        <span>Email <span className="req" aria-hidden="true">*</span></span>
        <input name="email" type="email" autoComplete="email" required aria-required="true" />
      </label>
      <div className="form-row">
        <label>
          <span>I'm a</span>
          <select name="type" defaultValue="Homeowner">
            <option>Homeowner</option>
            <option>Property manager</option>
            <option>Landlord</option>
            <option>Airbnb host</option>
            <option>Body corporate</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          <span>Service</span>
          <select name="service" defaultValue="">
            <option value="">Not sure yet</option>
            {seo.services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>Suburb</span>
        <input name="suburb" autoComplete="address-level2" placeholder="e.g. Karori" />
      </label>
      <label>
        <span>How can we help?</span>
        <textarea name="message" rows="4" placeholder="Tell us about the property and what you need" />
      </label>
      {/* Honeypot field to catch simple bots */}
      <input type="checkbox" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
      {status === "error" && (
        <p className="notice err" role="alert">
          Something went wrong sending your enquiry.{" "}
          {hasPhone ? (
            <>Please call us on <a href={`tel:${business.phone}`}>{business.phoneDisplay || business.phone}</a>.</>
          ) : (
            "Please try again in a moment."
          )}
        </p>
      )}
    </form>
  );
}
