import { managerBenefits, managerServices } from "../data/content.js";
import { usePageTitle, PageHeader, CardGrid, QuoteCta } from "../components/Ui.jsx";

export default function PropertyManagers() {
  usePageTitle("Cleaning for property managers");
  return (
    <>
      <PageHeader
        title="For property managers"
        sub="One reliable partner across your portfolio."
      />
      <section>
        <div className="wrap">
          <CardGrid items={managerBenefits} />
        </div>
      </section>
      <section className="alt-bg">
        <div className="wrap">
          <h2>What we handle</h2>
          <ul className="checks">
            {managerServices.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>
      <QuoteCta heading="Want a tailored proposal?" label="Request a proposal" />
    </>
  );
}
