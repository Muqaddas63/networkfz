import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Cpu, 
  Clock, 
  Send, 
  Sparkles,
  MessageSquare,
  ShieldCheck,
  Check
} from "lucide-react";
import ShutterReveal from "../components/ShutterReveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "WEB DEVELOPMENT",
    budget: "$5,000 - $10,000",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          projectType: "WEB DEVELOPMENT",
          budget: "$5,000 - $10,000",
          message: ""
        });
      }, 5000);
    }
  };

  const offices = [
    {
      city: "Dubai (HQ)",
      address: "Boutique Office Suite 12B, Dubai Silicon Oasis, UAE",
      phone: "+971 4 567 8900",
      email: "dxb@networkfz.com"
    },
    {
      city: "London Suite",
      address: "Level 28, The Shard, 32 London Bridge St, London, UK",
      phone: "+44 20 7946 0958",
      email: "ldn@networkfz.com"
    }
  ];

  const socialLinks = [
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      svg: (
        <svg className="h-4 w-4 fill-current text-luxury-orange" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    {
      label: "GitHub",
      href: "https://github.com",
      svg: (
        <svg className="h-4 w-4 fill-current text-luxury-orange" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    }
  ];

  return (
    <div className="w-full bg-[#050505] text-zinc-100">
      
      {/* Page Hero */}
      <section className="relative min-h-[60vh] flex items-center py-20 px-4 md:px-8 border-b border-zinc-900 bg-zinc-950/20 overflow-hidden">
        <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] rounded-full bg-luxury-glow blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
              <Sparkles className="h-3 w-3" />
              Contact Desk
            </div>
            
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white leading-tight">
              Connect With Our Engagement Team
            </h1>
            
            <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
              We design and construct digital workspaces, web dashboards, and corporate presentation systems that establish industry benchmarks for visuals and conversion.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md aspect-[4/3] rounded-2xl border border-luxury-orange/25 overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80" 
                alt="NetworkFZ Office Workspace View" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30 opacity-80" />
            </div>
          </div>

        </div>
      </section>

      {/* Main Grid */}
      <section className="py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 text-left">
            <ShutterReveal>
              <div className="rounded-3xl border border-luxury-orange/15 bg-zinc-950/40 p-8 md:p-10 relative overflow-hidden">
                <div className="absolute inset-0 bg-dot-grid opacity-15"></div>
                
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-10 w-10 rounded-lg bg-zinc-900 border border-luxury-orange/25 flex items-center justify-center text-luxury-orange">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display font-extrabold text-sm text-white tracking-widest">
                      Secure Project Planner
                    </h2>
                    <span className="font-mono text-[9px] text-zinc-500 font-semibold uppercase tracking-widest">Encrypted Input Forms</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-2 font-bold">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-zinc-900 border border-luxury-orange/25 rounded-xl py-3.5 px-4 text-xs font-mono tracking-wider text-white focus:outline-none focus:border-luxury-orange/50 focus:shadow-[0_0_15px_rgba(255,123,44,0.15)] transition-all uppercase"
                        placeholder="E.G. ALEXANDER STERLING"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-2 font-bold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-zinc-900 border border-luxury-orange/25 rounded-xl py-3.5 px-4 text-xs font-mono tracking-wider text-white focus:outline-none focus:border-luxury-orange/50 focus:shadow-[0_0_15px_rgba(255,123,44,0.15)] transition-all"
                        placeholder="E.G. ALEX@ENTERPRISE.COM"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-2 font-bold">
                        Project Capability
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-[#121212] border border-luxury-orange/25 rounded-xl py-3.5 px-4 text-xs font-mono tracking-wider text-zinc-300 focus:outline-none focus:border-luxury-orange/50 transition-all cursor-pointer"
                      >
                        <option value="WEB DEVELOPMENT">WEB DEVELOPMENT</option>
                        <option value="UI/UX DESIGN">UI/UX DESIGN</option>
                        <option value="E-COMMERCE SOLUTION">E-COMMERCE SOLUTION</option>
                        <option value="MOBILE APP DEV">MOBILE APP DEV</option>
                        <option value="CUSTOM SOFTWARE">CUSTOM SOFTWARE</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-2 font-bold">
                        Budget Allocation
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-[#121212] border border-luxury-orange/25 rounded-xl py-3.5 px-4 text-xs font-mono tracking-wider text-zinc-300 focus:outline-none focus:border-luxury-orange/50 transition-all cursor-pointer"
                      >
                        <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                        <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                        <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                        <option value="$50,000+">$50,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-2 font-bold">
                      Detailed Scope Brief *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-zinc-900 border border-luxury-orange/25 rounded-xl py-3.5 px-4 text-xs font-mono tracking-wider text-white focus:outline-none focus:border-luxury-orange/50 focus:shadow-[0_0_15px_rgba(255,123,44,0.15)] transition-all uppercase"
                      placeholder="DESCRIBE DATA ARCHITECTURES, TIMELINES, TARGET AUDIENCES OR REVISIONS..."
                    />
                  </div>

                  <div className="flex items-center gap-3 py-2 text-zinc-500">
                    <ShieldCheck className="h-4.5 w-4.5 text-luxury-orange" />
                    <span className="font-mono text-[9px] tracking-wider uppercase font-semibold">
                      By submitting, you agree to our secure data transfer & NDA policy
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-tr from-luxury-orange to-orange-500 py-4 text-xs font-bold uppercase tracking-widest text-zinc-950 shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-98 cursor-pointer font-mono"
                  >
                    Transmit Specifications
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>

                {/* Submission Success */}
                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#050505]/95 backdrop-blur-md p-8 text-center"
                    >
                      <div className="h-16 w-16 rounded-full bg-zinc-900 border border-green-500/30 flex items-center justify-center text-green-400 mb-6 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                        <Check className="h-8 w-8" />
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-white mb-2 uppercase tracking-widest">
                        Transmission Received
                      </h3>
                      <p className="text-xs text-zinc-400 max-w-sm leading-relaxed mb-6 font-mono">
                        System status: OK. Our technical solutions director will review your brief and schedule a Google Meet consultation within 12 business hours.
                      </p>
                      <button 
                        onClick={() => setSubmitted(false)}
                        className="font-mono text-[10px] text-luxury-orange hover:text-white uppercase tracking-widest"
                      >
                        Close Screen
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </ShutterReveal>
          </div>

          {/* Right Column: Office Details, Live Chat */}
          <div className="lg:col-span-5 flex flex-col gap-8 text-left">
            
            {/* Live Chat Style UI */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl border border-luxury-orange/20 bg-zinc-950/80 p-6 flex flex-col justify-between shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-2xl font-bold"></div>
              
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border border-[#050505] animate-pulse"></span>
                    <div className="h-9 w-9 rounded-full bg-zinc-900 border border-luxury-orange/25 flex items-center justify-center text-luxury-orange">
                      <Cpu className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <div>
                    <span className="font-display font-bold text-xs text-white uppercase tracking-wider block">Support Desk</span>
                    <span className="font-mono text-[9px] text-green-400 uppercase tracking-widest font-bold">System Operational</span>
                  </div>
                </div>
                
                <span className="font-mono text-[9px] text-zinc-500">Ping: 18ms</span>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed font-light mb-4">
                "Our development engineers are currently online. For emergency critical bug reports or immediate migrations, call our hotline."
              </p>

              <div className="flex items-center gap-6 font-mono text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-luxury-orange" />
                  <span>Response: ~12 Min</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-green-500" />
                  <span>Secure Inputs</span>
                </div>
              </div>
            </motion.div>

            {/* Office Locations */}
            <div className="space-y-6">
              {offices.map((office, idx) => (
                <div 
                  key={idx}
                  className="rounded-2xl border border-luxury-orange/10 bg-zinc-950/40 p-6 hover:border-luxury-orange/20 transition-colors"
                >
                  <h3 className="font-display font-bold text-xs tracking-wider text-white mb-4">
                    {office.city}
                  </h3>
                  <div className="space-y-3 font-mono text-[11px] text-zinc-400">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 text-luxury-orange shrink-0" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-luxury-orange shrink-0" />
                      <span>{office.phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 text-luxury-orange shrink-0" />
                      <span>{office.email}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social channels linking */}
            <div className="rounded-2xl border border-luxury-orange/10 bg-zinc-950/40 p-6 flex flex-col gap-4">
              <span className="font-display font-bold text-xs text-white tracking-widest uppercase">
                Digital Repositories & Channels
              </span>
              <div className="flex items-center gap-3">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-luxury-orange/10 bg-zinc-900/60 font-mono text-[10px] text-zinc-400 hover:text-white hover:border-luxury-orange/30 transition-all cursor-pointer"
                  >
                    {social.svg}
                    <span>{social.label.toUpperCase()}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
