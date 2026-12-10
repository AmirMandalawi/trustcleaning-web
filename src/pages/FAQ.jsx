import { faqs } from "../data/content.js";
import { usePageTitle, PageHeader, QuoteCta } from "../components/Ui.jsx";

export default function FAQ() {
  usePageTitle("FAQ");
  return (
    <>
      <PageHeader title="Frequently asked questions - Wellington Cleaners" />
      <section>
        <div className="wrap narrow">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <QuoteCta heading="Still have a question?" />
    </>
  );
}
