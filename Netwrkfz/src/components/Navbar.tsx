import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Cpu } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 py-4 md:px-8 bg-transparent">
      <nav className="mx-auto max-w-7xl rounded-2xl glass-panel px-6 py-4 flex items-center justify-between transition-all duration-300 border border-luxury-orange/20 shadow-2xl">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick("home")} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950/80 shadow-md group-hover:scale-105 transition-transform duration-300 border border-luxury-orange/20">
            <Cpu className="h-5 w-5 text-luxury-orange group-hover:rotate-12 transition-transform duration-300" />
            <div className="absolute inset-0 rounded-xl bg-luxury-orange blur-sm opacity-25 -z-10 group-hover:opacity-60 transition-opacity"></div>
          </div>
          <div>
            <span className="font-display font-extrabold text-lg tracking-wider text-white">
              Network<span className="text-luxury-orange">FZ</span>
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3 py-2 text-xs font-mono tracking-widest transition-colors duration-300 cursor-pointer ${
                  isActive ? "text-luxury-orange" : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-luxury-orange shadow-[0_0_10px_#ff7b2c]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Start Project CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => handleNavClick("contact")}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-tr from-zinc-950 to-zinc-900 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-white border border-luxury-orange/30 shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer font-mono"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              Start Project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-luxury-orange to-orange-500 transition-transform duration-500 group-hover:translate-x-0 -z-0"></div>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-[90px] left-4 right-4 z-40 rounded-2xl glass-panel-heavy p-6 shadow-2xl border border-luxury-orange/20"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left py-3 px-4 rounded-xl font-mono text-xs tracking-widest transition-colors ${
                      isActive
                        ? "bg-zinc-900/60 text-luxury-orange border border-luxury-orange/20"
                        : "text-zinc-300 hover:bg-zinc-950/40 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              
              <button
                onClick={() => handleNavClick("contact")}
                className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-luxury-orange to-orange-500 py-3.5 text-xs font-semibold uppercase tracking-widest text-zinc-950 shadow-lg cursor-pointer font-mono"
              >
                Start Project
                <ArrowUpRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
