import { Routes, Route } from "react-router-dom";
import { CmsProvider } from "./context/CmsContext";
import ScrollToTop from "./components/ScrollToTop";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

// Admin CMS Components
import AdminLayout from "./admin/AdminLayout";
import AdminLogin from "./admin/AdminLogin";
import DashboardOverview from "./admin/pages/DashboardOverview";
import PropertiesManager from "./admin/pages/PropertiesManager";
import ContactSettings from "./admin/pages/ContactSettings";
import HeroHomeSettings from "./admin/pages/HeroHomeSettings";
import InquiriesManager from "./admin/pages/InquiriesManager";
import ContentManager from "./admin/pages/ContentManager";
import DatabaseHub from "./admin/pages/DatabaseHub";

export default function App() {
  return (
    <CmsProvider>
      <ScrollToTop />
      <Routes>
        {/* Public Website Routes */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:slug" element={<PropertyDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Admin Login Route */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin CMS Dashboard Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="properties" element={<PropertiesManager />} />
          <Route path="contact" element={<ContactSettings />} />
          <Route path="hero" element={<HeroHomeSettings />} />
          <Route path="leads" element={<InquiriesManager />} />
          <Route path="content" element={<ContentManager />} />
          <Route path="database" element={<DatabaseHub />} />
        </Route>
      </Routes>
    </CmsProvider>
  );
}
