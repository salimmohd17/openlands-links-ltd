import { ArrowRight, CheckCircle2, FileCheck2, Handshake, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useCms } from "../context/CmsContext";
import PropertyCard from "../components/PropertyCard";
import SectionHeading from "../components/SectionHeading";

const iconMap = {
  ShieldCheck,
  Handshake,
  FileCheck2,
  CheckCircle2
};

export default function Home() {
  const { siteConfig, properties } = useCms();
  const { hero, trustStrip, reasons, splitCta } = siteConfig;

  // Filter available / featured properties
  const featuredProperties = properties.filter((p) => p.featured || p.status === "Available").slice(0, 4);

  return (
    <>
      <section className="hero">
        <img src={hero.bgImage || "/assets/mainhero.jpg"} alt="Land and coastal landscape" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="pill">{hero.pill}</div>
            <h1>
              {hero.headline}<br />
              <em>{hero.headlineEm}</em>
            </h1>
            <p>{hero.subheadline}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to={hero.primaryBtnLink || "/properties"}>
                {hero.primaryBtnText || "Explore properties"} <ArrowRight />
              </Link>
              <Link className="btn btn-light" to={hero.secondaryBtnLink || "/contact"}>
                {hero.secondaryBtnText || "Talk to us"}
              </Link>
            </div>
          </div>

          <div className="hero-card">
            <span>Featured opportunity</span>
            <strong>{hero.spotlightTitle || "Prime land in Kwale"}</strong>
            <b>{hero.spotlightPrice || "KSh 180,000 / acre"}</b>
            <Link to={`/properties/${hero.spotlightPropertySlug || "prime-land-kwale"}`}>
              View details →
            </Link>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          {trustStrip?.map((item, idx) => (
            <span key={idx}>{item}</span>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading 
            eyebrow="Our approach" 
            title="Land is more than a piece of property." 
            text="It is a place to build a home, grow a business, farm, create wealth or secure a better future. Openland Links helps make the decision clearer." 
          />
          <div className="reason-grid">
            {reasons?.map((r) => {
              const IconComponent = iconMap[r.iconName] || ShieldCheck;
              return (
                <div className="reason" key={r.id || r.title}>
                  <IconComponent />
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading 
            eyebrow="Current opportunities" 
            title="Featured properties" 
            text="Start with the opportunities currently supplied to us, then speak with our team for availability and site visits." 
          />
          <div className="property-grid">
            {featuredProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
          <div className="center">
            <Link className="btn btn-dark" to="/properties">
              View all opportunities <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="split-cta">
        <div className="split-image">
          <img src={splitCta?.image || "/assets/southcoast.jpg"} alt="South Coast landscape" />
        </div>
        <div className="split-copy">
          <div className="eyebrow">{splitCta?.eyebrow || "South Coast focus"}</div>
          <h2>{splitCta?.title || "Invest where growth meets opportunity."}</h2>
          <p>{splitCta?.text || "With a presence in Kombani, Openland Links is positioned to help buyers explore land opportunities around Kwale and the wider South Coast."}</p>
          <Link className="text-link" to={splitCta?.linkUrl || "/contact"}>
            {splitCta?.linkText || "Plan a site visit"} <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
