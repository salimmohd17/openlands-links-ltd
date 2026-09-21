import React, { useState } from "react";
import { FileText, Plus, Trash2, Check, ShieldCheck, Target, Eye, HeartHandshake } from "lucide-react";
import { useCms } from "../../context/CmsContext";

export default function ContentManager() {
  const { siteConfig, saveSiteConfig } = useCms();

  const [aboutData, setAboutData] = useState({ ...siteConfig.about });
  const [servicesData, setServicesData] = useState([...siteConfig.services]);
  const [activeTab, setActiveTab] = useState("about");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteConfig({
        about: aboutData,
        services: servicesData
      });
    } finally {
      setSaving(false);
    }
  };

  const updateAbout = (field, value) => {
    setAboutData((prev) => ({ ...prev, [field]: value }));
  };

  const updateStat = (index, field, value) => {
    const nextStats = [...aboutData.stats];
    nextStats[index] = { ...nextStats[index], [field]: value };
    setAboutData((prev) => ({ ...prev, stats: nextStats }));
  };

  const updateService = (index, field, value) => {
    const nextServices = [...servicesData];
    nextServices[index] = { ...nextServices[index], [field]: value };
    setServicesData(nextServices);
  };

  const addService = () => {
    setServicesData([
      ...servicesData,
      {
        id: `s-${Date.now()}`,
        title: "New Land Service",
        description: "Description of the new service offered to clients.",
        badge: "Service",
        iconName: "FileCheck"
      }
    ]);
  };

  const removeService = (index) => {
    setServicesData(servicesData.filter((_, i) => i !== index));
  };

  return (
    <div>
      <div className="admin-card" style={{ marginBottom: "24px" }}>
        <div className="admin-card-header">
          <div>
            <h2>About & Services Content Manager</h2>
            <p>Edit company statements, trust metrics, mission & vision, and specialized land services.</p>
          </div>
        </div>

        <div style={{ padding: "0 24px", paddingTop: "14px", borderBottom: "1px solid var(--admin-border)" }}>
          <div className="cms-tabs" style={{ marginBottom: 0, borderBottom: "none" }}>
            <button
              className={`cms-tab-btn ${activeTab === "about" ? "active" : ""}`}
              onClick={() => setActiveTab("about")}
            >
              About Us Page & Story
            </button>
            <button
              className={`cms-tab-btn ${activeTab === "services" ? "active" : ""}`}
              onClick={() => setActiveTab("services")}
            >
              Services Catalogue ({servicesData.length})
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {activeTab === "about" && (
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "24px" }}>
            <div>
              {/* Hero Banner */}
              <div className="admin-card">
                <div className="admin-card-header">
                  <h2>About Page Header</h2>
                </div>
                <div className="admin-card-body">
                  <div className="cms-field">
                    <label>Eyebrow</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={aboutData.eyebrow || ""}
                      onChange={(e) => updateAbout("eyebrow", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Headline</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={aboutData.heroTitle || ""}
                      onChange={(e) => updateAbout("heroTitle", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Description</label>
                    <textarea
                      className="cms-textarea"
                      rows={3}
                      value={aboutData.heroDescription || ""}
                      onChange={(e) => updateAbout("heroDescription", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Hero Photo URL</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={aboutData.heroImage || ""}
                      onChange={(e) => updateAbout("heroImage", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Company Story & Quote */}
              <div className="admin-card">
                <div className="admin-card-header">
                  <h2>Story & Brand Quote</h2>
                </div>
                <div className="admin-card-body">
                  <div className="cms-field">
                    <label>Story Title</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={aboutData.storyTitle || ""}
                      onChange={(e) => updateAbout("storyTitle", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Story Paragraph</label>
                    <textarea
                      className="cms-textarea"
                      rows={4}
                      value={aboutData.storyText || ""}
                      onChange={(e) => updateAbout("storyText", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Featured Company Quote</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={aboutData.quote || ""}
                      onChange={(e) => updateAbout("quote", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Mission, Vision, Promise */}
              <div className="admin-card">
                <div className="admin-card-header">
                  <h2>Mission, Vision & Promise</h2>
                </div>
                <div className="admin-card-body">
                  <div className="cms-field">
                    <label>Our Mission</label>
                    <textarea
                      className="cms-textarea"
                      rows={2}
                      value={aboutData.mission || ""}
                      onChange={(e) => updateAbout("mission", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Our Vision</label>
                    <textarea
                      className="cms-textarea"
                      rows={2}
                      value={aboutData.vision || ""}
                      onChange={(e) => updateAbout("vision", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Our Promise</label>
                    <textarea
                      className="cms-textarea"
                      rows={2}
                      value={aboutData.promise || ""}
                      onChange={(e) => updateAbout("promise", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Trust Counters */}
            <div>
              <div className="admin-card" style={{ position: "sticky", top: "90px" }}>
                <div className="admin-card-header">
                  <h2>Trust Statistics & Numbers</h2>
                  <p>Displayed in key sections to build buyer confidence.</p>
                </div>
                <div className="admin-card-body">
                  {aboutData.stats?.map((stat, idx) => (
                    <div key={idx} style={{ paddingBottom: "14px", marginBottom: "14px", borderBottom: "1px solid var(--admin-border)" }}>
                      <div className="form-grid-2">
                        <div className="cms-field" style={{ marginBottom: 0 }}>
                          <label>Display Value</label>
                          <input
                            type="text"
                            className="cms-input"
                            value={stat.value}
                            onChange={(e) => updateStat(idx, "value", e.target.value)}
                          />
                        </div>
                        <div className="cms-field" style={{ marginBottom: 0 }}>
                          <label>Label</label>
                          <input
                            type="text"
                            className="cms-input"
                            value={stat.label}
                            onChange={(e) => updateStat(idx, "label", e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    type="submit"
                    className="cms-btn cms-btn-primary"
                    style={{ width: "100%", justifyContent: "center", marginTop: "12px", padding: "12px" }}
                    disabled={saving}
                  >
                    {saving ? "Saving Changes..." : "Save About Content"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "services" && (
          <div>
            <div className="admin-card">
              <div className="admin-card-header">
                <div>
                  <h2>Services Offerings</h2>
                  <p>Services displayed on the public /services page.</p>
                </div>
                <button type="button" onClick={addService} className="cms-btn cms-btn-secondary cms-btn-sm">
                  <Plus size={15} /> Add Service
                </button>
              </div>

              <div className="admin-card-body">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  {servicesData.map((srv, idx) => (
                    <div
                      key={srv.id || idx}
                      style={{
                        background: "#fbfdfb",
                        border: "1px solid var(--admin-border)",
                        borderRadius: "8px",
                        padding: "20px"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "800", color: "var(--admin-primary)", textTransform: "uppercase" }}>
                          Service #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeService(idx)}
                          className="cms-btn cms-btn-danger cms-btn-sm"
                          title="Remove service"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <div className="cms-field">
                        <label>Service Title</label>
                        <input
                          type="text"
                          className="cms-input"
                          value={srv.title}
                          onChange={(e) => updateService(idx, "title", e.target.value)}
                        />
                      </div>

                      <div className="form-grid-2">
                        <div className="cms-field">
                          <label>Badge Pill</label>
                          <input
                            type="text"
                            className="cms-input"
                            value={srv.badge || ""}
                            onChange={(e) => updateService(idx, "badge", e.target.value)}
                          />
                        </div>
                        <div className="cms-field">
                          <label>Icon Style</label>
                          <input
                            type="text"
                            className="cms-input"
                            value={srv.iconName || "FileCheck"}
                            onChange={(e) => updateService(idx, "iconName", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="cms-field" style={{ marginBottom: 0 }}>
                        <label>Description</label>
                        <textarea
                          className="cms-textarea"
                          rows={3}
                          value={srv.description}
                          onChange={(e) => updateService(idx, "description", e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: "24px", textAlign: "right" }}>
                  <button
                    type="submit"
                    className="cms-btn cms-btn-primary"
                    style={{ padding: "12px 24px" }}
                    disabled={saving}
                  >
                    {saving ? "Saving Services..." : "Save All Services"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
