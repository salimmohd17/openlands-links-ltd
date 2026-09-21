import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { useCms } from "../context/CmsContext";

export default function Footer() {
  const { siteConfig } = useCms();
  const contact = siteConfig.contact;
  const telLink = `tel:${contact.primaryPhone?.replace(/[^0-9+]/g, "")}`;
  const mailLink = `mailto:${contact.primaryEmail}`;

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">{siteConfig.company.name}</div>
          <p>{siteConfig.company.description}</p>
          <div className="socials">
            {contact.socials?.facebook && (
              <a href={contact.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                <Facebook />
              </a>
            )}
            {contact.socials?.instagram && (
              <a href={contact.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/properties">Properties</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h4>Visit & Talk</h4>
          <p><MapPin size={16} /> {contact.address}</p>
          <a href={telLink}><Phone size={16} /> {contact.primaryPhone}</a>
          <a href={mailLink}><Mail size={16} /> {contact.primaryEmail}</a>
          {contact.officeHours && (
            <small style={{ display: "block", color: "#8ca294", marginTop: "6px" }}>
              {contact.officeHours}
            </small>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} {siteConfig.company.name}. All rights reserved.
      </div>
    </footer>
  );
}
