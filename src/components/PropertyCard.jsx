import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";

export default function PropertyCard({ property }) {
  return (
    <article className="property-card">
      <div className="property-image">
        <img src={property.image} alt={property.title} />
        <span>{property.tag}</span>
      </div>
      <div className="property-body">
        <div className="eyebrow">{property.type}</div>
        <h3>{property.title}</h3>
        <p className="location"><MapPin size={15} /> {property.location}</p>
        <div className="property-meta"><strong>{property.price}</strong><span>{property.size}</span></div>
        <Link className="text-link" to={`/properties/${property.slug}`}>
          View opportunity <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}
