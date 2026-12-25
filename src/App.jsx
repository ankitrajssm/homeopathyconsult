import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop, { RouteScrollHandler } from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import HomoeopathyPage from "./pages/HomoeopathyPage";
import TreatmentsPage from "./pages/TreatmentsPage";
import MythsFactsPage from "./pages/MythsFactsPage";
import ContactPage from "./pages/ContactPage";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/homoeopathy" element={<HomoeopathyPage />} />
        <Route path="/treatments" element={<TreatmentsPage />} />
        <Route path="/myths-and-facts" element={<MythsFactsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <RouteScrollHandler />
        <div className="flex min-h-screen flex-col bg-white text-clinic-slate">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
