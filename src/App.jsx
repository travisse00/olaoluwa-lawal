import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Work from "./pages/Work";
import ProjectDetails from "./pages/ProjectDetails";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function RouteMotion({ children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduce ? 0 : -6 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<RouteMotion><Home /></RouteMotion>} />
          <Route path="/about" element={<RouteMotion><About /></RouteMotion>} />
          <Route path="/projects" element={<RouteMotion><Work /></RouteMotion>} />
          <Route path="/projects/:slug" element={<RouteMotion><ProjectDetails /></RouteMotion>} />
          <Route path="/contact" element={<RouteMotion><Contact /></RouteMotion>} />
          <Route path="/work" element={<RouteMotion><Work /></RouteMotion>} />
          <Route path="/work/:slug" element={<RouteMotion><ProjectDetails /></RouteMotion>} />
          <Route path="/services" element={<RouteMotion><NotFound /></RouteMotion>} />
          <Route path="*" element={<RouteMotion><NotFound /></RouteMotion>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
