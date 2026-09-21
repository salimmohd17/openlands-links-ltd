import { FileCheck2, Home, LandPlot, SearchCheck, WalletCards, Landmark, Compass, FileCheck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useCms } from "../context/CmsContext";
import SectionHeading from "../components/SectionHeading";

const iconMap = {
  FileCheck2,
  Home,
  LandPlot,
  SearchCheck,
  WalletCards,
  Landmark,
  Compass,
  FileCheck,
  Users
};

export default function Services() {
  const { siteConfig } = useCms();
  const servicesList = siteConfig.services || [];

  return (
    <section className="page">
      <div className="container">
        <div className="simple-hero">
          <div className="eyebrow">What we do</div>
          <h1>Real estate services with a human touch.</h1>
          <p>
            Whether you are buying your first plot or looking for an investment opportunity, we make the journey easier to understand.
          </p>
        </div>

        <div className="service-grid">
          {servicesList.map((srv, index) => {
            const IconComponent = iconMap[srv.iconName] || LandPlot;
            return (
              <article className="service-card" key={srv.id || index}>
                <IconComponent />
                {srv.badge && (
                  <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginTop: "4px" }}>
                    {srv.badge}
                  </span>
                )}
                <h3>{srv.title}</h3>
                <p>{srv.description}</p>
                <Link to="/contact" style={{ display: "inline-block", marginTop: "12px", color: "var(--green2)", fontWeight: "800", fontSize: "14px" }}>
                  Inquire now →
                </Link>
              </article>
            );
          })}
        </div>

        <div className="service-note">
          <strong>Important:</strong> Always conduct independent due diligence, verify ownership documents and obtain appropriate legal advice before completing a property transaction.
        </div>
      </div>
    </section>
  );
}
