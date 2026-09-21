import React, { useState } from "react";
import { 
  Database, 
  Download, 
  Upload, 
  RotateCcw, 
  Server, 
  CheckCircle2, 
  Code2, 
  Copy, 
  Check, 
  ExternalLink 
} from "lucide-react";
import { useCms } from "../../context/CmsContext";

export default function DatabaseHub() {
  const { exportBackup, importBackup, resetDefaults, properties, inquiries, siteConfig, showToast } = useCms();

  const [copiedCode, setCopiedCode] = useState(false);
  const [importJsonText, setImportJsonText] = useState("");
  const [showImportBox, setShowImportBox] = useState(false);

  const sampleSqlSchema = `-- PostgreSQL / Supabase Schema for Openland Links
CREATE TABLE properties (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  county TEXT DEFAULT 'Kwale',
  area TEXT,
  price TEXT NOT NULL,
  raw_price NUMERIC DEFAULT 0,
  size TEXT NOT NULL,
  type TEXT DEFAULT 'Land',
  tag TEXT DEFAULT 'Featured',
  status TEXT DEFAULT 'Available',
  title_deed_status TEXT DEFAULT 'Ready Title Deed',
  title_deed_type TEXT DEFAULT 'Freehold',
  image TEXT NOT NULL,
  gallery JSONB DEFAULT '[]',
  features JSONB DEFAULT '[]',
  description TEXT,
  google_maps_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  property_title TEXT,
  property_slug TEXT,
  message TEXT,
  status TEXT DEFAULT 'New',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE site_config (
  id INT PRIMARY KEY DEFAULT 1,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);`;

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    showToast("Schema copied to clipboard!");
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleImportSubmit = async (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(importJsonText);
      await importBackup(parsed);
      setShowImportBox(false);
      setImportJsonText("");
    } catch (err) {
      showToast("Invalid JSON string. Please ensure it is well-formed JSON.", "error");
    }
  };

  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        await importBackup(parsed);
      } catch {
        showToast("Failed to parse JSON file.", "error");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div>
      {/* Overview & Status Banner */}
      <div className="admin-card" style={{ marginBottom: "24px" }}>
        <div className="admin-card-header">
          <div>
            <h2>Backend & Database Readiness Hub</h2>
            <p>Your frontend is fully architected with a decoupled API layer. It operates with zero-configuration persistence right now, and connects to any backend in minutes.</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#eaf7f0", padding: "8px 14px", borderRadius: "20px", border: "1px solid #b6e4cb" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--admin-accent)" }} />
            <strong style={{ fontSize: "12px", color: "var(--admin-primary)" }}>API Service Active</strong>
          </div>
        </div>

        <div className="admin-card-body">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
            <div style={{ padding: "16px", background: "#f8faf8", borderRadius: "8px", border: "1px solid var(--admin-border)" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--admin-text-muted)", textTransform: "uppercase" }}>Storage Layer</span>
              <h3 style={{ fontSize: "16px", margin: "4px 0", color: "var(--admin-text-main)" }}>Persistent Storage Engine</h3>
              <small style={{ color: "var(--admin-accent)", fontWeight: "600" }}>Instant client sync & zero latency</small>
            </div>

            <div style={{ padding: "16px", background: "#f8faf8", borderRadius: "8px", border: "1px solid var(--admin-border)" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--admin-text-muted)", textTransform: "uppercase" }}>Database Records</span>
              <h3 style={{ fontSize: "16px", margin: "4px 0", color: "var(--admin-text-main)" }}>{properties.length} Properties • {inquiries.length} Leads</h3>
              <small style={{ color: "var(--admin-primary)", fontWeight: "600" }}>Ready to export or migrate</small>
            </div>

            <div style={{ padding: "16px", background: "#f8faf8", borderRadius: "8px", border: "1px solid var(--admin-border)" }}>
              <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--admin-text-muted)", textTransform: "uppercase" }}>Service Adapter</span>
              <h3 style={{ fontSize: "16px", margin: "4px 0", color: "var(--admin-text-main)" }}><code>src/services/api.js</code></h3>
              <small style={{ color: "#2563eb", fontWeight: "600" }}>Standardized Promise CRUD</small>
            </div>
          </div>
        </div>
      </div>

      {/* Backup & Portability Actions */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h2>Database Backup, Portability & Migration</h2>
          <p>Export all your property listings, customer leads, and configuration as portable JSON.</p>
        </div>
        <div className="admin-card-body">
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
            <button onClick={exportBackup} className="cms-btn cms-btn-primary">
              <Download size={16} /> Download Database Backup (.JSON)
            </button>

            <label className="cms-btn cms-btn-secondary" style={{ cursor: "pointer" }}>
              <Upload size={16} /> Import from File (.JSON)
              <input type="file" accept=".json" onChange={handleFileImport} style={{ display: "none" }} />
            </label>

            <button
              onClick={() => setShowImportBox(!showImportBox)}
              className="cms-btn cms-btn-secondary"
            >
              {showImportBox ? "Hide Paste JSON" : "Paste JSON Backup"}
            </button>

            <button
              onClick={() => {
                if (window.confirm("Are you sure you want to reset all data back to the factory defaults? Any custom added properties will be overwritten.")) {
                  resetDefaults();
                }
              }}
              className="cms-btn cms-btn-danger"
              style={{ marginLeft: "auto" }}
            >
              <RotateCcw size={15} /> Reset to Defaults
            </button>
          </div>

          {showImportBox && (
            <form onSubmit={handleImportSubmit} style={{ marginTop: "20px" }}>
              <div className="cms-field">
                <label>Paste JSON Database Payload:</label>
                <textarea
                  className="cms-textarea"
                  rows={6}
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  placeholder='{"config": {...}, "properties": [...], "inquiries": [...]}'
                  required
                />
              </div>
              <button type="submit" className="cms-btn cms-btn-primary">
                Restore Database from JSON
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Backend Integration Guide & Schema */}
      <div className="admin-card">
        <div className="admin-card-header">
          <div>
            <h2>Backend & Database Schema (Plug & Play)</h2>
            <p>When you are ready to link a PostgreSQL / Supabase, MySQL, or MongoDB database, use this exact schema:</p>
          </div>
          <button
            onClick={() => copyToClipboard(sampleSqlSchema)}
            className="cms-btn cms-btn-secondary cms-btn-sm"
          >
            {copiedCode ? <Check size={14} style={{ color: "green" }} /> : <Copy size={14} />} Copy SQL
          </button>
        </div>

        <div className="admin-card-body" style={{ padding: "0" }}>
          <pre
            style={{
              margin: 0,
              padding: "20px",
              background: "#0d2117",
              color: "#c8d9cf",
              fontSize: "13px",
              lineHeight: "1.5",
              overflowX: "auto",
              fontFamily: "Consolas, monospace"
            }}
          >
            {sampleSqlSchema}
          </pre>
        </div>
      </div>

      {/* REST API Endpoints Reference */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h2>REST API Specification (Ready in <code>src/services/api.js</code>)</h2>
          <p>These are the exact REST endpoints your backend API needs to provide:</p>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Endpoint</th>
                <th>Description</th>
                <th>Status in Frontend</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code style={{ color: "#166534", fontWeight: "700" }}>GET</code></td>
                <td><code>/api/properties</code></td>
                <td>Fetch all land & property listings with filters</td>
                <td><span className="status-pill status-available">Connected</span></td>
              </tr>
              <tr>
                <td><code style={{ color: "#1d4ed8", fontWeight: "700" }}>POST</code></td>
                <td><code>/api/properties</code></td>
                <td>Publish a new parcel to the database</td>
                <td><span className="status-pill status-available">Connected</span></td>
              </tr>
              <tr>
                <td><code style={{ color: "#d97706", fontWeight: "700" }}>PUT</code></td>
                <td><code>/api/properties/:id</code></td>
                <td>Update listing details, pricing, deed status, or photos</td>
                <td><span className="status-pill status-available">Connected</span></td>
              </tr>
              <tr>
                <td><code style={{ color: "#dc2626", fontWeight: "700" }}>DELETE</code></td>
                <td><code>/api/properties/:id</code></td>
                <td>Remove listing from catalogue</td>
                <td><span className="status-pill status-available">Connected</span></td>
              </tr>
              <tr>
                <td><code style={{ color: "#166534", fontWeight: "700" }}>GET / PUT</code></td>
                <td><code>/api/config</code></td>
                <td>Retrieve or update company phones, emails, office address, and hero banner</td>
                <td><span className="status-pill status-available">Connected</span></td>
              </tr>
              <tr>
                <td><code style={{ color: "#1d4ed8", fontWeight: "700" }}>POST</code></td>
                <td><code>/api/inquiries</code></td>
                <td>Capture customer contact form submissions into CRM leads table</td>
                <td><span className="status-pill status-available">Connected</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
