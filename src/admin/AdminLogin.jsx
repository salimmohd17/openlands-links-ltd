import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock, Mail, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useCms } from "../context/CmsContext";
import "./admin.css";

export default function AdminLogin() {
  const { login, siteConfig } = useCms();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      setErrorMsg(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail("admin@openlandlinks.com");
    setPassword("openland2026");
    setErrorMsg("");
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <img src={siteConfig.company.logoUrl || "/assets/logo.jpg"} alt="Logo" />
          <h2>OPENLAND LINKS</h2>
          <p>Sign in to manage listings, contact info, and website content.</p>
        </div>

        {errorMsg && (
          <div style={{
            background: "#fee2e2",
            border: "1px solid #fca5a5",
            color: "#991b1b",
            padding: "10px 14px",
            borderRadius: "6px",
            fontSize: "13px",
            marginBottom: "18px"
          }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="cms-field">
            <label>
              <span>Email address</span>
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="text"
                className="cms-input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@openlandlinks.com"
                style={{ paddingLeft: "38px" }}
              />
              <Mail 
                size={16} 
                style={{ position: "absolute", left: "12px", top: "12px", color: "#8a9e91" }} 
              />
            </div>
          </div>

          <div className="cms-field">
            <label>
              <span>Password</span>
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"}
                className="cms-input"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ paddingLeft: "38px", paddingRight: "38px" }}
              />
              <Lock 
                size={16} 
                style={{ position: "absolute", left: "12px", top: "12px", color: "#8a9e91" }} 
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "12px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#8a9e91"
                }}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="cms-btn cms-btn-primary"
            style={{ width: "100%", justifyContent: "center", marginTop: "12px", padding: "12px" }}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Sign in to Dashboard"} <ArrowRight size={16} />
          </button>
        </form>

        <div className="admin-demo-box">
          <strong>Default Admin Credentials:</strong>
          <div>Email: <code>admin@openlandlinks.com</code></div>
          <div>Password: <code>openland2026</code> (or <code>admin / admin</code>)</div>
          <button
            type="button"
            onClick={fillDemo}
            style={{
              marginTop: "8px",
              background: "#143d2b",
              color: "#fff",
              border: "none",
              padding: "4px 10px",
              borderRadius: "4px",
              fontSize: "11px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Quick Fill Demo Credentials
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: "24px", fontSize: "13px" }}>
          <Link to="/" style={{ color: "var(--admin-primary)", textDecoration: "none", fontWeight: "600" }}>
            ← Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
