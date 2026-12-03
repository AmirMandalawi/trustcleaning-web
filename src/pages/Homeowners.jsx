import { homeownerBenefits, homeownerServices } from "../data/content.js";
import { usePageTitle, PageHeader, CardGrid, QuoteCta } from "../components/Ui.jsx";

export default function Homeowners() {
  usePageTitle("Home cleaning for homeowners");
  return (
    <>
      <PageHeader
        title="For homeowners"
        sub="Come home to a clean house, without the chasing."
      />
      <section>
        <div className="wrap">
          <h2>Why people stay with us</h2>
          <CardGrid items={homeownerBenefits} icons />
        </div>
      </section>
      <section className="alt-bg">
        <div className="wrap">
          <h2>Our services</h2>
          <CardGrid items={homeownerServices} />
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
