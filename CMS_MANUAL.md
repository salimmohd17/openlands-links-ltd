# Openland Links Ltd — Admin CMS User & Developer Manual

Welcome to the **Openland Links Ltd Content Management System (CMS)**. This manual provides a complete, step-by-step guide for administrators and developers on how to use, operate, and extend every part of the website and CMS dashboard.

---

## Table of Contents
1. [System Overview & Architecture](#1-system-overview--architecture)
2. [Getting Started & Logging In](#2-getting-started--logging-in)
3. [Managing Contact Info, Phone Numbers, Emails & Locations](#3-managing-contact-info-phone-numbers-emails--locations)
4. [Managing Properties & Land Projects (CRUD)](#4-managing-properties--land-projects-crud)
5. [Customizing the Homepage Hero & Visual Banners](#5-customizing-the-homepage-hero--visual-banners)
6. [CRM Leads & Customer Enquiries Inbox](#6-crm-leads--customer-enquiries-inbox)
7. [Editing About Us & Services Content](#7-editing-about-us--services-content)
8. [Database Portability, Backups & Connecting a Live Backend](#8-database-portability-backups--connecting-a-live-backend)
9. [Developer Reference & Directory Structure](#9-developer-reference--directory-structure)

---

## 1. System Overview & Architecture

The Openland Links application is built with **React 18 + Vite** as a unified, single-app platform. 

### How It Works:
- **Public Website (`/`, `/properties`, `/about`, `/services`, `/contact`):** Fast, modern, responsive frontend for potential buyers to browse parcels, read about title deeds, and submit enquiries.
- **Admin CMS Dashboard (`/admin`):** Protected control room where authorized team members update listings, contact info, hero banners, and respond to incoming leads.
- **Global Reactive Context (`CmsContext.jsx`):** Edits made in the CMS instantly propagate across all public pages without needing a page refresh.
- **Decoupled API Service Layer (`src/services/api.js`):** All data is read and written through standardized async functions. By default, it uses a zero-setup persistent storage engine (`localStorage`), meaning **it is 100% operational immediately**, while being structured so you can link any PostgreSQL / Supabase, Node/Express, or Firebase backend in minutes.

---

## 2. Getting Started & Logging In

### Running the App Locally
Open PowerShell or your terminal in the project directory:
```bash
npm run dev
```
Open your browser at: `http://localhost:5173`

### Accessing the Admin Portal
- Navigate to: `http://localhost:5173/admin`
- Or click the **Admin** link in the top navigation bar or the **CMS Login** link in the website footer.

### Default Administrator Credentials
- **Email:** `admin@openlandlinks.com`
- **Password:** `openland2026`
- *(Shortcut: You can also use `admin` / `admin`, or click the green **"Quick Fill Demo Credentials"** button on the login screen).*

### Logging Out
To securely end your session, click the **"Log out"** button at the bottom of the admin sidebar.

---

## 3. Managing Contact Info, Phone Numbers, Emails & Locations

**Navigation:** In the Admin sidebar, click **"Contact & Locations"** (`/admin/contact`).

This module controls the contact information displayed in the top navbar, website footer, contact page, and property enquiry action buttons.

### What You Can Update:
1. **Phone Numbers & WhatsApp:**
   - **Primary Phone Number:** Displayed in the navbar phone pill and contact cards (e.g., `0700 625 682`).
   - **Secondary Phone:** Optional second line (e.g., `+254 700 625 682`).
   - **WhatsApp Number:** International format without plus or spaces (e.g., `254700625682`).
   - **Default WhatsApp Pre-filled Text:** The template message that opens when a buyer clicks "Enquire on WhatsApp".
2. **Email Addresses:**
   - **Primary Business Email:** (e.g., `Tukolinks@gmail.com`).
   - **Secondary / Support Email:** (e.g., `info@openlandlinks.com`).
3. **Physical Office Location & Google Maps:**
   - **Physical Address:** (e.g., `Palm Beach Hospital Building, Kombani — Kwa Mzee Hamis`).
   - **County & Country:** (e.g., `Kwale County`, `Kenya`).
   - **Google Maps Link:** URL to the Google Maps pin.
   - **Office Operating Hours:** (e.g., `Monday - Saturday: 8:00 AM - 5:30 PM`).
4. **Social Media Profiles:**
   - Facebook page URL and Instagram profile URL.

### Saving & Verifying:
- Click **"Save All Contact Details"**. A green toast notification will appear.
- The sticky **"Live Website Preview"** on the right side of the screen instantly reflects your changes.
- Open the public site (`http://localhost:5173/` or `/contact`) to see the updated contact info.

---

## 4. Managing Properties & Land Projects (CRUD)

**Navigation:** In the Admin sidebar, click **"Properties & Land"** (`/admin/properties`).

### 1. Adding a New Property:
1. Click the green **"+ Add New Property"** button in the top right.
2. The interactive modal opens with 4 guided tabs:
   - **Tab 1: Title & Pricing:**
     - *Property Title:* (e.g., `5-Acre Agricultural Land — Msambweni`).
     - *Price Display:* (e.g., `KSh 350,000 / acre`).
     - *Estimated Numerical Price:* (e.g., `1750000` — used for portfolio total calculations).
     - *Parcel Size:* (e.g., `5 acres`, `50x100 plot`, `1+ acre`).
     - *Property Type:* Select `Land`, `Agricultural Land`, `Residential Plot`, `Commercial Parcel`, or `Beachfront`.
     - *Availability Status:* Select `Available`, `Pending / Under Offer`, or `Sold`.
     - *Badge / Tag:* (e.g., `Featured`, `Investment Pick`, `Hot Deal`).
     - *URL Slug:* Leave blank to auto-generate from the title.
   - **Tab 2: Location & Title Deed:**
     - *Display Location:* (e.g., `Msambweni, Kwale`).
     - *County:* `Kwale`.
     - *Title Deed Status:* Select `Ready Title Deed`, `Freehold Title Deed`, `Leasehold Title`, or `Subdivision In Progress`.
     - *Title Type:* `Freehold` or `Leasehold`.
     - *Google Maps Link:* Directions link for buyers.
   - **Tab 3: Photos & Media:**
     - *Featured Image URL:* Paste an image link or click any of the preset image thumbnails (`/assets/16acres.jpg`, `/assets/southcoast.jpg`, etc.).
     - *Additional Gallery Images:* Add multiple images to build a photo carousel on the property details page.
   - **Tab 4: Description & Features:**
     - *Property Description:* Full write-up describing soil, topography, proximity to amenities, and investment potential.
     - *Key Features & Amenities:* Type an amenity (e.g. `Graded access road`, `Water reachable`, `Fenced`) and click **"Add Feature"** or press Enter.
3. Click **"Save & Publish Property"**. The property is immediately live on `/properties`!

### 2. Editing an Existing Property:
- In the table, find the property and click the **"Edit"** button.
- Modify any fields or change the status from `Available` to `Sold`.
- Click **"Save & Publish Property"**.

### 3. Deleting a Property:
- Click the red trash icon button on the property's row.
- Confirm the prompt to remove the parcel from the catalogue.

---

## 5. Customizing the Homepage Hero & Visual Banners

**Navigation:** In the Admin sidebar, click **"Hero & Homepage"** (`/admin/hero`).

### What You Can Update:
1. **Main Hero Banner Copy:**
   - *Eyebrow Pill Tag:* (e.g., `LAND • PROPERTY • INVESTMENT`).
   - *Main Headline:* (e.g., `Own land.`).
   - *Italicized Highlight Phrase:* (e.g., `Build your future.`).
   - *Subheadline / Pitch:* High-level description shown under the headline.
   - *Primary & Secondary Buttons:* Customize the button labels and links.
2. **Hero Floating Opportunity Card:**
   - Use the **"Select Spotlight Parcel"** dropdown to pick any property from your catalogue. That parcel will automatically be spotlighted in the floating white card on the hero!
3. **Trust Strip Bullet Points:**
   - Update the 4 core value propositions displayed in the green strip beneath the hero (e.g., `Genuine opportunities`, `Prime locations`, `Flexible options`, `Professional guidance`).
4. **Hero Wallpaper Image:**
   - Change the background photo URL or select from one of the preset coastal landscape photos.
   - Preview how the hero banner looks in the live preview box.
5. Click **"Save Homepage & Banner Settings"**.

---

## 6. CRM Leads & Customer Enquiries Inbox

**Navigation:** In the Admin sidebar, click **"Leads & Inquiries"** (`/admin/leads`).

Whenever a customer fills out the contact form on `http://localhost:5173/contact` or clicks "Book Site Visit" on a property details page, the enquiry is captured in this inbox.

### Managing Leads:
- **Pipeline Status Filter:** Filter enquiries by `All`, `New`, `Contacted`, `Site Visit Scheduled`, `Closed`, or `Archived`.
- **Status Dropdown:** Change the status of any lead directly from the dropdown on their card.
- **One-Click Reach Out:**
  - **WhatsApp Button:** Instantly opens WhatsApp Web or mobile app directed to the client's phone number with a personalized greeting:
    > *"Hello [Client Name], thank you for contacting Openland Links Ltd regarding: [Property Title]. How can we assist you?"*
  - **Direct Call Button:** Launches your phone dialer.
  - **Email Button:** Opens your mail client pre-addressed to the client.
- **Follow-up Notes:** Click **"+ Add Note"** on any enquiry to record site visit dates, client budget preferences, or meeting summaries.

---

## 7. Editing About Us & Services Content

**Navigation:** In the Admin sidebar, click **"About & Services"** (`/admin/content`).

### Tab 1: About Us Page & Story
- **Page Header:** Eyebrow, headline, description, and hero photo.
- **Our Story & Brand Quote:** Update the story paragraph and featured quote (e.g., *“Your land. Your investment. Your future.”*).
- **Mission, Vision & Promise:** Edit the core company philosophy statements.
- **Trust Statistics & Numbers:** Update key proof-points shown to buyers (e.g., `100% Verified Plots`, `Guaranteed Title Deed Ready`, `Kombani / Kwale Local Presence`).

### Tab 2: Services Catalogue
- Add, edit, or delete the services displayed on `/services`.
- Each service includes: Title, badge pill (e.g. `Core Service`, `On-the-ground`), icon name, and description.

---

## 8. Database Portability, Backups & Connecting a Live Backend

**Navigation:** In the Admin sidebar, click **"Backend & DB Hub"** (`/admin/database`).

### 1. Backing Up & Migrating Data:
- **Download Database Backup (.JSON):** Generates and downloads a complete JSON snapshot containing all your property listings, site settings, and client inquiries.
- **Import from File (.JSON) or Paste JSON:** Restores or migrates data from any backup file.
- **Reset to Defaults:** Restores the site to its initial factory default content if you ever want to restart cleanly.

### 2. Connecting a Real Database / Backend (PostgreSQL, Supabase, Node.js):
The entire frontend data access is centralized inside:
`src/services/api.js`

To link a real backend:
1. Create your database tables using the ready-to-copy SQL schema provided on the `/admin/database` page.
2. In `src/services/api.js`, update the fetch methods to call your server endpoints (`/api/properties`, `/api/config`, `/api/inquiries`).
3. Set your backend base URL in a `.env` file:
   ```env
   VITE_API_URL=https://api.yourdomain.com
   ```
*No public pages, forms, or admin components need to be rewritten — everything is already wired to standard REST Promise patterns.*

---

## 9. Developer Reference & Directory Structure

```
openlands-links-ltd/
├── src/
│   ├── admin/                         # Admin CMS Module
│   │   ├── admin.css                  # Modern dashboard styling & dark/light theme
│   │   ├── AdminLayout.jsx            # Sidebar navigation, topbar & auth protection
│   │   ├── AdminLogin.jsx             # Admin login screen with demo credentials helper
│   │   └── pages/
│   │       ├── DashboardOverview.jsx  # KPI metrics, quick actions & activity feed
│   │       ├── PropertiesManager.jsx  # Full property CRUD modal manager
│   │       ├── ContactSettings.jsx    # Phone, WhatsApp, email & location editor
│   │       ├── HeroHomeSettings.jsx   # Homepage banner, spotlight & trust editor
│   │       ├── InquiriesManager.jsx   # CRM lead tracker with WhatsApp quick-dial
│   │       ├── ContentManager.jsx     # About story, stats & services manager
│   │       └── DatabaseHub.jsx        # SQL schema, REST API spec & backup exporter
│   ├── context/
│   │   └── CmsContext.jsx             # Global reactive state provider & useCms hook
│   ├── data/
│   │   ├── defaultConfig.js           # Seed data for company, contact, hero & properties
│   │   └── properties.js              # Backward compatibility alias
│   ├── services/
│   │   └── api.js                     # Decoupled REST/Promise API client with persistence
│   ├── components/
│   │   ├── Navbar.jsx                 # Dynamic header with CMS phones & admin link
│   │   ├── Footer.jsx                 # Dynamic footer with CMS address & social links
│   │   ├── PropertyCard.jsx           # Property card with title deed & status badges
│   │   └── Layout.jsx
│   ├── pages/
│   │   ├── Home.jsx                   # Dynamic hero, spotlight card & property grid
│   │   ├── Properties.jsx             # Filterable property catalogue with search
│   │   ├── PropertyDetails.jsx        # Full property view with dynamic WhatsApp enquiry
│   │   ├── Contact.jsx                # Contact channels & direct CMS lead submission
│   │   ├── About.jsx                  # Dynamic story, values & trust statistics
│   │   └── Services.jsx               # Dynamic services list
│   └── App.jsx                        # Route definitions linking public & admin routes
├── package.json
└── vite.config.js
```
