import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useCms } from "../context/CmsContext";

const links = [
  ["Home", "/"],
  ["Properties", "/properties"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Contact", "/contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { siteConfig } = useCms();

  const phone = siteConfig.contact.primaryPhone || "0700 625 682";
  const telLink = `tel:${phone.replace(/[^0-9+]/g, "")}`;

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={siteConfig.company.logoUrl || "/assets/logo.jpg"} alt={siteConfig.company.name} />
          <span>
            <strong>OPENLAND</strong>
            <small>LINKS LTD</small>
          </span>
        </Link>
        
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          <a className="nav-phone" href={telLink}>
            <Phone size={16} /> {phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
