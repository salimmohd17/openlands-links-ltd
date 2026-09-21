import React, { useState } from "react";
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  X, 
  Check, 
  MapPin, 
  Image as ImageIcon,
  Tag,
  ShieldCheck,
  FileCheck
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCms } from "../../context/CmsContext";

const INITIAL_FORM_STATE = {
  id: "",
  slug: "",
  title: "",
  location: "Kwale County",
  county: "Kwale",
  area: "",
  price: "KSh ",
  rawPrice: 0,
  size: "1 acre",
  type: "Land",
  tag: "Featured",
  status: "Available",
  featured: false,
  titleDeedStatus: "Ready Title Deed",
  titleDeedType: "Freehold",
  image: "/assets/16acres.jpg",
  gallery: ["/assets/16acres.jpg"],
  description: "",
  features: ["Ready title deed", "Reliable road access", "Fertile, well-drained land"],
  googleMapsUrl: ""
};

export default function PropertiesManager() {
  const { properties, saveProperty, removeProperty } = useCms();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("basic");
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [newFeatureInput, setNewFeatureInput] = useState("");
  const [newGalleryInput, setNewGalleryInput] = useState("");

  // Filtering
  const filteredProperties = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.tag && p.tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === "All" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenCreate = () => {
    setFormData({
      ...INITIAL_FORM_STATE,
      id: `prop-${Date.now()}`,
      slug: `property-${Date.now()}`
    });
    setActiveTab("basic");
    setModalOpen(true);
  };

  const handleOpenEdit = (prop) => {
    setFormData({
      ...INITIAL_FORM_STATE,
      ...prop,
      features: Array.isArray(prop.features) ? [...prop.features] : [],
      gallery: Array.isArray(prop.gallery) ? [...prop.gallery] : [prop.image || "/assets/16acres.jpg"]
    });
    setActiveTab("basic");
    setModalOpen(true);
  };

  const handleDelete = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      await removeProperty(id);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveProperty(formData);
    setModalOpen(false);
  };

  const addFeature = () => {
    if (newFeatureInput.trim()) {
      setFormData({
        ...formData,
        features: [...formData.features, newFeatureInput.trim()]
      });
      setNewFeatureInput("");
    }
  };

  const removeFeature = (idx) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== idx)
    });
  };

  const addGalleryImage = () => {
    if (newGalleryInput.trim()) {
      setFormData({
        ...formData,
        gallery: [...formData.gallery, newGalleryInput.trim()]
      });
      setNewGalleryInput("");
    }
  };

  const removeGalleryImage = (idx) => {
    setFormData({
      ...formData,
      gallery: formData.gallery.filter((_, i) => i !== idx)
    });
  };

  return (
    <div>
      {/* Header & Controls */}
      <div className="admin-card" style={{ marginBottom: "20px" }}>
        <div className="admin-card-header" style={{ padding: "18px 24px" }}>
          <div>
            <h2>Property & Land Catalogue ({properties.length})</h2>
            <p>Add new parcels, edit listing prices, or change availability status.</p>
          </div>
          <button className="cms-btn cms-btn-primary" onClick={handleOpenCreate}>
            <Plus size={16} /> Add New Property
          </button>
        </div>

        <div className="admin-card-body" style={{ padding: "16px 24px" }}>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ position: "relative", flex: "1", minWidth: "220px" }}>
              <input
                type="text"
                placeholder="Search parcels by title, location, or tag..."
                className="cms-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: "38px" }}
              />
              <Search size={16} style={{ position: "absolute", left: "12px", top: "12px", color: "#8a9e91" }} />
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--admin-text-muted)" }}>Status:</span>
              {["All", "Available", "Pending", "Sold"].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`cms-btn cms-btn-sm ${statusFilter === st ? "cms-btn-primary" : "cms-btn-secondary"}`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Properties Table */}
      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Location</th>
                <th>Price</th>
                <th>Size</th>
                <th>Title Deed</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProperties.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center", padding: "40px", color: "var(--admin-text-muted)" }}>
                    No properties match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredProperties.map((prop) => (
                  <tr key={prop.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                        <img
                          src={prop.image || "/assets/16acres.jpg"}
                          alt={prop.title}
                          style={{ width: "65px", height: "50px", objectFit: "cover", borderRadius: "6px", flexShrink: 0 }}
                        />
                        <div>
                          <strong>{prop.title}</strong>
                          <div style={{ fontSize: "12px", color: "var(--admin-text-muted)" }}>
                            Tag: <span style={{ color: "var(--admin-primary)", fontWeight: "600" }}>{prop.tag || "Standard"}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px" }}>
                        <MapPin size={13} style={{ color: "var(--admin-accent)" }} />
                        <span>{prop.location}</span>
                      </div>
                    </td>
                    <td>
                      <strong style={{ color: "var(--admin-primary)" }}>{prop.price}</strong>
                    </td>
                    <td>
                      <span>{prop.size}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: "12px", fontWeight: "600", color: "#166534", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        <ShieldCheck size={14} /> {prop.titleDeedStatus || "Ready Title Deed"}
                      </span>
                    </td>
                    <td>
                      <span className={`status-pill status-${prop.status?.toLowerCase() || "available"}`}>
                        {prop.status || "Available"}
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <div style={{ display: "inline-flex", gap: "8px" }}>
                        <Link
                          to={`/properties/${prop.slug}`}
                          target="_blank"
                          className="cms-btn cms-btn-secondary cms-btn-sm"
                          title="View on public site"
                        >
                          <ExternalLink size={14} />
                        </Link>
                        <button
                          onClick={() => handleOpenEdit(prop)}
                          className="cms-btn cms-btn-secondary cms-btn-sm"
                          title="Edit details"
                        >
                          <Edit3 size={14} /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(prop.id, prop.title)}
                          className="cms-btn cms-btn-danger cms-btn-sm"
                          title="Delete property"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Property Edit / Create Modal */}
      {modalOpen && (
        <div className="cms-modal-backdrop">
          <div className="cms-modal">
            <div className="cms-modal-header">
              <h3>{formData.id && properties.some((p) => p.id === formData.id) ? "Edit Property" : "Add New Property"}</h3>
              <button className="cms-modal-close" onClick={() => setModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div style={{ padding: "0 24px", paddingTop: "14px", borderBottom: "1px solid var(--admin-border)" }}>
              <div className="cms-tabs" style={{ marginBottom: "0", borderBottom: "none" }}>
                <button
                  className={`cms-tab-btn ${activeTab === "basic" ? "active" : ""}`}
                  onClick={() => setActiveTab("basic")}
                >
                  1. Title & Pricing
                </button>
                <button
                  className={`cms-tab-btn ${activeTab === "location" ? "active" : ""}`}
                  onClick={() => setActiveTab("location")}
                >
                  2. Location & Title Deed
                </button>
                <button
                  className={`cms-tab-btn ${activeTab === "media" ? "active" : ""}`}
                  onClick={() => setActiveTab("media")}
                >
                  3. Photos & Media
                </button>
                <button
                  className={`cms-tab-btn ${activeTab === "details" ? "active" : ""}`}
                  onClick={() => setActiveTab("details")}
                >
                  4. Description & Features
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden" }}>
              <div className="cms-modal-body">
                {/* TAB 1: BASIC & PRICING */}
                {activeTab === "basic" && (
                  <div>
                    <div className="cms-field">
                      <label>Property Title *</label>
                      <input
                        type="text"
                        className="cms-input"
                        required
                        placeholder="e.g. Prime Land for Sale — Kwale"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      />
                    </div>

                    <div className="form-grid-2">
                      <div className="cms-field">
                        <label>Price Display * <small>(Publicly shown)</small></label>
                        <input
                          type="text"
                          className="cms-input"
                          required
                          placeholder="e.g. KSh 180,000 / acre or KSh 2,500,000"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        />
                      </div>
                      <div className="cms-field">
                        <label>Estimated Numerical Price <small>(For calculations)</small></label>
                        <input
                          type="number"
                          className="cms-input"
                          placeholder="180000"
                          value={formData.rawPrice || ""}
                          onChange={(e) => setFormData({ ...formData, rawPrice: Number(e.target.value) })}
                        />
                      </div>
                    </div>

                    <div className="form-grid-3">
                      <div className="cms-field">
                        <label>Parcel Size *</label>
                        <input
                          type="text"
                          className="cms-input"
                          required
                          placeholder="e.g. 1+ acre, 2 acres, 50x100"
                          value={formData.size}
                          onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                        />
                      </div>
                      <div className="cms-field">
                        <label>Property Type</label>
                        <select
                          className="cms-select"
                          value={formData.type}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        >
                          <option value="Land">Land</option>
                          <option value="Agricultural">Agricultural Land</option>
                          <option value="Residential">Residential Plot</option>
                          <option value="Commercial">Commercial Parcel</option>
                          <option value="Beachfront">Beachfront / Coastal</option>
                        </select>
                      </div>
                      <div className="cms-field">
                        <label>Availability Status</label>
                        <select
                          className="cms-select"
                          value={formData.status}
                          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        >
                          <option value="Available">Available</option>
                          <option value="Pending">Pending / Under Offer</option>
                          <option value="Sold">Sold</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="cms-field">
                        <label>Badge / Tag</label>
                        <input
                          type="text"
                          className="cms-input"
                          placeholder="e.g. Featured, Investment Pick, Hot Deal"
                          value={formData.tag || ""}
                          onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                        />
                      </div>
                      <div className="cms-field">
                        <label>URL Slug <small>(Auto-generated if blank)</small></label>
                        <input
                          type="text"
                          className="cms-input"
                          placeholder="prime-land-kwale"
                          value={formData.slug}
                          onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: LOCATION & LEGAL */}
                {activeTab === "location" && (
                  <div>
                    <div className="form-grid-2">
                      <div className="cms-field">
                        <label>Display Location *</label>
                        <input
                          type="text"
                          className="cms-input"
                          required
                          placeholder="e.g. Kombani, Kwale"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        />
                      </div>
                      <div className="cms-field">
                        <label>County</label>
                        <input
                          type="text"
                          className="cms-input"
                          placeholder="Kwale"
                          value={formData.county || ""}
                          onChange={(e) => setFormData({ ...formData, county: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="cms-field">
                        <label>Title Deed Status *</label>
                        <select
                          className="cms-select"
                          value={formData.titleDeedStatus}
                          onChange={(e) => setFormData({ ...formData, titleDeedStatus: e.target.value })}
                        >
                          <option value="Ready Title Deed">Ready Title Deed (Available)</option>
                          <option value="Freehold Title">Freehold Title Deed</option>
                          <option value="Leasehold Title">Leasehold Title (99 Yrs)</option>
                          <option value="Subdivision In Progress">Subdivision In Progress</option>
                        </select>
                      </div>
                      <div className="cms-field">
                        <label>Title Type</label>
                        <select
                          className="cms-select"
                          value={formData.titleDeedType || "Freehold"}
                          onChange={(e) => setFormData({ ...formData, titleDeedType: e.target.value })}
                        >
                          <option value="Freehold">Freehold (Absolute Ownership)</option>
                          <option value="Leasehold">Leasehold</option>
                        </select>
                      </div>
                    </div>

                    <div className="cms-field">
                      <label>Google Maps Directions Link</label>
                      <input
                        type="url"
                        className="cms-input"
                        placeholder="https://maps.google.com/?q=..."
                        value={formData.googleMapsUrl || ""}
                        onChange={(e) => setFormData({ ...formData, googleMapsUrl: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                {/* TAB 3: PHOTOS & MEDIA */}
                {activeTab === "media" && (
                  <div>
                    <div className="cms-field">
                      <label>Featured Image URL *</label>
                      <input
                        type="text"
                        className="cms-input"
                        required
                        placeholder="/assets/16acres.jpg or https://..."
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      />
                      {formData.image && (
                        <div className="cms-img-preview">
                          <img src={formData.image} alt="Preview" onError={(e) => { e.target.src = "/assets/16acres.jpg"; }} />
                          <div>
                            <strong style={{ fontSize: "13px" }}>Image Live Preview</strong>
                            <div style={{ fontSize: "11px", color: "var(--admin-text-muted)" }}>This image will appear on property cards & hero details.</div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="cms-field" style={{ marginTop: "20px" }}>
                      <label>Quick Preset Image Selector</label>
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "6px" }}>
                        {[
                          "/assets/16acres.jpg",
                          "/assets/2acres2.5million.jpg",
                          "/assets/southcoast.jpg",
                          "/assets/houseforsale.jpg",
                          "/assets/aboutphoto.jpg",
                          "/assets/mainhero.jpg"
                        ].map((imgUrl) => (
                          <button
                            type="button"
                            key={imgUrl}
                            onClick={() => setFormData({ ...formData, image: imgUrl })}
                            style={{
                              border: formData.image === imgUrl ? "2px solid var(--admin-accent)" : "1px solid var(--admin-border)",
                              borderRadius: "6px",
                              padding: "2px",
                              cursor: "pointer",
                              background: "#fff"
                            }}
                          >
                            <img src={imgUrl} alt="Preset" style={{ width: "60px", height: "40px", objectFit: "cover", borderRadius: "4px" }} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="cms-field" style={{ marginTop: "20px" }}>
                      <label>Additional Gallery Images</label>
                      <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
                        <input
                          type="text"
                          className="cms-input"
                          placeholder="Paste image URL (e.g. /assets/southcoast.jpg)"
                          value={newGalleryInput}
                          onChange={(e) => setNewGalleryInput(e.target.value)}
                        />
                        <button type="button" onClick={addGalleryImage} className="cms-btn cms-btn-secondary">
                          Add
                        </button>
                      </div>

                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "12px" }}>
                        {formData.gallery.map((img, i) => (
                          <div key={i} style={{ position: "relative" }}>
                            <img src={img} alt={`Gallery ${i}`} style={{ width: "75px", height: "55px", objectFit: "cover", borderRadius: "6px", border: "1px solid var(--admin-border)" }} />
                            <button
                              type="button"
                              onClick={() => removeGalleryImage(i)}
                              style={{
                                position: "absolute",
                                top: "-6px",
                                right: "-6px",
                                background: "#dc2626",
                                color: "#fff",
                                border: "none",
                                borderRadius: "50%",
                                width: "18px",
                                height: "18px",
                                fontSize: "11px",
                                cursor: "pointer",
                                display: "grid",
                                placeItems: "center"
                              }}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: DESCRIPTION & FEATURES */}
                {activeTab === "details" && (
                  <div>
                    <div className="cms-field">
                      <label>Property Description *</label>
                      <textarea
                        className="cms-textarea"
                        required
                        rows={5}
                        placeholder="Provide full details about location, fertility, road connectivity, surrounding developments..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      />
                    </div>

                    <div className="cms-field">
                      <label>Key Features & Amenities</label>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <input
                          type="text"
                          className="cms-input"
                          placeholder="e.g. Reliable road access, Ready title deed, Electricity nearby..."
                          value={newFeatureInput}
                          onChange={(e) => setNewFeatureInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addFeature();
                            }
                          }}
                        />
                        <button type="button" onClick={addFeature} className="cms-btn cms-btn-secondary">
                          Add Feature
                        </button>
                      </div>

                      <div className="cms-tag-cloud">
                        {formData.features.map((feat, idx) => (
                          <span key={idx} className="cms-tag-item">
                            <Check size={12} style={{ color: "var(--admin-accent)" }} />
                            <span>{feat}</span>
                            <button type="button" onClick={() => removeFeature(idx)} title="Remove">×</button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="cms-modal-footer">
                <button type="button" className="cms-btn cms-btn-secondary" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="cms-btn cms-btn-primary">
                  Save & Publish Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
