import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { getProperty } from "../data/properties";

export default function PropertyDetails() {
  const { slug } = useParams();
  const property = getProperty(slug);

  if (!property) return <section className="page"><div className="container"><h1>Property not found</h1><Link to="/properties">Back to properties</Link></div></section>;

  return (
    <section className="page">
      <div className="container">
        <Link className="back-link" to="/properties"><ArrowLeft size={17} /> Back to properties</Link>
        <div className="detail-grid">
          <div className="detail-image"><img src={property.image} alt={property.title} /></div>
          <div className="detail-copy">
            <div className="eyebrow">{property.tag}</div>
            <h1>{property.title}</h1>
            <p className="location"><MapPin size={16} /> {property.location}</p>
            <div className="detail-price">{property.price}</div>
            <p>{property.description}</p>
            <h3>Property highlights</h3>
            <ul className="feature-list">{property.features.map((f) => <li key={f}><Check size={17} /> {f}</li>)}</ul>
            <div className="detail-actions">
              <a className="btn btn-primary" href="https://wa.me/254700625682?text=Hello%20Openland%20Links%2C%20I%27m%20interested%20in%20this%20property." target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a>
              <a className="btn btn-outline" href="tel:+254700625682"><Phone /> Call 0700 625 682</a>
            </div>
            <small className="disclaimer">Property information and availability should be confirmed directly with Openland Links before making a purchase decision.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
