import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api } from "../services/api";
import { defaultSiteConfig, defaultProperties, defaultInquiries } from "../data/defaultConfig";

const CmsContext = createContext(null);

export function CmsProvider({ children }) {
  const [siteConfig, setSiteConfig] = useState(defaultSiteConfig);
  const [properties, setProperties] = useState(defaultProperties);
  const [inquiries, setInquiries] = useState(defaultInquiries);
  const [stats, setStats] = useState({
    totalListings: defaultProperties.length,
    activeListings: defaultProperties.length,
    soldListings: 0,
    totalInquiries: defaultInquiries.length,
    newInquiries: defaultInquiries.filter((i) => i.status === "New").length,
    portfolioValue: 2680000
  });
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Simple toast notifier helper
  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 4000);
  }, []);

  // Fetch initial data from API service
  const refreshAll = useCallback(async () => {
    try {
      setLoading(true);
      const [cfg, props, inqs, statData, currentUser] = await Promise.all([
        api.getSiteConfig(),
        api.getProperties(),
        api.getInquiries(),
        api.getDashboardStats(),
        api.getCurrentUser()
      ]);

      if (cfg) setSiteConfig(cfg);
      if (props) setProperties(props);
      if (inqs) setInquiries(inqs);
      if (statData) setStats(statData);
      if (currentUser) setAuth(currentUser);
    } catch (err) {
      console.error("Failed to load CMS data:", err);
      showToast("Notice: Using cached local data", "info");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  // Recalculate quick stats helper
  const refreshStats = useCallback(async () => {
    try {
      const statData = await api.getDashboardStats();
      setStats(statData);
    } catch (e) {
      console.warn("Stats recalculation error:", e);
    }
  }, []);

  // -------------------------------------------------------------
  // Site Configuration & Contact Mutators
  // -------------------------------------------------------------
  const saveSiteConfig = async (partialConfig) => {
    try {
      const updated = await api.updateSiteConfig(partialConfig);
      setSiteConfig(updated);
      showToast("Website content and contact info saved successfully!");
      return updated;
    } catch (err) {
      showToast(err.message || "Failed to save configuration", "error");
      throw err;
    }
  };

  // -------------------------------------------------------------
  // Property Catalogue Mutators
  // -------------------------------------------------------------
  const saveProperty = async (propertyData) => {
    try {
      let saved;
      if (propertyData.id && properties.some((p) => p.id === propertyData.id)) {
        saved = await api.updateProperty(propertyData.id, propertyData);
        setProperties((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
        showToast(`Property "${saved.title}" updated successfully!`);
      } else {
        saved = await api.createProperty(propertyData);
        setProperties((prev) => [saved, ...prev]);
        showToast(`New property "${saved.title}" published!`);
      }
      await refreshStats();
      return saved;
    } catch (err) {
      showToast(err.message || "Failed to save property", "error");
      throw err;
    }
  };

  const removeProperty = async (id) => {
    try {
      await api.deleteProperty(id);
      setProperties((prev) => prev.filter((p) => p.id !== id && p.slug !== id));
      showToast("Property removed successfully.");
      await refreshStats();
    } catch (err) {
      showToast(err.message || "Failed to delete property", "error");
      throw err;
    }
  };

  // -------------------------------------------------------------
  // Inquiry & Leads Mutators
  // -------------------------------------------------------------
  const submitInquiry = async (formData) => {
    try {
      const newInq = await api.createInquiry(formData);
      setInquiries((prev) => [newInq, ...prev]);
      await refreshStats();
      return newInq;
    } catch (err) {
      console.error("Error submitting inquiry:", err);
      throw err;
    }
  };

  const updateInquiry = async (id, status, notes) => {
    try {
      const updated = await api.updateInquiryStatus(id, status, notes);
      setInquiries((prev) => prev.map((item) => (item.id === id ? updated : item)));
      showToast(`Inquiry marked as ${status}`);
      await refreshStats();
      return updated;
    } catch (err) {
      showToast("Failed to update inquiry status", "error");
      throw err;
    }
  };

  const removeInquiry = async (id) => {
    try {
      await api.deleteInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      showToast("Inquiry deleted");
      await refreshStats();
    } catch (err) {
      showToast("Failed to delete inquiry", "error");
      throw err;
    }
  };

  // -------------------------------------------------------------
  // Backup / Import / Reset
  // -------------------------------------------------------------
  const exportBackup = async () => {
    try {
      const data = await api.exportDatabase();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `openland-links-cms-backup-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Database backup exported successfully!");
    } catch (err) {
      showToast("Failed to export backup", "error");
    }
  };

  const importBackup = async (jsonData) => {
    try {
      await api.importDatabase(jsonData);
      await refreshAll();
      showToast("Database backup restored successfully!");
    } catch (err) {
      showToast(err.message || "Failed to import backup", "error");
      throw err;
    }
  };

  const resetDefaults = async () => {
    try {
      await api.resetDatabase();
      await refreshAll();
      showToast("Reset to factory default content successfully!");
    } catch (err) {
      showToast("Failed to reset database", "error");
    }
  };

  // -------------------------------------------------------------
  // Authentication
  // -------------------------------------------------------------
  const login = async (email, password) => {
    try {
      const user = await api.login(email, password);
      setAuth(user);
      showToast(`Welcome back, ${user.name}!`);
      return user;
    } catch (err) {
      showToast(err.message || "Login failed", "error");
      throw err;
    }
  };

  const logout = async () => {
    await api.logout();
    setAuth(null);
    showToast("Logged out of Admin Portal.");
  };

  const value = {
    siteConfig,
    properties,
    inquiries,
    stats,
    auth,
    loading,
    toast,
    showToast,
    saveSiteConfig,
    saveProperty,
    removeProperty,
    submitInquiry,
    updateInquiry,
    removeInquiry,
    exportBackup,
    importBackup,
    resetDefaults,
    login,
    logout,
    refreshAll
  };

  return (
    <CmsContext.Provider value={value}>
      {children}
      {toast && (
        <div className={`cms-toast cms-toast-${toast.type}`}>
          <span>{toast.message}</span>
          <button onClick={() => setToast(null)} aria-label="Dismiss">×</button>
        </div>
      )}
    </CmsContext.Provider>
  );
}

export function useCms() {
  const context = useContext(CmsContext);
  if (!context) {
    throw new Error("useCms must be used within a CmsProvider");
  }
  return context;
}
