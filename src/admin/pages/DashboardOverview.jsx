import React from "react";
import { Link } from "react-router-dom";
import { 
  Building2, 
  CheckCircle2, 
  Inbox, 
  BadgeDollarSign, 
  Plus, 
  PhoneCall, 
  Sparkles, 
  Database, 
  ArrowRight,
  MessageCircle,
  ExternalLink
} from "lucide-react";
import { useCms } from "../../context/CmsContext";

export default function DashboardOverview() {
  const { properties, inquiries, stats, siteConfig, updateInquiry, exportBackup } = useCms();

  const recentInquiries = inquiries.slice(0, 5);
  const recentProperties = properties.slice(0, 4);

  const formatPrice = (val) => {
    return new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  return (
    <div>
      {/* Metric Cards Grid */}
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-info">
            <span>Total Listings</span>
            <h3>{properties.length}</h3>
            <small>Active & Archival</small>
          </div>
          <div className="admin-stat-icon">
            <Building2 size={24} />
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-info">
            <span>Available for Sale</span>
            <h3>{properties.filter((p) => p.status === "Available").length}</h3>
            <small>Ready to market</small>
          </div>
          <div className="admin-stat-icon" style={{ background: "#eefbf3", color: "#166534" }}>
            <CheckCircle2 size={24} />
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-info">
            <span>Total Customer Leads</span>
            <h3>{inquiries.length}</h3>
            <small>{inquiries.filter((i) => i.status === "New").length} new awaiting review</small>
          </div>
          <div className="admin-stat-icon" style={{ background: "#eff6ff", color: "#1d4ed8" }}>
            <Inbox size={24} />
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-info">
            <span>Portfolio Value</span>
            <h3 style={{ fontSize: "22px" }}>{formatPrice(stats.portfolioValue)}</h3>
            <small>Combined listing assets</small>
          </div>
          <div className="admin-stat-icon" style={{ background: "#fef3c7", color: "#b45309" }}>
            <BadgeDollarSign size={24} />
          </div>
        </div>
      </div>

      {/* Quick Actions Strip */}
      <div className="admin-card" style={{ marginBottom: "24px" }}>
        <div className="admin-card-header" style={{ padding: "16px 20px" }}>
          <h2 style={{ fontSize: "15px" }}>Quick Management Actions</h2>
        </div>
        <div className="admin-card-body" style={{ padding: "16px 20px" }}>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link to="/admin/properties" className="cms-btn cms-btn-primary cms-btn-sm">
              <Plus size={15} /> Add New Property
            </Link>
            <Link to="/admin/contact" className="cms-btn cms-btn-secondary cms-btn-sm">
              <PhoneCall size={15} /> Update Phone & WhatsApp
            </Link>
            <Link to="/admin/hero" className="cms-btn cms-btn-secondary cms-btn-sm">
              <Sparkles size={15} /> Edit Hero Banner
            </Link>
            <button onClick={exportBackup} className="cms-btn cms-btn-secondary cms-btn-sm">
              <Database size={15} /> Export Backup (JSON)
            </button>
          </div>
        </div>
      </div>

      {/* Two Column Section: Recent Inquiries & Properties */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "24px" }}>
        
        {/* Recent Inquiries Card */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <h2>Recent Customer Enquiries</h2>
              <p>Direct leads received from the website contact forms</p>
            </div>
            <Link to="/admin/leads" className="cms-btn cms-btn-secondary cms-btn-sm">
              View All ({inquiries.length}) <ArrowRight size={14} />
            </Link>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Property / Interest</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentInquiries.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center", padding: "30px", color: "var(--admin-text-muted)" }}>
                      No inquiries received yet.
                    </td>
                  </tr>
                ) : (
                  recentInquiries.map((inq) => {
                    const cleanPhone = inq.phone?.replace(/[^0-9+]/g, "");
                    const waUrl = cleanPhone
                      ? `https://wa.me/${cleanPhone.startsWith("+") ? cleanPhone.slice(1) : (cleanPhone.startsWith("0") ? "254" + cleanPhone.slice(1) : cleanPhone)}?text=${encodeURIComponent(`Hello ${inq.name}, thank you for contacting Openland Links Ltd regarding: ${inq.propertyTitle}`)}`
                      : "#";

                    return (
                      <tr key={inq.id}>
                        <td>
                          <strong>{inq.name}</strong>
                          <div style={{ fontSize: "12px", color: "var(--admin-text-muted)" }}>{inq.phone}</div>
                        </td>
                        <td>
                          <span style={{ fontSize: "13px", fontWeight: "600" }}>{inq.propertyTitle}</span>
                        </td>
                        <td>
                          <span className={`status-pill status-${inq.status.toLowerCase()}`}>
                            {inq.status}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: "flex", gap: "6px" }}>
                            {cleanPhone && (
                              <a 
                                href={waUrl} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="cms-btn cms-btn-accent cms-btn-sm"
                                title="Chat on WhatsApp"
                              >
                                <MessageCircle size={13} /> WA
                              </a>
                            )}
                            {inq.status === "New" && (
                              <button
                                onClick={() => updateInquiry(inq.id, "Contacted")}
                                className="cms-btn cms-btn-secondary cms-btn-sm"
                                title="Mark as Contacted"
                              >
                                Mark Read
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Current Active Properties Showcase */}
        <div className="admin-card">
          <div className="admin-card-header">
            <div>
              <h2>Current Listings</h2>
              <p>Top parcels in your portfolio</p>
            </div>
            <Link to="/admin/properties" className="cms-btn cms-btn-secondary cms-btn-sm">
              Manage <ArrowRight size={14} />
            </Link>
          </div>

          <div className="admin-card-body" style={{ padding: "16px 20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {recentProperties.map((prop) => (
                <div 
                  key={prop.id}
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "center",
                    paddingBottom: "14px",
                    borderBottom: "1px solid var(--admin-border)"
                  }}
                >
                  <img 
                    src={prop.image || "/assets/16acres.jpg"} 
                    alt={prop.title}
                    style={{ width: "70px", height: "55px", objectFit: "cover", borderRadius: "6px" }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px" }}>
                      <strong style={{ fontSize: "14px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {prop.title}
                      </strong>
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--admin-text-muted)" }}>
                      {prop.location} • <b style={{ color: "var(--admin-primary)" }}>{prop.price}</b>
                    </div>
                  </div>
                  <span className={`status-pill status-${prop.status.toLowerCase()}`}>
                    {prop.status}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "18px", textAlign: "center" }}>
              <Link to="/admin/properties" className="cms-btn cms-btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                <Plus size={15} /> Create or Edit Listings
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Footer System Status Info */}
      <div style={{ marginTop: "24px", padding: "16px 20px", background: "#ffffff", borderRadius: "8px", border: "1px solid var(--admin-border)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", color: "var(--admin-text-muted)" }}>
        <div>
          <span>Company: <strong>{siteConfig.company.name}</strong></span> • 
          <span style={{ marginLeft: "8px" }}>Primary Phone: <strong>{siteConfig.contact.primaryPhone}</strong></span> • 
          <span style={{ marginLeft: "8px" }}>Office: <strong>{siteConfig.contact.address}</strong></span>
        </div>
        <div>
          <span style={{ color: "var(--admin-accent)", fontWeight: "700" }}>● CMS Storage Active</span> (Instant sync enabled)
        </div>
      </div>
    </div>
  );
}
