import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const links = [
  ["Home", "/"],
  ["Properties", "/properties"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Contact", "/contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/assets/logo.jpg" alt="Openland Links Ltd" />
          <span><strong>OPENLAND</strong><small>LINKS LTD</small></span>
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
          <a className="nav-phone" href="tel:+254700625682"><Phone size={16} /> 0700 625 682</a>
        </nav>
      </div>
    </header>
  );
}
