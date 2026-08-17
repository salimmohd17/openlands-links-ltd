import { ArrowRight, CheckCircle2, FileCheck2, Handshake, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { properties } from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import SectionHeading from "../components/SectionHeading";

const reasons = [
  ["Genuine opportunities", "We focus on clearly presented property opportunities and practical guidance.", ShieldCheck],
  ["Professional guidance", "From first enquiry to the ownership journey, we help you understand the next step.", Handshake],
  ["Transparent process", "Clear property information and a buyer-first approach help reduce uncertainty.", FileCheck2],
  ["Built for the Coast", "Our current portfolio and local presence are rooted in Kwale and the South Coast.", CheckCircle2]
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <img src="/assets/mainhero.jpg" alt="Land and coastal landscape" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="pill">LAND • PROPERTY • INVESTMENT</div>
            <h1>Own land.<br /><em>Build your future.</em></h1>
            <p>Find genuine land opportunities across Kenya, with local expertise and a simple path from enquiry to ownership.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/properties">Explore properties <ArrowRight /></Link>
              <Link className="btn btn-light" to="/contact">Talk to us</Link>
            </div>
          </div>
          <div className="hero-card">
            <span>Featured opportunity</span>
            <strong>Prime land in Kwale</strong>
            <b>KSh 180,000 / acre</b>
            <Link to="/properties/prime-land-kwale">View details →</Link>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <span>Genuine opportunities</span><span>Prime locations</span><span>Flexible options</span><span>Professional guidance</span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our approach" title="Land is more than a piece of property." text="It is a place to build a home, grow a business, farm, create wealth or secure a better future. Openland Links helps make the decision clearer." />
          <div className="reason-grid">
            {reasons.map(([title, text, Icon]) => (
              <div className="reason" key={title}><Icon /><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading eyebrow="Current opportunities" title="Featured properties" text="Start with the opportunities currently supplied to us, then speak with our team for availability and site visits." />
          <div className="property-grid">{properties.map((p) => <PropertyCard key={p.id} property={p} />)}</div>
          <div className="center"><Link className="btn btn-dark" to="/properties">View all opportunities <ArrowRight /></Link></div>
        </div>
      </section>

      <section className="split-cta">
        <div className="split-image"><img src="/assets/southcoast.jpg" alt="South Coast landscape" /></div>
        <div className="split-copy">
          <div className="eyebrow">South Coast focus</div>
          <h2>Invest where growth meets opportunity.</h2>
          <p>With a presence in Kombani, Openland Links is positioned to help buyers explore land opportunities around Kwale and the wider South Coast.</p>
          <Link className="text-link" to="/contact">Plan a site visit <ArrowRight /></Link>
        </div>
      </section>
    </>
  );
}
