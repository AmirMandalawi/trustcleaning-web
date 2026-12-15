import { Link } from "react-router-dom";
import { business, audiences, seo } from "../data/content.js";
import { usePageTitle, Reveal } from "../components/Ui.jsx";
import AboutSection from "../components/AboutSection.jsx";
import Testimonials from "../components/Testimonials.jsx";
import GetInTouch from "../components/GetInTouch.jsx";
import HeroBrand from "../components/HeroBrand.jsx";
import Partners from "../components/Partners.jsx";
import HeroStats from "../components/HeroStats.jsx";
import HomeFaq from "../components/HomeFaq.jsx";
import OurWork from "../components/OurWork.jsx";
import ServicesList from "../components/ServicesList.jsx";
import Guarantee from "../components/Guarantee.jsx";

export default function Home() {
  usePageTitle("");
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <HeroBrand />
          <h1>Cleaning you don't have to worry about.</h1>
          <div className="audiences">
            {audiences.map((a) => {
              const inner = (
                <>
                  <span className="eyebrow">{a.eyebrow}</span>
                  <h3>{a.title}</h3>
                  {a.text && <p>{a.text}</p>}
                  {a.link && <span className="go">{a.link}</span>}
                </>
              );
              const cls = a.dark ? "audience dark" : "audience";
              return a.href ? (
                <a key={a.title} href={a.href} className={cls}>{inner}</a>
              ) : (
                <Link key={a.title} to={a.to} className={cls}>{inner}</Link>
              );
            })}
          </div>
        </div>

        <div className="hero-footer">
          <div className="wrap">
            <HeroStats />
          </div>
        </div>
      </div>

      <Reveal as="section" id="services" className="seo-section" aria-labelledby="seo-heading">
        <div className="bleed">
          <h2 id="seo-heading" className="seo-heading">{seo.heading}</h2>
          <span className="section-eyebrow">What we do</span>
          <ServicesList />
        </div>
      </Reveal>

      <Partners />

      <OurWork />

      <AboutSection />

      <Testimonials />

      <Guarantee />

      <GetInTouch />

      <HomeFaq />
    </>
  );
}
