import React, { useState } from "react";
import { Link, NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Building2, 
  PhoneCall, 
  Sparkles, 
  Inbox, 
  FileText, 
  Database, 
  ExternalLink, 
  LogOut, 
  Menu, 
  X 
} from "lucide-react";
import { useCms } from "../context/CmsContext";
import "./admin.css";

export default function AdminLayout() {
  const { auth, logout, siteConfig, inquiries } = useCms();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to login if unauthenticated
  if (!auth) {
    return (
      <div className="admin-login-wrapper">
        <div className="admin-login-card">
          <div className="admin-login-brand">
            <img src={siteConfig.company.logoUrl || "/assets/logo.jpg"} alt="Openland Links" />
            <h2>ADMIN PORTAL</h2>
            <p>Authentication required to access the dashboard.</p>
          </div>
          <button 
            className="cms-btn cms-btn-primary" 
            style={{ width: "100%", justifyContent: "center" }}
            onClick={() => navigate("/admin/login")}
          >
            Go to Admin Login
          </button>
        </div>
      </div>
    );
  }

  const newInquiriesCount = inquiries.filter((i) => i.status === "New").length;

  const getPageMeta = () => {
    switch (location.pathname) {
      case "/admin":
      case "/admin/":
        return { title: "Dashboard Overview", subtitle: "Real-time snapshot of listings, leads, and site performance" };
      case "/admin/properties":
        return { title: "Properties & Projects", subtitle: "Manage land listings, title deeds, prices, and photo galleries" };
      case "/admin/contact":
        return { title: "Contact & Locations", subtitle: "Update phone numbers, WhatsApp, office address, and Google Maps" };
      case "/admin/hero":
        return { title: "Homepage & Hero CMS", subtitle: "Customize your headline banners, spotlight project, and trust points" };
      case "/admin/leads":
        return { title: "Leads & Inquiries CRM", subtitle: "Track incoming customer inquiries and quick-launch WhatsApp/Phone chats" };
      case "/admin/content":
        return { title: "About & Services Content", subtitle: "Edit company story, mission, vision, promise, and service offerings" };
      case "/admin/database":
        return { title: "Backend & Database Hub", subtitle: "Export backups, view REST API schemas, and connect live backends" };
      default:
        return { title: "Admin Portal", subtitle: "Openland Links Content Management System" };
    }
  };

  const meta = getPageMeta();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="admin-sidebar-brand">
          <img src={siteConfig.company.logoUrl || "/assets/logo.jpg"} alt="Logo" />
          <div className="title">
            <strong>OPENLAND LINKS</strong>
            <small>CMS Dashboard</small>
          </div>
        </div>

        <nav className="admin-nav-group">
          <div className="admin-nav-label">Management</div>
          
          <NavLink 
            to="/admin" 
            end 
            className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard size={18} />
            <span>Overview</span>
          </NavLink>

          <NavLink 
            to="/admin/properties" 
            className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <Building2 size={18} />
            <span>Properties & Land</span>
          </NavLink>

          <NavLink 
            to="/admin/leads" 
            className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <Inbox size={18} />
            <span>Leads & Inquiries</span>
            {newInquiriesCount > 0 && (
              <span className="badge-count">{newInquiriesCount}</span>
            )}
          </NavLink>

          <div className="admin-nav-label">Content & Settings</div>

          <NavLink 
            to="/admin/contact" 
            className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <PhoneCall size={18} />
            <span>Contact & Locations</span>
          </NavLink>

          <NavLink 
            to="/admin/hero" 
            className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <Sparkles size={18} />
            <span>Hero & Homepage</span>
          </NavLink>

          <NavLink 
            to="/admin/content" 
            className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <FileText size={18} />
            <span>About & Services</span>
          </NavLink>

          <div className="admin-nav-label">System</div>

          <NavLink 
            to="/admin/database" 
            className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
            onClick={() => setSidebarOpen(false)}
          >
            <Database size={18} />
            <span>Backend & DB Hub</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-pill">
            <div className="admin-user-avatar">
              {auth.name ? auth.name.charAt(0) : "A"}
            </div>
            <div className="admin-user-meta">
              <strong>{auth.name || "Administrator"}</strong>
              <span>{auth.role || "Super Admin"}</span>
            </div>
          </div>
          <button 
            className="cms-btn cms-btn-secondary cms-btn-sm" 
            onClick={handleLogout}
            style={{ width: "100%", justifyContent: "center", marginTop: "4px" }}
          >
            <LogOut size={14} /> Log out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        {/* Top bar */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button 
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle Menu"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="admin-page-title-wrap">
              <h1>{meta.title}</h1>
              <p>{meta.subtitle}</p>
            </div>
          </div>

          <div className="admin-topbar-right">
            <Link to="/" target="_blank" className="admin-btn-live">
              <ExternalLink size={15} />
              <span>View Public Website</span>
            </Link>
          </div>
        </header>

        {/* Dynamic Nested Page Content */}
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
