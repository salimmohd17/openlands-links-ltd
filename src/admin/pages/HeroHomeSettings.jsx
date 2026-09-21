import React, { useState } from "react";
import { Sparkles, Image, Check, Eye, Link as LinkIcon } from "lucide-react";
import { useCms } from "../../context/CmsContext";

export default function HeroHomeSettings() {
  const { siteConfig, properties, saveSiteConfig } = useCms();

  const [heroData, setHeroData] = useState({ ...siteConfig.hero });
  const [splitCtaData, setSplitCtaData] = useState({ ...siteConfig.splitCta });
  const [trustStrip, setTrustStrip] = useState([...siteConfig.trustStrip]);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteConfig({
        hero: heroData,
        splitCta: splitCtaData,
        trustStrip
      });
    } finally {
      setSaving(false);
    }
  };

  const updateHero = (field, val) => {
    setHeroData((prev) => ({ ...prev, [field]: val }));
  };

  // When spotlight property is changed via dropdown
  const handleSpotlightChange = (slug) => {
    const selected = properties.find((p) => p.slug === slug);
    if (selected) {
      setHeroData((prev) => ({
        ...prev,
        spotlightPropertySlug: selected.slug,
        spotlightTitle: selected.title,
        spotlightPrice: selected.price
      }));
    }
  };

  const updateTrustBadge = (index, value) => {
    const next = [...trustStrip];
    next[index] = value;
    setTrustStrip(next);
  };

  return (
    <div>
      <div className="admin-card" style={{ marginBottom: "24px" }}>
        <div className="admin-card-header">
          <div>
            <h2>Homepage Hero & Visual Banner Settings</h2>
            <p>Customize the high-impact visual banners, headlines, call-to-actions, and featured spotlight opportunity.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "24px" }}>
          <div>
            {/* Hero Main Copy */}
            <div className="admin-card">
              <div className="admin-card-header">
                <h2>Main Hero Banner Copy</h2>
              </div>
              <div className="admin-card-body">
                <div className="cms-field">
                  <label>Eyebrow Pill Tag</label>
                  <input
                    type="text"
                    className="cms-input"
                    value={heroData.pill || ""}
                    onChange={(e) => updateHero("pill", e.target.value)}
                    placeholder="LAND • PROPERTY • INVESTMENT"
                  />
                </div>

                <div className="form-grid-2">
                  <div className="cms-field">
                    <label>Main Headline</label>
                    <input
                      type="text"
                      className="cms-input"
                      required
                      value={heroData.headline || ""}
                      onChange={(e) => updateHero("headline", e.target.value)}
                      placeholder="Own land."
                    />
                  </div>
                  <div className="cms-field">
                    <label>Italicized / Highlight Phrase</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={heroData.headlineEm || ""}
                      onChange={(e) => updateHero("headlineEm", e.target.value)}
                      placeholder="Build your future."
                    />
                  </div>
                </div>

                <div className="cms-field">
                  <label>Subheadline / Pitch</label>
                  <textarea
                    className="cms-textarea"
                    rows={3}
                    value={heroData.subheadline || ""}
                    onChange={(e) => updateHero("subheadline", e.target.value)}
                    placeholder="Find genuine land opportunities across Kenya, with local expertise..."
                  />
                </div>

                <div className="form-grid-2">
                  <div className="cms-field">
                    <label>Primary Button Text</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={heroData.primaryBtnText || ""}
                      onChange={(e) => updateHero("primaryBtnText", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Primary Button Link</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={heroData.primaryBtnLink || ""}
                      onChange={(e) => updateHero("primaryBtnLink", e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="cms-field">
                    <label>Secondary Button Text</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={heroData.secondaryBtnText || ""}
                      onChange={(e) => updateHero("secondaryBtnText", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Secondary Button Link</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={heroData.secondaryBtnLink || ""}
                      onChange={(e) => updateHero("secondaryBtnLink", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Spotlight Card Selector */}
            <div className="admin-card">
              <div className="admin-card-header">
                <h2>Hero Floating Opportunity Card</h2>
                <p>Choose which land parcel is highlighted right on the hero section.</p>
              </div>
              <div className="admin-card-body">
                <div className="cms-field">
                  <label>Select Spotlight Parcel</label>
                  <select
                    className="cms-select"
                    value={heroData.spotlightPropertySlug || ""}
                    onChange={(e) => handleSpotlightChange(e.target.value)}
                  >
                    {properties.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.title} — ({p.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-grid-2">
                  <div className="cms-field">
                    <label>Card Title Display</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={heroData.spotlightTitle || ""}
                      onChange={(e) => updateHero("spotlightTitle", e.target.value)}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Card Price Display</label>
                    <input
                      type="text"
                      className="cms-input"
                      value={heroData.spotlightPrice || ""}
                      onChange={(e) => updateHero("spotlightPrice", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Strip Badges */}
            <div className="admin-card">
              <div className="admin-card-header">
                <h2>Trust Strip Bullet Points</h2>
                <p>Four points displayed in the green banner directly beneath the hero.</p>
              </div>
              <div className="admin-card-body">
                <div className="form-grid-2">
                  {trustStrip.map((badge, idx) => (
                    <div className="cms-field" key={idx}>
                      <label>Point {idx + 1}</label>
                      <input
                        type="text"
                        className="cms-input"
                        value={badge}
                        onChange={(e) => updateTrustBadge(idx, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* South Coast Split CTA Banner */}
            <div className="admin-card">
              <div className="admin-card-header">
                <h2>Mid-Page Split Feature Section</h2>
              </div>
              <div className="admin-card-body">
                <div className="cms-field">
                  <label>Eyebrow</label>
                  <input
                    type="text"
                    className="cms-input"
                    value={splitCtaData.eyebrow || ""}
                    onChange={(e) => setSplitCtaData({ ...splitCtaData, eyebrow: e.target.value })}
                  />
                </div>
                <div className="cms-field">
                  <label>Section Heading</label>
                  <input
                    type="text"
                    className="cms-input"
                    value={splitCtaData.title || ""}
                    onChange={(e) => setSplitCtaData({ ...splitCtaData, title: e.target.value })}
                  />
                </div>
                <div className="cms-field">
                  <label>Section Text</label>
                  <textarea
                    className="cms-textarea"
                    rows={3}
                    value={splitCtaData.text || ""}
                    onChange={(e) => setSplitCtaData({ ...splitCtaData, text: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="cms-btn cms-btn-primary"
              style={{ width: "100%", justifyContent: "center", padding: "14px", fontSize: "15px" }}
              disabled={saving}
            >
              {saving ? "Saving Homepage Settings..." : "Save Homepage & Banner Settings"}
            </button>
          </div>

          {/* Right Column: Hero Background & Preview */}
          <div>
            <div className="admin-card" style={{ position: "sticky", top: "90px" }}>
              <div className="admin-card-header">
                <h2>Hero Background Image</h2>
              </div>
              <div className="admin-card-body">
                <div className="cms-field">
                  <label>Image URL</label>
                  <input
                    type="text"
                    className="cms-input"
                    value={heroData.bgImage || ""}
                    onChange={(e) => updateHero("bgImage", e.target.value)}
                  />
                </div>

                <div style={{ marginTop: "12px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700", display: "block", marginBottom: "8px" }}>
                    Select Preset Hero Wallpaper
                  </label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    {[
                      "/assets/mainhero.jpg",
                      "/assets/southcoast.jpg",
                      "/assets/16acres.jpg",
                      "/assets/aboutphoto.jpg"
                    ].map((img) => (
                      <div
                        key={img}
                        onClick={() => updateHero("bgImage", img)}
                        style={{
                          cursor: "pointer",
                          border: heroData.bgImage === img ? "2px solid var(--admin-accent)" : "1px solid var(--admin-border)",
                          borderRadius: "6px",
                          overflow: "hidden"
                        }}
                      >
                        <img src={img} alt="Hero Wallpaper" style={{ width: "100%", height: "80px", objectFit: "cover" }} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hero Preview Card */}
                <div style={{ marginTop: "24px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700", display: "block", marginBottom: "8px" }}>
                    Hero Visual Preview
                  </label>
                  <div
                    style={{
                      position: "relative",
                      borderRadius: "10px",
                      overflow: "hidden",
                      padding: "24px",
                      color: "#fff",
                      minHeight: "220px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end"
                    }}
                  >
                    <img
                      src={heroData.bgImage || "/assets/mainhero.jpg"}
                      alt="Hero"
                      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(8,30,20,0.8), rgba(8,30,20,0.4))" }} />
                    <div style={{ position: "relative", zIndex: 2 }}>
                      <span style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#a1cca5", fontWeight: "800" }}>
                        {heroData.pill}
                      </span>
                      <h3 style={{ fontSize: "20px", margin: "6px 0 4px", fontWeight: "800" }}>
                        {heroData.headline} <em>{heroData.headlineEm}</em>
                      </h3>
                      <p style={{ fontSize: "11px", margin: 0, color: "#edf4ef", maxHeight: "40px", overflow: "hidden" }}>
                        {heroData.subheadline}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
