import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Clock, 
  Share2, 
  Check, 
  ExternalLink,
  ShieldCheck
} from "lucide-react";
import { useCms } from "../../context/CmsContext";

export default function ContactSettings() {
  const { siteConfig, saveSiteConfig } = useCms();
  const [formData, setFormData] = useState({ ...siteConfig.contact });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteConfig({ contact: formData });
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateSocial = (network, value) => {
    setFormData((prev) => ({
      ...prev,
      socials: {
        ...(prev.socials || {}),
        [network]: value
      }
    }));
  };

  return (
    <div>
      <div className="admin-card" style={{ marginBottom: "24px" }}>
        <div className="admin-card-header">
          <div>
            <h2>Contact & Office Location Settings</h2>
            <p>Changes saved here update the navbar, footer, contact page, and property inquiry buttons immediately.</p>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "24px" }}>
        {/* Form Inputs */}
        <form onSubmit={handleSubmit}>
          {/* Phone & WhatsApp Card */}
          <div className="admin-card">
            <div className="admin-card-header">
              <h2><Phone size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} /> Phone Numbers & WhatsApp</h2>
            </div>
            <div className="admin-card-body">
              <div className="form-grid-2">
                <div className="cms-field">
                  <label>Primary Phone Number *</label>
                  <input
                    type="text"
                    className="cms-input"
                    required
                    placeholder="0700 625 682"
                    value={formData.primaryPhone || ""}
                    onChange={(e) => updateField("primaryPhone", e.target.value)}
                  />
                  <small>Displayed prominently in Navbar & Contact page</small>
                </div>

                <div className="cms-field">
                  <label>Secondary Phone (Optional)</label>
                  <input
                    type="text"
                    className="cms-input"
                    placeholder="+254 700 625 682"
                    value={formData.secondaryPhone || ""}
                    onChange={(e) => updateField("secondaryPhone", e.target.value)}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="cms-field">
                  <label>WhatsApp Number *</label>
                  <input
                    type="text"
                    className="cms-input"
                    required
                    placeholder="+254700625682"
                    value={formData.whatsappPhone || ""}
                    onChange={(e) => updateField("whatsappPhone", e.target.value)}
                  />
                  <small>International format without spaces or symbols</small>
                </div>

                <div className="cms-field">
                  <label>Default WhatsApp Pre-filled Text</label>
                  <input
                    type="text"
                    className="cms-input"
                    placeholder="Hello Openland Links, I would like to inquire about..."
                    value={formData.whatsappPresetMessage || ""}
                    onChange={(e) => updateField("whatsappPresetMessage", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Email Addresses */}
          <div className="admin-card">
            <div className="admin-card-header">
              <h2><Mail size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} /> Email Addresses</h2>
            </div>
            <div className="admin-card-body">
              <div className="form-grid-2">
                <div className="cms-field">
                  <label>Primary Business Email *</label>
                  <input
                    type="email"
                    className="cms-input"
                    required
                    placeholder="Tukolinks@gmail.com"
                    value={formData.primaryEmail || ""}
                    onChange={(e) => updateField("primaryEmail", e.target.value)}
                  />
                  <small>Receives inquiries and displayed on footer</small>
                </div>

                <div className="cms-field">
                  <label>Secondary / Support Email</label>
                  <input
                    type="email"
                    className="cms-input"
                    placeholder="info@openlandlinks.com"
                    value={formData.secondaryEmail || ""}
                    onChange={(e) => updateField("secondaryEmail", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Physical Office & Map */}
          <div className="admin-card">
            <div className="admin-card-header">
              <h2><MapPin size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} /> Physical Office & Map Location</h2>
            </div>
            <div className="admin-card-body">
              <div className="cms-field">
                <label>Physical Office Address *</label>
                <input
                  type="text"
                  className="cms-input"
                  required
                  placeholder="Palm Beach Hospital Building, Kombani — Kwa Mzee Hamis"
                  value={formData.address || ""}
                  onChange={(e) => updateField("address", e.target.value)}
                />
              </div>

              <div className="form-grid-2">
                <div className="cms-field">
                  <label>County / Region</label>
                  <input
                    type="text"
                    className="cms-input"
                    placeholder="Kwale County"
                    value={formData.city || ""}
                    onChange={(e) => updateField("city", e.target.value)}
                  />
                </div>
                <div className="cms-field">
                  <label>Country</label>
                  <input
                    type="text"
                    className="cms-input"
                    placeholder="Kenya"
                    value={formData.country || ""}
                    onChange={(e) => updateField("country", e.target.value)}
                  />
                </div>
              </div>

              <div className="cms-field">
                <label>Google Maps Link / URL</label>
                <input
                  type="url"
                  className="cms-input"
                  placeholder="https://maps.google.com/?q=..."
                  value={formData.googleMapsUrl || ""}
                  onChange={(e) => updateField("googleMapsUrl", e.target.value)}
                />
              </div>

              <div className="cms-field">
                <label><Clock size={15} style={{ verticalAlign: "middle", marginRight: "4px" }} /> Office Operating Hours</label>
                <input
                  type="text"
                  className="cms-input"
                  placeholder="Monday - Saturday: 8:00 AM - 5:30 PM"
                  value={formData.officeHours || ""}
                  onChange={(e) => updateField("officeHours", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="admin-card">
            <div className="admin-card-header">
              <h2><Share2 size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} /> Social Media Profiles</h2>
            </div>
            <div className="admin-card-body">
              <div className="form-grid-2">
                <div className="cms-field">
                  <label>Facebook Page URL</label>
                  <input
                    type="url"
                    className="cms-input"
                    placeholder="https://facebook.com/openlandlinks"
                    value={formData.socials?.facebook || ""}
                    onChange={(e) => updateSocial("facebook", e.target.value)}
                  />
                </div>
                <div className="cms-field">
                  <label>Instagram Profile URL</label>
                  <input
                    type="url"
                    className="cms-input"
                    placeholder="https://instagram.com/openlandlinks"
                    value={formData.socials?.instagram || ""}
                    onChange={(e) => updateSocial("instagram", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="cms-btn cms-btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: "14px", fontSize: "15px" }}
            disabled={saving}
          >
            {saving ? "Saving Contact Details..." : "Save All Contact Details"}
          </button>
        </form>

        {/* Live Preview Panel */}
        <div>
          <div className="admin-card" style={{ position: "sticky", top: "90px" }}>
            <div className="admin-card-header">
              <h2>Live Website Preview</h2>
              <span style={{ fontSize: "11px", color: "var(--admin-accent)", fontWeight: "700" }}>
                SYNCHRONIZED
              </span>
            </div>
            <div className="admin-card-body">
              <p style={{ fontSize: "13px", color: "var(--admin-text-muted)" }}>
                This is how your contact details currently appear to buyers across your website header and footer:
              </p>

              <div className="cms-preview-card">
                <h4>Header Callout Preview</h4>
                <div className="cms-preview-row">
                  <Phone size={16} style={{ color: "var(--admin-accent)" }} />
                  <strong>{formData.primaryPhone || "0700 625 682"}</strong>
                </div>

                <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", margin: "14px 0" }} />

                <h4>Footer & Contact Preview</h4>
                <div className="cms-preview-row">
                  <MapPin size={16} style={{ color: "var(--admin-accent)", flexShrink: 0 }} />
                  <span>{formData.address || "Palm Beach Hospital Building, Kombani"}</span>
                </div>
                <div className="cms-preview-row">
                  <Mail size={16} style={{ color: "var(--admin-accent)" }} />
                  <span>{formData.primaryEmail || "Tukolinks@gmail.com"}</span>
                </div>
                <div className="cms-preview-row">
                  <Clock size={16} style={{ color: "var(--admin-accent)" }} />
                  <span style={{ fontSize: "12px", color: "#b8d4c3" }}>
                    {formData.officeHours || "Mon-Sat: 8:00 AM - 5:30 PM"}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: "20px", padding: "14px", background: "#f4f8f5", borderRadius: "8px", border: "1px solid #d2e7db" }}>
                <strong style={{ fontSize: "13px", color: "var(--admin-primary)", display: "block", marginBottom: "4px" }}>
                  WhatsApp Direct Chat
                </strong>
                <p style={{ fontSize: "12px", color: "var(--admin-text-muted)", margin: 0 }}>
                  Clicking the WhatsApp button connects the buyer to: <code>{formData.whatsappPhone || "+254700625682"}</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
