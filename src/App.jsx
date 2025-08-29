// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

/* Public Layout */
import TopInfoBar from "./components/TopInfoBar/TopInfoBar";
import Navbar from "./components/Navbar/Navbar";
import FooterSection from "./components/Footer/FooterSection";

/* Pages */
import Home from "./pages/home";
import About from "./pages/about";
import Services from "./pages/services";
import Blog from "./pages/Blog/Blog";
import BlogDetail from "./pages/Blog/BlogDetail";
import Contact from "./pages/contact";
import Appointment from "./pages/appointment";
import MyAppointments from "./pages/MyAppointments";

/* Components */
import ServiceDetails from "./components/Services/ServiceDetails";

/* Admin */
import AdminRoute from "./components/AdminRoute";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import DoctorsPage from "./pages/admin/DoctorsPage";

/* Loading Preloader */
import Preloader from "./components/Preloader";

/* 👇 CursorDot əlavə et */
import CursorDot from "./components/CursorDot";

/* Route dəyişəndə yuxarıya qalx */
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppInner() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  /* ---- PRELOADER STATE ---- */
  const [booting, setBooting] = React.useState(true);

  React.useEffect(() => {
    const done = () => setTimeout(() => setBooting(false), 250);
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done);
    return () => window.removeEventListener("load", done);
  }, []);
  /* ------------------------- */

  return (
    <>
      <ScrollToTop />

      {booting && <Preloader />}

      {/* 👇 Bütün səhifələrdə işləsin deyə burada çağırırıq */}
      <CursorDot size={16} color="#4753BF" opacity={0.85} blur={2} />

      {!isAdmin && (
        <>
          <TopInfoBar />
          <Navbar />
        </>
      )}

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:serviceId" element={<ServiceDetails />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/my-appointments" element={<MyAppointments />} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/doctors"
          element={
            <AdminRoute>
              <DoctorsPage />
            </AdminRoute>
          }
        />
      </Routes>

      {!isAdmin && <FooterSection />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  );
}
