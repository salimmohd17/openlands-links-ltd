import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useCms } from "../context/CmsContext";

export default function PropertyDetails() {
  const { slug } = useParams();
  const { properties, siteConfig } = useCms();
  const property = properties.find((p) => p.slug === slug || p.id === slug);
  const [activeImage, setActiveImage] = useState(null);

  if (!property) {
    return (
      <section className="page">
        <div className="container" style={{ textAlign: "center", padding: "60px 0" }}>
          <h1>Property not found</h1>
          <p style={{ color: "var(--muted)", margin: "16px 0 24px" }}>
            The parcel you are looking for may have been moved or sold.
          </p>
          <Link className="btn btn-primary" to="/properties">Back to properties</Link>
        </div>
      </section>
    );
  }

  const contact = siteConfig.contact;
  const currentImg = activeImage || property.image || "/assets/16acres.jpg";

  // Dynamic WhatsApp pre-filled message with property details
  const waNumber = contact.whatsappPhone?.replace(/[^0-9]/g, "") || "254700625682";
  const waMessage = encodeURIComponent(
    `Hello Openland Links Ltd, I am interested in: "${property.title}" (${property.price}) in ${property.location}. Please provide more details and site visit availability.`
  );
  const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;
  const telUrl = `tel:${contact.primaryPhone?.replace(/[^0-9+]/g, "") || "+254700625682"}`;

  return (
    <section className="page">
      <div className="container">
        <Link className="back-link" to="/properties">
          <ArrowLeft size={17} /> Back to properties
        </Link>
        <div className="detail-grid">
          <div className="detail-image">
            <img src={currentImg} alt={property.title} />

            {/* Gallery Thumbnails */}
            {property.gallery && property.gallery.length > 1 && (
              <div style={{ display: "flex", gap: "10px", marginTop: "14px", overflowX: "auto" }}>
                {property.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(img)}
                    style={{
                      border: currentImg === img ? "2px solid var(--green)" : "1px solid var(--line)",
                      borderRadius: "6px",
                      padding: "2px",
                      cursor: "pointer",
                      background: "#fff",
                      flexShrink: 0
                    }}
                  >
                    <img
                      src={img}
                      alt={`${property.title} thumbnail ${i}`}
                      style={{ width: "80px", height: "55px", objectFit: "cover", borderRadius: "4px", display: "block" }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="detail-copy">
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <div className="eyebrow">{property.tag || "Property Listing"}</div>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: "800",
                  textTransform: "uppercase",
                  padding: "3px 8px",
                  borderRadius: "20px",
                  background: property.status === "Available" ? "#eaf7f0" : "#fef3c7",
                  color: property.status === "Available" ? "#0c693c" : "#92400e"
                }}
              >
                {property.status || "Available"}
              </span>
            </div>

            <h1>{property.title}</h1>
            <p className="location"><MapPin size={16} /> {property.location}</p>
            
            <div className="detail-price">
              {property.price}
              {property.size && (
                <span style={{ fontSize: "14px", fontWeight: "normal", color: "var(--muted)", marginLeft: "12px" }}>
                  ({property.size})
                </span>
              )}
            </div>

            {/* Title Deed Verification Strip */}
            <div
              style={{
                background: "var(--sand)",
                padding: "14px 18px",
                borderRadius: "6px",
                margin: "18px 0 24px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "14px",
                fontWeight: "700",
                color: "var(--green)"
              }}
            >
              <ShieldCheck size={20} style={{ color: "var(--green2)", flexShrink: 0 }} />
              <div>
                <span>{property.titleDeedStatus || "Ready Title Deed Guaranteed"}</span>
                {property.titleDeedType && (
                  <span style={{ fontWeight: "normal", color: "var(--muted)", marginLeft: "6px", fontSize: "13px" }}>
                    • {property.titleDeedType} Title
                  </span>
                )}
              </div>
            </div>

            <p>{property.description}</p>
            
            <h3>Property highlights</h3>
            <ul className="feature-list">
              {property.features?.map((f, i) => (
                <li key={i}><Check size={17} /> {f}</li>
              ))}
            </ul>

            <div className="detail-actions">
              <a className="btn btn-primary" href={waUrl} target="_blank" rel="noreferrer">
                <MessageCircle /> Enquire on WhatsApp
              </a>
              <a className="btn btn-outline" href={telUrl}>
                <Phone /> Call {contact.primaryPhone}
              </a>
              <Link className="btn btn-light" to="/contact" state={{ propertyTitle: property.title, propertySlug: property.slug }}>
                Book Site Visit
              </Link>
            </div>

            <small className="disclaimer">
              Property information and title deed availability can be verified on site or at our Kombani office.
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
