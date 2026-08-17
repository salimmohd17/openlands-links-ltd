import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="site-shell">
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <a className="whatsapp-float" href="https://wa.me/254700625682" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        WA
      </a>
    </div>
  );
}
