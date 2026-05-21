import React, { useState } from "react";
import { Cpu, Send, CheckCircle2, Globe, Shield, Terminal, ArrowUp } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      svg: (
        <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    {
      label: "GitHub",
      href: "https://github.com",
      svg: (
        <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    },
    {
      label: "Instagram",
      href: "https://instagram.com",
      svg: (
        <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    }
  ];

  return (
    <footer className="relative w-full pt-20 pb-8 px-4 md:px-8 border-t border-luxury-orange/20 bg-zinc-950/80 backdrop-blur-xl overflow-hidden">
      {/* Matte black ambient glow background lights */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-luxury-glow/30 blur-[130px] -z-10 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] rounded-full bg-luxury-glow/20 blur-[110px] -z-10 pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Company Profile (Improved) */}
          <div className="md:col-span-4 flex flex-col items-start text-left space-y-6">
            <div 
              onClick={() => handleNavClick("home")} 
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 border border-luxury-orange/25 shadow-md">
                <Cpu className="h-5 w-5 text-luxury-orange" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-wider text-white">
                Network<span className="text-luxury-orange">FZ</span>
              </span>
            </div>
            
            <p className="text-xs font-mono tracking-widest text-zinc-500 uppercase font-semibold">
              Visually Stunning • High Operations
            </p>
            
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              We design and construct digital workspaces, custom web dashboards, and corporate presentation systems that establish industry benchmarks.
            </p>

            {/* Active Status Badge */}
            <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-green-500/25 text-green-400 text-[10px] font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              <span>SLA Live Monitoring Active</span>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="p-3 rounded-xl border border-luxury-orange/10 bg-zinc-900/60 text-zinc-400 hover:text-white hover:border-luxury-orange/40 hover:scale-110 hover:shadow-[0_0_15px_rgba(255,123,44,0.3)] transition-all duration-300 cursor-pointer"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (Improved & Title Case) */}
          <div className="md:col-span-2 md:ml-4 text-left">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-[-6px] left-0 w-8 h-[2px] bg-luxury-orange"></span>
            </h4>
            <ul className="space-y-3.5">
              {[
                { id: "home", label: "Home Base" },
                { id: "about", label: "About Agency" },
                { id: "services", label: "Core Capabilities" },
                { id: "contact", label: "Contact Desk" }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="text-xs font-mono tracking-widest text-zinc-400 hover:text-luxury-orange hover:translate-x-1.5 transition-all duration-300 cursor-pointer text-left uppercase"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (Improved & Title Case) */}
          <div className="md:col-span-3 text-left">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white mb-6 relative inline-block">
              Our Capabilities
              <span className="absolute bottom-[-6px] left-0 w-8 h-[2px] bg-luxury-orange"></span>
            </h4>
            <ul className="space-y-3.5">
              {[
                "Web Development Stack",
                "Luxury UI/UX Prototypes",
                "SaaS & Cloud Platforms",
                "Headless Commerce Stores",
                "AI API Integrations",
                "Mobile App Systems"
              ].map((service, i) => (
                <li key={i}>
                  <button
                    onClick={() => handleNavClick("services")}
                    className="text-xs font-mono tracking-widest text-zinc-400 hover:text-luxury-orange hover:translate-x-1.5 transition-all duration-300 cursor-pointer text-left uppercase"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter Portal (Improved & Title Case) */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white mb-6 relative inline-block">
              Newsletter Portal
              <span className="absolute bottom-[-6px] left-0 w-8 h-[2px] bg-luxury-orange"></span>
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Get modern design audits, tech stack analysis, and system logs directly.
            </p>
            
            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                required
                placeholder="EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-900 border border-luxury-orange/20 rounded-xl py-3 pl-3 pr-10 text-xs font-mono tracking-wider text-white placeholder-zinc-600 focus:outline-none focus:border-luxury-orange/50 focus:shadow-[0_0_15px_rgba(255,123,44,0.15)] transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 p-2 rounded-lg bg-zinc-950 border border-luxury-orange/25 text-luxury-orange hover:bg-luxury-orange hover:text-zinc-950 transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                {subscribed ? <CheckCircle2 className="h-4.5 w-4.5" /> : <Send className="h-4.5 w-4.5" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] text-green-400 mt-2 font-mono">
                SUBSCRIBED SUCCESSFULLY!
              </p>
            )}

            {/* Back to Top Quick Action */}
            <button 
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 hover:text-white transition-colors uppercase pt-2 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5 text-luxury-orange" />
              <span>Back to Top</span>
            </button>
          </div>

        </div>

        {/* Improved Diagnostics Infrastructure Block */}
        <div className="rounded-xl border border-zinc-900 bg-zinc-900/25 p-5 mb-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-zinc-950 text-luxury-orange border border-luxury-orange/15">
              <Globe className="h-4 w-4" />
            </div>
            <div>
              <span className="font-mono text-[9px] text-zinc-500 block uppercase">Server Location</span>
              <span className="text-xs font-mono text-white font-semibold">Vercel Edge Nodes</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-zinc-950 text-luxury-orange border border-luxury-orange/15">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <span className="font-mono text-[9px] text-zinc-500 block uppercase">SSL Protocol</span>
              <span className="text-xs font-mono text-white font-semibold">AES-256 GCM Security</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-zinc-950 text-luxury-orange border border-luxury-orange/15">
              <Terminal className="h-4 w-4" />
            </div>
            <div>
              <span className="font-mono text-[9px] text-zinc-500 block uppercase">Network Latency</span>
              <span className="text-xs font-mono text-white font-semibold">12ms Response Delay</span>
            </div>
          </div>
        </div>

        {/* Thin Divider Line */}
        <div className="relative w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-orange/20 to-transparent my-8"></div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-zinc-500 font-mono tracking-wider">
            © {new Date().getFullYear()} NETWORKFZ. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[10px] text-zinc-500 hover:text-white transition-colors font-mono tracking-wider">
              PRIVACY POLICY
            </a>
            <span className="text-zinc-800">•</span>
            <a href="#" className="text-[10px] text-zinc-500 hover:text-white transition-colors font-mono tracking-wider">
              TERMS OF SERVICE
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
