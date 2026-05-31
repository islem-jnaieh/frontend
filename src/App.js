import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

import Home from "./pages/Home";
import Clients from "./pages/Clients";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Devis from "./pages/Devis";
import About from "./pages/About";
import Login from "./pages/Login";
import InterventionsPro from "./pages/InterventionsPro";
import CalendarPage from "./pages/CalendarPage";

import AdminDashboard from "./pages/AdminDashboard";
import AdminDevis from "./pages/admin/devis";
import AdminClients from "./pages/admin/clients";

import "./App.css";

function AppLayout() {
  const location = useLocation();

  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {/* NAVBAR (sauf admin) */}
      {!isAdmin && <Navbar />}

      {/* ROUTES */}
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/devis" element={<Devis />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/interventions/pro" element={<InterventionsPro />} />
        <Route path="/admin/calendar" element={<CalendarPage />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/devis" element={<AdminDevis />} />
        <Route path="/admin/clients" element={<AdminClients />} />
      </Routes>

      {/* FOOTER (sauf admin) */}
      {!isAdmin && <Footer />}

      {/* 🤖 CHATBOT GLOBAL (sauf admin) */}
      {!isAdmin && <Chatbot />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}