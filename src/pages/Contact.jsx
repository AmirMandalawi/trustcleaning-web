import { business } from "../data/content.js";
import { usePageTitle, PageHeader } from "../components/Ui.jsx";
import QuoteForm from "../components/QuoteForm.jsx";

export default function Contact() {
  usePageTitle("Get a quote");
  return (
    <>
      <PageHeader
        title="Get a quote"
        sub="Quotes are free and upfront. We reply within a few hours."
      />
      <section>
        <div className="wrap narrow">
          <QuoteForm />
          <p className="center" style={{ marginTop: 24 }}>
            Or call <a href={`tel:${business.phone}`}>{business.phone}</a>
          </p>
        </div>
      </section>
    </>
  );
}
