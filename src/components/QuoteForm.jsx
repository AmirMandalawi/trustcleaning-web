import { useState } from "react";

// Free form backend: https://web3forms.com (250 submissions/month free).
// Put your key in a .env file as VITE_WEB3FORMS_KEY=xxxxxxxx
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function QuoteForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "New quote request: trustclean.co.nz");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        e.currentTarget.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return <p className="notice ok">Thanks! We'll be in touch within a few hours.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="name" placeholder="Your name" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="phone" type="tel" placeholder="Phone" />
      <select name="type" defaultValue="Homeowner">
        <option>Homeowner</option>
        <option>Property manager</option>
      </select>
      <textarea name="message" rows="4" placeholder="Tell us about the property and what you need" />
      {/* Honeypot field to catch simple bots */}
      <input type="checkbox" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a quote"}
      </button>
      {status === "error" && (
        <p className="notice err">Something went wrong. Please call us instead.</p>
      )}
    </form>
  );
}
