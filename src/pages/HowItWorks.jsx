import { steps } from "../data/content.js";
import { usePageTitle, PageHeader, QuoteCta } from "../components/Ui.jsx";

export default function HowItWorks() {
  usePageTitle("How it works");
  return (
    <>
      <PageHeader title="How it works" sub="Three simple steps." />
      <section>
        <div className="wrap">
          <div className="grid steps">
            {steps.map((s) => (
              <div className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
