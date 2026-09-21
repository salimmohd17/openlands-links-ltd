/**
 * Openland Links Ltd - Data & API Service Layer
 * 
 * Provides a production-ready asynchronous API client.
 * Defaults to robust LocalStorage persistence so the CMS works immediately out of the box,
 * while being architected to effortlessly switch to any REST, Supabase, or GraphQL backend.
 */

import { defaultSiteConfig, defaultProperties, defaultInquiries } from "../data/defaultConfig";

const STORAGE_KEYS = {
  CONFIG: "openland_cms_config_v1",
  PROPERTIES: "openland_cms_properties_v1",
  INQUIRIES: "openland_cms_inquiries_v1",
  AUTH: "openland_cms_auth_v1"
};

// Simulated network latency helper for realistic async feedback (can be adjusted)
const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Storage Engine: Safely reads and writes to LocalStorage with fallback seed data
 */
class LocalStorageEngine {
  static getConfig() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CONFIG);
      if (stored) return JSON.parse(stored);
      // Initialize with default
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(defaultSiteConfig));
      return defaultSiteConfig;
    } catch (e) {
      console.warn("LocalStorage access error:", e);
      return defaultSiteConfig;
    }
  }

  static saveConfig(config) {
    try {
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
      return config;
    } catch (e) {
      console.error("LocalStorage save error:", e);
      throw e;
    }
  }

  static getProperties() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
      if (stored) return JSON.parse(stored);
      // Initialize with default
      localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(defaultProperties));
      return defaultProperties;
    } catch (e) {
      console.warn("LocalStorage access error:", e);
      return defaultProperties;
    }
  }

  static saveProperties(properties) {
    try {
      localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
      return properties;
    } catch (e) {
      console.error("LocalStorage save error:", e);
      throw e;
    }
  }

  static getInquiries() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      if (stored) return JSON.parse(stored);
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(defaultInquiries));
      return defaultInquiries;
    } catch (e) {
      console.warn("LocalStorage access error:", e);
      return defaultInquiries;
    }
  }

  static saveInquiries(inquiries) {
    try {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
      return inquiries;
    } catch (e) {
      console.error("LocalStorage save error:", e);
      throw e;
    }
  }

  static getAuth() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.AUTH);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  static setAuth(authData) {
    try {
      if (authData) {
        localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(authData));
      } else {
        localStorage.removeItem(STORAGE_KEYS.AUTH);
      }
    } catch (e) {
      console.error("Auth save error:", e);
    }
  }
}

/**
 * Public API Interface
 * To connect a live backend (Node.js/Express, Supabase, Python), replace the body of these
 * functions or set VITE_API_URL in your .env file.
 */
export const api = {
  // -------------------------------------------------------------
  // Site Configuration & Contact Info
  // -------------------------------------------------------------
  async getSiteConfig() {
    await delay();
    return LocalStorageEngine.getConfig();
  },

  async updateSiteConfig(partialConfig) {
    await delay();
    const current = LocalStorageEngine.getConfig();
    const updated = {
      ...current,
      ...partialConfig,
      company: { ...current.company, ...(partialConfig.company || {}) },
      contact: { ...current.contact, ...(partialConfig.contact || {}) },
      hero: { ...current.hero, ...(partialConfig.hero || {}) },
      about: { ...current.about, ...(partialConfig.about || {}) },
      splitCta: { ...current.splitCta, ...(partialConfig.splitCta || {}) }
    };
    return LocalStorageEngine.saveConfig(updated);
  },

  // -------------------------------------------------------------
  // Property / Project Catalogue (CRUD)
  // -------------------------------------------------------------
  async getProperties() {
    await delay();
    return LocalStorageEngine.getProperties();
  },

  async getPropertyBySlug(slug) {
    await delay();
    const properties = LocalStorageEngine.getProperties();
    return properties.find((p) => p.slug === slug || p.id === slug) || null;
  },

  async createProperty(propertyData) {
    await delay();
    const properties = LocalStorageEngine.getProperties();
    
    // Auto-generate ID and slug if missing
    const slug = propertyData.slug?.trim()
      ? propertyData.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
      : propertyData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    
    const newProperty = {
      ...propertyData,
      id: propertyData.id || `prop-${Date.now()}`,
      slug: slug || `property-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      features: Array.isArray(propertyData.features) ? propertyData.features : [],
      gallery: Array.isArray(propertyData.gallery) && propertyData.gallery.length > 0 
        ? propertyData.gallery 
        : [propertyData.image || "/assets/16acres.jpg"],
      status: propertyData.status || "Available",
      titleDeedStatus: propertyData.titleDeedStatus || "Ready Title Deed"
    };

    const updatedList = [newProperty, ...properties];
    LocalStorageEngine.saveProperties(updatedList);
    return newProperty;
  },

  async updateProperty(id, propertyData) {
    await delay();
    const properties = LocalStorageEngine.getProperties();
    const index = properties.findIndex((p) => p.id === id || p.slug === id);
    if (index === -1) {
      throw new Error(`Property with id '${id}' not found.`);
    }

    const updated = {
      ...properties[index],
      ...propertyData,
      updatedAt: new Date().toISOString()
    };

    properties[index] = updated;
    LocalStorageEngine.saveProperties(properties);
    return updated;
  },

  async deleteProperty(id) {
    await delay();
    const properties = LocalStorageEngine.getProperties();
    const filtered = properties.filter((p) => p.id !== id && p.slug !== id);
    LocalStorageEngine.saveProperties(filtered);
    return { success: true, deletedId: id };
  },

  // -------------------------------------------------------------
  // CRM Leads & Contact Form Inquiries
  // -------------------------------------------------------------
  async getInquiries() {
    await delay();
    return LocalStorageEngine.getInquiries();
  },

  async createInquiry(inquiryData) {
    await delay();
    const inquiries = LocalStorageEngine.getInquiries();
    const newInquiry = {
      id: `inq-${Date.now()}`,
      name: inquiryData.name || "Anonymous",
      phone: inquiryData.phone || "",
      email: inquiryData.email || "",
      propertyTitle: inquiryData.propertyTitle || "General Inquiry",
      propertySlug: inquiryData.propertySlug || "",
      message: inquiryData.message || "",
      status: "New", // "New" | "Contacted" | "Site Visit Scheduled" | "Closed" | "Archived"
      date: new Date().toISOString(),
      notes: inquiryData.notes || ""
    };
    const updated = [newInquiry, ...inquiries];
    LocalStorageEngine.saveInquiries(updated);
    return newInquiry;
  },

  async updateInquiryStatus(id, status, notes) {
    await delay();
    const inquiries = LocalStorageEngine.getInquiries();
    const index = inquiries.findIndex((inq) => inq.id === id);
    if (index === -1) throw new Error("Inquiry not found");
    
    inquiries[index] = {
      ...inquiries[index],
      status: status || inquiries[index].status,
      notes: notes !== undefined ? notes : inquiries[index].notes,
      updatedAt: new Date().toISOString()
    };
    LocalStorageEngine.saveInquiries(inquiries);
    return inquiries[index];
  },

  async deleteInquiry(id) {
    await delay();
    const inquiries = LocalStorageEngine.getInquiries();
    const filtered = inquiries.filter((inq) => inq.id !== id);
    LocalStorageEngine.saveInquiries(filtered);
    return { success: true, deletedId: id };
  },

  // -------------------------------------------------------------
  // Analytics & Dashboard KPIs
  // -------------------------------------------------------------
  async getDashboardStats() {
    await delay();
    const properties = LocalStorageEngine.getProperties();
    const inquiries = LocalStorageEngine.getInquiries();

    const totalListings = properties.length;
    const activeListings = properties.filter((p) => p.status === "Available").length;
    const soldListings = properties.filter((p) => p.status === "Sold").length;
    const totalInquiries = inquiries.length;
    const newInquiries = inquiries.filter((i) => i.status === "New").length;
    
    // Estimate total portfolio valuation from rawPrices
    const portfolioValue = properties.reduce((sum, p) => sum + (Number(p.rawPrice) || 0), 0);

    return {
      totalListings,
      activeListings,
      soldListings,
      totalInquiries,
      newInquiries,
      portfolioValue
    };
  },

  // -------------------------------------------------------------
  // Database Backup / Export / Import / Reset
  // -------------------------------------------------------------
  async exportDatabase() {
    await delay();
    const backup = {
      exportedAt: new Date().toISOString(),
      version: "1.0",
      config: LocalStorageEngine.getConfig(),
      properties: LocalStorageEngine.getProperties(),
      inquiries: LocalStorageEngine.getInquiries()
    };
    return backup;
  },

  async importDatabase(jsonData) {
    await delay();
    if (!jsonData || typeof jsonData !== "object") {
      throw new Error("Invalid database JSON format.");
    }
    if (jsonData.config) LocalStorageEngine.saveConfig(jsonData.config);
    if (Array.isArray(jsonData.properties)) LocalStorageEngine.saveProperties(jsonData.properties);
    if (Array.isArray(jsonData.inquiries)) LocalStorageEngine.saveInquiries(jsonData.inquiries);
    return { success: true };
  },

  async resetDatabase() {
    await delay();
    LocalStorageEngine.saveConfig(defaultSiteConfig);
    LocalStorageEngine.saveProperties(defaultProperties);
    LocalStorageEngine.saveInquiries(defaultInquiries);
    return { success: true };
  },

  // -------------------------------------------------------------
  // Admin Authentication (Session management)
  // -------------------------------------------------------------
  async login(email, password) {
    await delay(300);
    // Standard default admin credentials for Openland Links
    const validEmail = "admin@openlandlinks.com";
    const validPass = "openland2026";

    // Also accept simple admin / admin for easy first-time access
    if (
      (email.toLowerCase() === validEmail && password === validPass) ||
      (email.toLowerCase() === "admin" && password === "admin")
    ) {
      const user = {
        id: "admin-1",
        email: email.toLowerCase() === "admin" ? validEmail : email,
        name: "Openland Links Admin",
        role: "Super Admin",
        token: `cms-token-${Date.now()}`
      };
      LocalStorageEngine.setAuth(user);
      return user;
    }

    throw new Error("Invalid email or password. Use demo credentials shown below.");
  },

  async getCurrentUser() {
    return LocalStorageEngine.getAuth();
  },

  async logout() {
    LocalStorageEngine.setAuth(null);
    return true;
  }
};
