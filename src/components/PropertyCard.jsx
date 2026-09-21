import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";

export default function PropertyCard({ property }) {
  const isAvailable = !property.status || property.status === "Available";

  return (
    <article className="property-card">
      <div className="property-image">
        <img 
          src={property.image || "/assets/16acres.jpg"} 
          alt={property.title} 
          onError={(e) => { e.target.src = "/assets/16acres.jpg"; }} 
        />
        {property.tag && <span>{property.tag}</span>}
        {!isAvailable && (
          <span 
            style={{ 
              top: "auto", 
              bottom: "15px", 
              left: "15px", 
              background: property.status === "Sold" ? "#dc2626" : "#d97706", 
              color: "#fff" 
            }}
          >
            {property.status}
          </span>
        )}
      </div>
      <div className="property-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="eyebrow">{property.type || "Land"}</div>
          {property.titleDeedStatus && (
            <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--green2)", display: "inline-flex", alignItems: "center", gap: "3px" }}>
              <ShieldCheck size={13} /> {property.titleDeedStatus}
            </span>
          )}
        </div>
        <h3>{property.title}</h3>
        <p className="location"><MapPin size={15} /> {property.location}</p>
        <div className="property-meta">
          <strong>{property.price}</strong>
          <span>{property.size}</span>
        </div>
        <Link className="text-link" to={`/properties/${property.slug}`}>
          View opportunity <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}
