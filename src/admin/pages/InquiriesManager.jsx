import React, { useState } from "react";
import { 
  Inbox, 
  Search, 
  Phone, 
  Mail, 
  MessageCircle, 
  Calendar, 
  Trash2, 
  CheckCircle, 
  Clock, 
  UserCheck, 
  FileText 
} from "lucide-react";
import { useCms } from "../../context/CmsContext";

export default function InquiriesManager() {
  const { inquiries, updateInquiry, removeInquiry } = useCms();

  const [filterStatus, setFilterStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingNotesId, setEditingNotesId] = useState(null);
  const [noteText, setNoteText] = useState("");

  const filtered = inquiries.filter((inq) => {
    const matchesStatus = filterStatus === "All" || inq.status === filterStatus;
    const matchesSearch =
      inq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inq.email && inq.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (inq.propertyTitle && inq.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = (id, newStatus) => {
    updateInquiry(id, newStatus);
  };

  const handleSaveNotes = (id) => {
    updateInquiry(id, undefined, noteText);
    setEditingNotesId(null);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete inquiry from "${name}"?`)) {
      removeInquiry(id);
    }
  };

  const formatDate = (isoStr) => {
    try {
      return new Date(isoStr).toLocaleDateString("en-KE", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return isoStr;
    }
  };

  const getWaLink = (phone, name, property) => {
    if (!phone) return "#";
    const clean = phone.replace(/[^0-9+]/g, "");
    const formatted = clean.startsWith("+") 
      ? clean.slice(1) 
      : (clean.startsWith("0") ? "254" + clean.slice(1) : clean);
    const msg = `Hello ${name}, thank you for contacting Openland Links Ltd regarding: ${property || "land enquiry"}. How can we assist you?`;
    return `https://wa.me/${formatted}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div>
      {/* Header Card */}
      <div className="admin-card" style={{ marginBottom: "20px" }}>
        <div className="admin-card-header">
          <div>
            <h2>CRM Leads & Enquiries Inbox ({inquiries.length})</h2>
            <p>Direct inquiries submitted by potential land buyers through website contact forms.</p>
          </div>
        </div>

        <div className="admin-card-body" style={{ padding: "16px 24px" }}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ position: "relative", flex: "1", minWidth: "240px" }}>
              <input
                type="text"
                placeholder="Search leads by name, phone, email, or parcel..."
                className="cms-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: "38px" }}
              />
              <Search size={16} style={{ position: "absolute", left: "12px", top: "12px", color: "#8a9e91" }} />
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--admin-text-muted)" }}>Pipeline:</span>
              {["All", "New", "Contacted", "Site Visit Scheduled", "Closed"].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`cms-btn cms-btn-sm ${filterStatus === st ? "cms-btn-primary" : "cms-btn-secondary"}`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Leads List / Feed */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {filtered.length === 0 ? (
          <div className="admin-card" style={{ padding: "40px", textAlign: "center", color: "var(--admin-text-muted)" }}>
            <Inbox size={36} style={{ margin: "0 auto 12px", opacity: 0.5 }} />
            <h3>No enquiries found</h3>
            <p style={{ margin: 0, fontSize: "13px" }}>No customer leads currently match your search or filter.</p>
          </div>
        ) : (
          filtered.map((lead) => {
            const waUrl = getWaLink(lead.phone, lead.name, lead.propertyTitle);

            return (
              <div key={lead.id} className="admin-card" style={{ marginBottom: "0" }}>
                <div className="admin-card-header" style={{ background: lead.status === "New" ? "#fbfdfb" : "#ffffff" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "50%",
                        background: lead.status === "New" ? "var(--admin-accent)" : "#e2e8e4",
                        color: lead.status === "New" ? "#ffffff" : "var(--admin-text-main)",
                        display: "grid",
                        placeItems: "center",
                        fontWeight: "800",
                        fontSize: "15px"
                      }}
                    >
                      {lead.name.charAt(0)}
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "800" }}>{lead.name}</h3>
                      <div style={{ fontSize: "12px", color: "var(--admin-text-muted)", display: "flex", gap: "12px", marginTop: "2px" }}>
                        <span><Clock size={12} style={{ verticalAlign: "middle", marginRight: "3px" }} /> {formatDate(lead.date)}</span>
                        <span>Interested in: <strong style={{ color: "var(--admin-primary)" }}>{lead.propertyTitle || "General Inquiry"}</strong></span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <select
                      className="cms-select"
                      style={{ width: "auto", padding: "6px 12px", fontSize: "12px", fontWeight: "700" }}
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                    >
                      <option value="New">Status: New</option>
                      <option value="Contacted">Status: Contacted</option>
                      <option value="Site Visit Scheduled">Status: Site Visit Scheduled</option>
                      <option value="Closed">Status: Closed</option>
                      <option value="Archived">Status: Archived</option>
                    </select>

                    <button
                      onClick={() => handleDelete(lead.id, lead.name)}
                      className="cms-btn cms-btn-danger cms-btn-sm"
                      title="Delete inquiry"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="admin-card-body">
                  <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "24px" }}>
                    {/* Message Body */}
                    <div>
                      <label style={{ fontSize: "12px", fontWeight: "700", color: "var(--admin-text-muted)", display: "block", marginBottom: "6px" }}>
                        Client Message:
                      </label>
                      <div
                        style={{
                          background: "#f9fbf9",
                          border: "1px solid var(--admin-border)",
                          borderRadius: "8px",
                          padding: "14px 16px",
                          fontSize: "14px",
                          lineHeight: "1.6"
                        }}
                      >
                        {lead.message}
                      </div>

                      {/* Notes area */}
                      <div style={{ marginTop: "14px" }}>
                        {editingNotesId === lead.id ? (
                          <div style={{ display: "flex", gap: "8px" }}>
                            <input
                              type="text"
                              className="cms-input"
                              placeholder="Add follow-up notes..."
                              value={noteText}
                              onChange={(e) => setNoteText(e.target.value)}
                            />
                            <button
                              type="button"
                              onClick={() => handleSaveNotes(lead.id)}
                              className="cms-btn cms-btn-primary cms-btn-sm"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingNotesId(null)}
                              className="cms-btn cms-btn-secondary cms-btn-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div style={{ fontSize: "12px", color: "var(--admin-text-muted)", display: "flex", alignItems: "center", gap: "8px" }}>
                            <FileText size={13} />
                            <span>Notes: {lead.notes ? <em>"{lead.notes}"</em> : "No follow-up notes yet."}</span>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNotesId(lead.id);
                                setNoteText(lead.notes || "");
                              }}
                              style={{ background: "none", border: "none", color: "var(--admin-primary)", cursor: "pointer", fontWeight: "700", textDecoration: "underline", fontSize: "11px" }}
                            >
                              {lead.notes ? "Edit" : "+ Add Note"}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quick Reach Out Actions */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", justifyContent: "center" }}>
                      <label style={{ fontSize: "12px", fontWeight: "700", color: "var(--admin-text-muted)" }}>
                        Instant Response Channels:
                      </label>

                      {lead.phone && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cms-btn cms-btn-accent"
                          style={{ justifyContent: "center" }}
                        >
                          <MessageCircle size={16} /> WhatsApp ({lead.phone})
                        </a>
                      )}

                      {lead.phone && (
                        <a
                          href={`tel:${lead.phone}`}
                          className="cms-btn cms-btn-secondary"
                          style={{ justifyContent: "center" }}
                        >
                          <Phone size={16} /> Direct Phone Call
                        </a>
                      )}

                      {lead.email && (
                        <a
                          href={`mailto:${lead.email}?subject=${encodeURIComponent(`Openland Links Inquiry Follow-up`)}`}
                          className="cms-btn cms-btn-secondary"
                          style={{ justifyContent: "center" }}
                        >
                          <Mail size={16} /> Email ({lead.email})
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
