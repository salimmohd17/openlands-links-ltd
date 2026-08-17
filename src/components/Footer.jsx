import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">OPENLAND LINKS LTD</div>
          <p>Helping you find genuine land, understand the opportunity and move toward ownership with confidence.</p>
          <div className="socials">
            <a href="#" aria-label="Facebook"><Facebook /></a>
            <a href="#" aria-label="Instagram"><Instagram /></a>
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
          <p><MapPin size={16} /> Palm Beach Hospital Building, Kombani — Kwa Mzee Hamis</p>
          <a href="tel:+254700625682"><Phone size={16} /> 0700 625 682</a>
          <a href="mailto:Tukolinks@gmail.com"><Mail size={16} /> Tukolinks@gmail.com</a>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Openland Links Ltd. All rights reserved.</div>
    </footer>
  );
}
