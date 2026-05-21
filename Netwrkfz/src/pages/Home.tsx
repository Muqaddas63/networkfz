import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowUpRight, 
  Code, 
  Palette, 
  ShoppingBag, 
  Cpu, 
  Layers, 
  Clock,
  Zap,
  Lock,
  Search,
  Plus,
  Minus,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  Activity,
  Workflow,
  Check,
  TrendingUp
} from "lucide-react";
import PixelSlideshow from "../components/PixelSlideshow";
import ShutterReveal from "../components/ShutterReveal";

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

export default function Home({ setActiveTab }: HomeProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Methodology Steps (Discovery, Strategy, Design, Development, Testing, Launch)
  const methodologySteps = [
    {
      step: "01",
      title: "Discovery",
      icon: Search,
      frontDesc: "Initial system assessment and project requirements discovery.",
      backDesc: "We perform a thorough audit of your digital ecosystem, analyzing bottlenecks, user flows, and tech architecture options."
    },
    {
      step: "02",
      title: "Strategy",
      icon: Workflow,
      frontDesc: "Formulating technical blueprints and wireframe blueprints.",
      backDesc: "Drafting scalable infrastructure pathways, security configurations, and mapping client sprint milestones."
    },
    {
      step: "03",
      title: "Design",
      icon: Palette,
      frontDesc: "Crafting beautiful luxury Figma design interfaces.",
      backDesc: "High-fidelity mockups built with micro-interactions, responsive grid structures, and typography scales."
    },
    {
      step: "04",
      title: "Development",
      icon: Code,
      frontDesc: "Writing clean React/Next.js/Node.js custom code.",
      backDesc: "Engineered with strict TypeScript formatting, serverless API connections, and perfect semantic structure."
    },
    {
      step: "05",
      title: "Testing",
      icon: Activity,
      frontDesc: "Rigorous unit testing and Core Web Vitals audit.",
      backDesc: "We execute end-to-end regression testing, stress loading, mobile responsiveness reviews, and Lighthouse diagnostics."
    },
    {
      step: "06",
      title: "Launch",
      icon: Cpu,
      frontDesc: "Safe CDN deployment & serverless activation.",
      backDesc: "Zero-downtime server setups, domain transfers, and analytics monitoring dashboards configuration."
    }
  ];

  // What We Excel At - marquee arrays
  const excelRow1 = [
    { name: "Web Development", desc: "React & NextJS", icon: Code, color: "text-[#3b82f6]" },
    { name: "UI/UX Design", desc: "Syne Typography", icon: Palette, color: "text-[#ec4899]" },
    { name: "SaaS Platforms", desc: "Cloud Architecture", icon: Cpu, color: "text-[#10b981]" },
    { name: "E-Commerce", desc: "Headless Checkouts", icon: ShoppingBag, color: "text-[#f59e0b]" },
    { name: "Mobile Apps", desc: "React Native Systems", icon: Layers, color: "text-[#8b5cf6]" }
  ];

  const excelRow2 = [
    { name: "AI Integrations", desc: "Automated LLMs", icon: Cpu, color: "text-[#ef4444]" },
    { name: "Automation", desc: "API Scripting Pipelines", icon: Workflow, color: "text-[#06b6d4]" },
    { name: "SEO Optimization", desc: "Core Web Vitals Boost", icon: TrendingUp, color: "text-[#ec4899]" },
    { name: "Performance Boosts", desc: "Perfect Lighthouse Scores", icon: Zap, color: "text-[#10b981]" },
    { name: "Security Layers", desc: "WAF & OWASP Audits", icon: Lock, color: "text-[#6366f1]" }
  ];

  // Core premium services
  const coreServices = [
    {
      title: "Fast Delivery",
      desc: "Agile dev loops and automated pipelines ensure your enterprise software launches on time.",
      icon: Clock,
      color: "text-amber-500",
      glow: "rgba(245,158,11,0.2)"
    },
    {
      title: "Performance",
      desc: "Perfect performance optimization, statically generated pages, and optimized asset Delivery.",
      icon: Zap,
      color: "text-emerald-500",
      glow: "rgba(16,185,129,0.2)"
    },
    {
      title: "Security",
      desc: "Equipped with secure API keys, SSL protocols, firewalls, and protection against DDOS attacks.",
      icon: Lock,
      color: "text-red-500",
      glow: "rgba(239,68,68,0.2)"
    },
    {
      title: "Optimization",
      desc: "Lighthouse audit compliance, schema markups, semantic coding, and next-gen compression.",
      icon: Activity,
      color: "text-purple-500",
      glow: "rgba(139,92,246,0.2)"
    },
    {
      title: "Scalability",
      desc: "Engineered on AWS microservices and flexible serverless nodes that expand dynamically with load.",
      icon: Layers,
      color: "text-blue-500",
      glow: "rgba(59,130,246,0.2)"
    }
  ];

  // Featured Projects
  const projects = [
    {
      title: "Aetheris DeFi Platform",
      category: "Web3 / Frontend Engine",
      desc: "A luxury fintech ecosystem featuring responsive charts, instant token swaps, and optimized cloud rendering.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      link: "contact"
    },
    {
      title: "Novaluxe Retail Hub",
      category: "Headless Commerce",
      desc: "Minimal high-fashion ecommerce portal featuring stripe webhooks, search filtering, and load times under 1 second.",
      image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
      link: "contact"
    },
    {
      title: "Zenith Analytics Core",
      category: "Enterprise SaaS System",
      desc: "Data-heavy client portal showcasing dynamic interactive data sets, pdf log downloads, and multi-tenant structures.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      link: "contact"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Victoria Sterling",
      role: "CTO, Novatech Global",
      quote: "NetworkFZ delivered a web architecture that surpassed our visual and performance expectations. Our load times dropped by 64%, and client feedback has been outstanding.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Marcus Kaelen",
      role: "Founder, Zenith Capital",
      quote: "The visual aesthetic is pure luxury. From the custom pixel transitions to the 3D-feeling interactive canvas, they gave our financial portal a truly premium edge.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Elena Vance",
      role: "VP of Product, Aetheris",
      quote: "Working with NetworkFZ felt like working with a high-end specialized design lab. They take performance and aesthetics equally seriously.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80"
    }
  ];

  const techStack = [
    { name: "React", glow: "hover:shadow-[0_0_20px_#ff7b2c]", color: "text-[#61dafb]" },
    { name: "Next.js", glow: "hover:shadow-[0_0_20px_#ffffff]", color: "text-white" },
    { name: "TypeScript", glow: "hover:shadow-[0_0_20px_#3178c6]", color: "text-[#3178c6]" },
    { name: "Node.js", glow: "hover:shadow-[0_0_20px_#339933]", color: "text-[#339933]" },
    { name: "Tailwind CSS", glow: "hover:shadow-[0_0_20px_#38bdf8]", color: "text-[#38bdf8]" },
    { name: "Framer Motion", glow: "hover:shadow-[0_0_20px_#ff0055]", color: "text-[#ff0055]" },
    { name: "Firebase", glow: "hover:shadow-[0_0_20px_#ffca28]", color: "text-[#ffca28]" },
    { name: "MongoDB", glow: "hover:shadow-[0_0_20px_#47a248]", color: "text-[#47a248]" },
    { name: "Figma", glow: "hover:shadow-[0_0_20px_#a259ff]", color: "text-[#a259ff]" },
    { name: "AWS", glow: "hover:shadow-[0_0_20px_#ff9900]", color: "text-[#ff9900]" }
  ];

  const faqs = [
    {
      q: "How Much Do Your Development Services Cost?",
      a: "Because each project is custom-designed and engineered to fit your specific technical goals, we provide customized project proposals. Our baseline engagements usually start with comprehensive planning, design, and full-scale development. Contact us for a precise quote."
    },
    {
      q: "What Is The Average Timeline For A Website Launch?",
      a: "A high-end corporate website or SaaS dashboard typically takes between 4 to 8 weeks. This covers thorough requirements discovery, custom design iterations, rigorous engineering, testing audits, and full cloud deployment setups."
    },
    {
      q: "Do You Provide Post-Launch Maintenance And Support?",
      a: "Yes, we provide premium retainer SLAs containing server monitoring, system health checks, database backups, React package updates, and quick revisions. We ensure your application continues to run flawlessly."
    },
    {
      q: "Can We Scale The Website System Later?",
      a: "Absolutely. We engineer websites using modular component structures and cloud APIs so that scaling database operations or adding massive new modules is straightforward and seamless."
    },
    {
      q: "How Do You Handle Search Engine Optimization (SEO)?",
      a: "Every line of code is optimized for Core Web Vitals. We implement modern semantic HTML structures, structured JSON-LD schema markups, fast page routing, automated metadata tags, and optimized image compression to rank at the top."
    }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-[#050505] text-zinc-100">
      
      {/* Hero Slideshow Section */}
      <section className="relative w-full overflow-hidden">
        <PixelSlideshow 
          onStartProject={() => handleNavClick("contact")}
          onExploreServices={() => handleNavClick("services")}
        />
      </section>

      {/* 2. WHO WE ARE SECTION */}
      <section className="py-32 px-4 md:px-8 relative max-w-7xl mx-auto border-t border-zinc-900/50">
        <ShutterReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
                <Sparkles className="h-3 w-3" />
                Who We Are
              </div>
              
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-extrabold text-white leading-tight">
                We Engineer Digital Experiences For Industry Leaders
              </h2>
              
              <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
                NetworkFZ is an elite digital team focused on the intersection of stunning interactive visuals and premium software systems. We do not build generic templates; we build optimized, scalable, secure, and luxury-grade systems.
              </p>
              
              <p className="text-xs sm:text-sm text-zinc-500 font-light leading-relaxed">
                From headless commerce setups using custom API integrations to highly responsive web platforms operating on global CDNs, we provide end-to-end engineering that propels businesses forward.
              </p>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                {[
                  { value: "240+", label: "Projects Launched" },
                  { value: "99.98%", label: "System Uptime SLA" },
                  { value: "18+", label: "Elite Engineers" },
                  { value: "100%", label: "Tailored Code" }
                ].map((stat, idx) => (
                  <div key={idx} className="glass-panel p-4 rounded-xl border border-luxury-orange/15 hover:border-luxury-orange/45 transition-colors">
                    <div className="font-display font-bold text-xl md:text-2xl text-white text-glow-orange">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: visual layout */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="w-full max-w-md aspect-[4/5] rounded-2xl border border-luxury-orange/15 overflow-hidden relative group shadow-2xl">
                <img 
                  src="/images/who-we-are.jpg" 
                  alt="NetworkFZ Premium Creative Workspace Layout"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40 opacity-90 z-1" />
                <div className="absolute bottom-6 left-6 right-6 z-10 glass-panel p-4 rounded-xl border border-luxury-orange/20 text-left">
                  <div className="font-mono text-[9px] text-luxury-orange uppercase tracking-widest mb-1 font-semibold">Dubai Silicon Oasis (HQ)</div>
                  <div className="text-xs text-white uppercase font-display font-bold">Luxury Engineering Lab</div>
                </div>
              </div>
            </div>

          </div>
        </ShutterReveal>
      </section>

      {/* 3. METHODOLOGY SECTION */}
      <section className="py-32 px-4 md:px-8 bg-zinc-950/30 border-y border-zinc-900/50 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-luxury-glow/30 blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
              Methodology
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
              Our Deployment Pipeline
            </h2>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              Hover over each step to reveal the technical logic and requirements under our development architecture.
            </p>
          </div>

          {/* Flip Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {methodologySteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ShutterReveal key={idx} delay={idx * 0.05} className="h-64">
                  <div className="group w-full h-full perspective-1000">
                    <div className="relative w-full h-full transition-transform duration-700 transform preserve-3d group-hover:rotate-y-180 cursor-pointer">
                      
                      {/* CARD FRONT SIDE */}
                      <div className="absolute inset-0 w-full h-full rounded-2xl border border-luxury-orange/15 bg-zinc-950/80 p-6 flex flex-col justify-between backface-hidden shadow-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-luxury-orange tracking-widest font-bold">
                            Step {item.step}
                          </span>
                          <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-luxury-orange">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>

                        <div>
                          <h3 className="font-display font-bold text-sm tracking-wider text-white mb-2">
                            {item.title}
                          </h3>
                          <p className="text-xs text-zinc-400 font-light leading-relaxed">
                            {item.frontDesc}
                          </p>
                        </div>

                        <div className="text-[10px] font-mono text-zinc-500 text-left">
                          Hover to Reveal Details
                        </div>
                      </div>

                      {/* CARD BACK SIDE */}
                      <div className="absolute inset-0 w-full h-full rounded-2xl border border-luxury-orange/30 bg-zinc-900 p-6 flex flex-col justify-between rotate-y-180 backface-hidden shadow-2xl glow-orange">
                        <div>
                          <div className="flex items-center gap-2 mb-4">
                            <span className="h-2 w-2 rounded-full bg-luxury-orange animate-pulse" />
                            <span className="font-mono text-[10px] text-luxury-orange uppercase tracking-widest font-bold">
                              {item.title} Strategy
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 font-light leading-relaxed">
                            {item.backDesc}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 text-[10px] font-mono text-white">
                          <Check className="h-4.5 w-4.5 text-luxury-orange" />
                          <span>ISO Compliant Stages</span>
                        </div>
                      </div>

                    </div>
                  </div>
                </ShutterReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE EXCEL AT */}
      <section className="py-32 overflow-hidden bg-zinc-950/60 border-b border-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
            Capabilities
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            What We Excel At
          </h2>
          <p className="text-sm text-zinc-400 font-light max-w-2xl mx-auto">
            Our specialized production flows are engineered using modern technological guidelines and premium UX architectures.
          </p>
        </div>

        {/* Row 1 moving LEFT */}
        <div className="flex w-[200%] gap-6 overflow-hidden mb-6 select-none relative z-10 py-4">
          <div className="flex gap-6 animate-marquee-left shrink-0">
            {[...excelRow1, ...excelRow1, ...excelRow1, ...excelRow1].map((card, i) => {
              const Icon = card.icon;
              return (
                <div 
                  key={i} 
                  className="w-80 rounded-2xl border border-luxury-orange/10 bg-zinc-950/80 p-6 flex items-center gap-4 hover:border-luxury-orange/40 hover:scale-102 transition-all duration-300 shadow-xl"
                >
                  <div className={`p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 ${card.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-display font-extrabold text-xs text-white tracking-widest">
                      {card.name}
                    </h4>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase mt-0.5 block">
                      {card.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Row 2 moving RIGHT */}
        <div className="flex w-[200%] gap-6 overflow-hidden select-none relative z-10 py-4">
          <div className="flex gap-6 animate-marquee-right shrink-0">
            {[...excelRow2, ...excelRow2, ...excelRow2, ...excelRow2].map((card, i) => {
              const Icon = card.icon;
              return (
                <div 
                  key={i} 
                  className="w-80 rounded-2xl border border-luxury-orange/10 bg-zinc-950/80 p-6 flex items-center gap-4 hover:border-luxury-orange/40 hover:scale-102 transition-all duration-300 shadow-xl"
                >
                  <div className={`p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 ${card.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-display font-extrabold text-xs text-white tracking-widest">
                      {card.name}
                    </h4>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase mt-0.5 block">
                      {card.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SERVICES SECTION */}
      <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto border-b border-zinc-900/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading + Stability Audit image */}
          <div className="lg:col-span-5 text-left space-y-8 lg:sticky lg:top-32">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
                Engineering Core
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white leading-tight">
                Premium Core Services
              </h2>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                Invest in highly structured codebase integrations that pass safety benchmarks and perform efficiently under high global traffic load.
              </p>
            </div>

            <div className="rounded-2xl border border-luxury-orange/20 overflow-hidden bg-zinc-950/80 relative shadow-2xl group">
              <img 
                src="/images/stability-audit.jpg" 
                alt="NetworkFZ Stability Audit Core Servers"
                className="w-full aspect-video object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-85 z-1" />
              <div className="p-6 relative z-10 text-left">
                <div className="flex items-center justify-between mb-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-zinc-900/90 border border-emerald-500/30 text-emerald-400 text-[9px] font-mono font-semibold uppercase tracking-widest">
                    Active Monitoring
                  </div>
                  <span className="font-mono text-[9px] text-zinc-500">Ping: 8ms</span>
                </div>
                <h4 className="font-display font-bold text-sm text-white tracking-wider mb-2">
                  Stability Audit Pipeline
                </h4>
                <p className="text-xs text-zinc-400 font-light">
                  Continuous uptime alerts, automated database health verification, and memory leakage prevention logs.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Premium cards with colorful icons */}
          <div className="lg:col-span-7 space-y-6">
            {coreServices.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <ShutterReveal key={idx} delay={idx * 0.05}>
                  <div 
                    className="group rounded-2xl border border-luxury-orange/10 bg-zinc-950/70 p-6 flex flex-col sm:flex-row items-start gap-6 hover:border-luxury-orange/30 hover:-translate-y-1 transition-all duration-300 shadow-xl"
                    style={{ boxShadow: `0 4px 20px -5px ${svc.glow}` }}
                  >
                    <div className={`p-4 rounded-2xl bg-zinc-900 border border-zinc-800 ${svc.color} shrink-0 shadow-inner`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    
                    <div className="text-left space-y-2">
                      <h3 className="font-display font-extrabold text-sm text-white tracking-widest">
                        {svc.title}
                      </h3>
                      <p className="text-xs text-zinc-400 font-light leading-relaxed">
                        {svc.desc}
                      </p>
                      
                      <div className="flex items-center gap-2 pt-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">
                        <Check className="h-3.5 w-3.5 text-luxury-orange" />
                        <span>Verified Capability</span>
                      </div>
                    </div>
                  </div>
                </ShutterReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. FEATURED PROJECTS */}
      <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto border-b border-zinc-900/50">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
            Case Studies
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            Selected Digital Artwork
          </h2>
          <p className="text-sm text-zinc-400 font-light leading-relaxed">
            Take a look at some of the premium systems we have recently conceptualized and engineered for our industry partners.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <ShutterReveal key={idx} delay={idx * 0.1}>
              <div className="group rounded-2xl border border-luxury-orange/10 bg-zinc-950/80 overflow-hidden flex flex-col justify-between h-full transition-all duration-400 hover:border-luxury-orange/30 hover:shadow-[0_8px_40px_rgba(255,123,44,0.15)] relative">
                
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={proj.image} 
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent opacity-80" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between text-left">
                  <div className="space-y-3">
                    <span className="font-mono text-[9px] tracking-widest text-luxury-orange uppercase font-bold block">
                      {proj.category}
                    </span>
                    <h3 className="font-display font-extrabold text-base tracking-wider text-white">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed line-clamp-3">
                      {proj.desc}
                    </p>
                  </div>

                  <div className="pt-6">
                    <button 
                      onClick={() => handleNavClick(proj.link)}
                      className="group/btn inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-luxury-orange transition-colors cursor-pointer font-mono"
                    >
                      Explore Schematics
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

              </div>
            </ShutterReveal>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-32 px-4 md:px-8 bg-zinc-950/40 border-b border-zinc-900/50 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
              Verbal Audits
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
              What Partners Say
            </h2>
          </div>

          <div className="relative min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="glass-panel p-8 md:p-12 rounded-3xl border border-luxury-orange/25 text-center relative shadow-2xl"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 h-12 w-12 rounded-xl bg-zinc-900 border border-luxury-orange/25 flex items-center justify-center text-luxury-orange shadow-lg">
                  <Quote className="h-5 w-5 fill-current" />
                </div>

                <div className="flex items-center justify-center gap-1.5 mb-6 text-luxury-orange">
                  {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm sm:text-base md:text-lg text-zinc-300 font-light leading-relaxed italic mb-8">
                  "{testimonials[activeTestimonial].quote}"
                </p>

                <div className="flex items-center justify-center gap-4">
                  <img 
                    src={testimonials[activeTestimonial].avatar} 
                    alt={testimonials[activeTestimonial].name}
                    className="h-12 w-12 rounded-full border border-luxury-orange/30 object-cover shadow-inner"
                  />
                  <div className="text-left">
                    <h4 className="font-display font-bold text-xs text-white">
                      {testimonials[activeTestimonial].name}
                    </h4>
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider block mt-0.5">
                      {testimonials[activeTestimonial].role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-[-16px] md:left-[-40px]">
              <button
                onClick={() => {
                  setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
                }}
                className="p-3 rounded-full border border-luxury-orange/15 bg-zinc-950/80 text-zinc-400 hover:text-white hover:border-luxury-orange/45 hover:scale-105 transition-all cursor-pointer shadow-lg"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-[-16px] md:right-[-40px]">
              <button
                onClick={() => {
                  setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
                }}
                className="p-3 rounded-full border border-luxury-orange/15 bg-zinc-950/80 text-zinc-400 hover:text-white hover:border-luxury-orange/45 hover:scale-105 transition-all cursor-pointer shadow-lg"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 8. TECH STACK */}
      <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto border-b border-zinc-900/50">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
            Technical Cognition
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            Our Preferred Technology Stack
          </h2>
          <p className="text-sm text-zinc-400 font-light">
            We use stable, high-performance programming languages, tools, and platforms to engineer our client environments.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {techStack.map((tech, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05, y: -4 }}
              className={`rounded-2xl border border-luxury-orange/10 bg-zinc-950/40 p-6 flex flex-col items-center justify-center gap-4 transition-all duration-300 cursor-default select-none ${tech.glow}`}
            >
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-inner">
                <Cpu className={`h-6 w-6 ${tech.color}`} />
              </div>
              <span className="font-mono text-xs font-semibold text-white tracking-widest uppercase">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto rounded-3xl my-12 border border-zinc-900 bg-zinc-950/30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-4 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
              Faq
            </div>
            <h2 className="text-3xl font-display font-extrabold text-white">
              Answers To The Common Inquiries
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
              Find standard details regarding custom software development cycles, billing frameworks, support agreements, and technology migrations.
            </p>
            <div className="p-5 rounded-2xl border border-luxury-orange/15 bg-zinc-900/40 text-left">
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-widest mb-2">
                Have More Questions?
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed mb-4">
                Our support desk is always active. Get a direct consult with our senior technical analysts.
              </p>
              <button
                onClick={() => handleNavClick("contact")}
                className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-luxury-orange hover:text-white uppercase transition-colors cursor-pointer font-mono"
              >
                Discuss A Custom Project
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4 text-left">
            {faqs.map((faq, i) => {
              const isOpen = activeFaq === i;
              return (
                <div
                  key={i}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen 
                      ? "border-luxury-orange/45 bg-zinc-900/20 shadow-[0_0_15px_rgba(255,123,44,0.05)]" 
                      : "border-luxury-orange/10 bg-zinc-950/30 hover:border-luxury-orange/20"
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-xs sm:text-sm tracking-wider text-white">
                      {faq.q}
                    </span>
                    <div className="shrink-0 ml-4 p-1 rounded-md bg-zinc-900/60 text-luxury-orange border border-luxury-orange/20">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </div>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 border-t border-zinc-900/50">
                          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light mt-4">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 10. CTA SECTION */}
      <section className="py-24 px-4 md:px-8 relative overflow-hidden max-w-7xl mx-auto rounded-3xl border border-luxury-orange/20 bg-gradient-to-tr from-zinc-950 to-zinc-900/30 mb-20 text-center shadow-2xl">
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-luxury-orange to-transparent" />
        <div className="absolute inset-0 bg-luxury-glow/10 blur-[130px] pointer-events-none -z-10" />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block mb-4">
            Initiate Engagement
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6 leading-tight">
            Let's Build Something Extraordinary Together
          </h2>
          <p className="text-zinc-400 font-light leading-relaxed mb-10 text-xs sm:text-sm md:text-base max-w-xl mx-auto">
            Ready to secure a competitive digital advantage? Let's connect to plan your new project from conceptual design to successful launch.
          </p>

          <button
            onClick={() => handleNavClick("contact")}
            className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-tr from-luxury-orange to-[#ff9d61] px-10 py-5 text-xs font-bold uppercase tracking-widest text-zinc-950 shadow-2xl transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer font-mono"
          >
            Start Your Project Now
            <ArrowUpRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
