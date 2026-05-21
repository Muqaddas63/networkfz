import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(true);

  // Track mouse coordinates for the custom glow follower
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Pre-loader simulation to add a cinematic entry feel
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const renderActivePage = () => {
    switch (activeTab) {
      case "home":
        return <Home setActiveTab={setActiveTab} />;
      case "about":
        return <About />;
      case "services":
        return <Services setActiveTab={setActiveTab} />;
      case "contact":
        return <Contact />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-zinc-100 flex flex-col justify-between overflow-x-hidden selection:bg-luxury-orange selection:text-zinc-950">
      
      {/* Custom interactive mouse cursor follow glow */}
      <div
        className="cursor-glow hidden md:block"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
        }}
      />

      {/* Preloader Animation */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505]"
          >
            {/* Holographic scanner */}
            <div className="relative flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 border border-luxury-orange/20 shadow-2xl mb-8">
                <svg
                  className="h-8 w-8 text-luxury-orange animate-spin-slow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2v4" />
                  <path d="M12 18v4" />
                  <path d="M4.93 4.93l2.83 2.83" />
                  <path d="M16.24 16.24l2.83 2.83" />
                  <path d="M2 12h4" />
                  <path d="M18 12h4" />
                  <path d="M4.93 19.07l2.83-2.83" />
                  <path d="M16.24 7.76l2.83-2.83" />
                </svg>
              </div>

              {/* Title loader */}
              <h2 className="font-display font-extrabold text-2xl tracking-widest text-white mb-2 text-glow-orange">
                NETWORKFZ
              </h2>
              
              <div className="w-48 h-[1px] bg-zinc-900 relative overflow-hidden rounded">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-y-0 w-2/3 bg-gradient-to-r from-transparent via-luxury-orange to-transparent"
                />
              </div>
              <span className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase mt-4">
                LOADING CORE NETWORKS...
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Layout */}
      {!loading && (
        <div className="flex flex-col min-h-screen justify-between z-10 bg-[#050505]">
          <div>
            <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

            <main className="w-full flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {renderActivePage()}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>

          <Footer setActiveTab={setActiveTab} />
        </div>
      )}
    </div>
  );
}
