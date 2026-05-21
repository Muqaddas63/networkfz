import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Check, 
  Plus, 
  Minus,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Shield,
  Zap,
  Globe
} from "lucide-react";
import ShutterReveal from "../components/ShutterReveal";

interface ServicesProps {
  setActiveTab: (tab: string) => void;
}

export default function Services({ setActiveTab }: ServicesProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const serviceTiers = [
    {
      title: "Core Frontend Platform",
      price: "$4,500+",
      desc: "Perfect for modern showcase landing pages and premium branding designs requiring high-end animations.",
      features: [
        "Custom UI/UX Prototypes (Figma)",
        "Framer Motion & GSAP animations",
        "React/Tailwind Codebase",
        "SEO Structured Schema Layouts",
        "1 Month Post-Launch Maintenance",
        "Global CDN Speed Deployments"
      ],
      popular: false
    },
    {
      title: "Enterprise Stack",
      price: "$8,500+",
      desc: "Designed for scaling businesses needing secure databases, dashboard portals, and third-party API syncs.",
      features: [
        "Everything in Core Frontend Platform",
        "Custom Database Integration (SQL/NoSQL)",
        "NextJS App Server-Side Rendering",
        "User Role Authentication & Auth0/Clerk",
        "Internal Admin Dashboard Panel",
        "Advanced Analytics & Stripe Payments",
        "3 Months SLA support retainers"
      ],
      popular: true
    },
    {
      title: "Bespoke Architecture",
      price: "Custom Quote",
      desc: "For heavy SaaS architectures, cross-platform mobile apps, and highly specific machine-level toolsets.",
      features: [
        "Everything in Enterprise Stack",
        "Cross-Platform iOS & Android Apps",
        "Custom Docker & AWS setup pipelines",
        "Complex AI Data Pipeline flows",
        "Unlimited revisions during sprints",
        "24/7 Dedicated Server Monitoring",
        "1 Year Priority SLA retentions"
      ],
      popular: false
    }
  ];

  const comparisonData = [
    { feature: "Visual Polish & 3D Interactive Elements", fz: true, others: false },
    { feature: "Tailored Custom Code (No Template Bloat)", fz: true, others: "Rarely" },
    { feature: "Core Web Vitals Speed Score (95%+)", fz: true, others: "50-70%" },
    { feature: "Direct Senior Developer Slack Access", fz: true, others: false },
    { feature: "OWASP-compliant Secure Cloud Setup", fz: true, others: "Basic hosting" },
    { feature: "Database & Custom System Integration", fz: true, others: "Plugin-heavy" }
  ];

  const serviceFaqs = [
    {
      q: "What Technologies Do You Use?",
      a: "Our core frontend is built using React 19, Next.js, and Tailwind CSS. For backend logic and database hosting, we construct systems in Node.js, Express, PostgreSQL, MongoDB, and AWS serverless clusters."
    },
    {
      q: "Do We Own The Complete Codebase?",
      a: "Absolutely. Once development cycles are completed and finalized, 100% intellectual property ownership is transferred to your organization, including Figma files, Git repositories, and server accounts."
    },
    {
      q: "Can You Redesign Our Existing Legacy Code?",
      a: "Yes. We perform legacy audits to identify bottlenecks and speed-up load times by migrating legacy architectures into modern, lightweight React frameworks."
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Luminous Speed Performances",
      desc: "Every asset is compressed, scripts are deferred, and pages are statically rendered on server nodes to load under 1.2 seconds globally."
    },
    {
      icon: Shield,
      title: "Impregnable Firewall Architecture",
      desc: "We build secure database layers and deploy web application firewalls (WAF) to defend client platforms from security vulnerabilities."
    },
    {
      icon: TrendingUp,
      title: "Conversion Optimized Systems",
      desc: "We align CTA buttons, contact pages, and layout grids with precise eye-tracking and conversion UX theory to convert cold traffic."
    },
    {
      icon: Globe,
      title: "Scalable Microservice Design",
      desc: "We separate frontend layouts from database clusters, making it easy to change databases or add APIs without re-writing logic."
    }
  ];

  return (
    <div className="w-full bg-[#050505] text-zinc-100">
      
      {/* Page Hero */}
      <section className="relative min-h-[60vh] flex items-center py-20 px-4 md:px-8 border-b border-zinc-900 bg-zinc-950/20 overflow-hidden">
        <div className="absolute top-[20%] right-[20%] w-[350px] h-[350px] rounded-full bg-luxury-glow blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-luxury-orange/20 text-luxury-orange text-[10px] font-semibold uppercase tracking-widest font-mono">
              <Sparkles className="h-3 w-3" />
              Capabilities & Tiers
            </div>
            
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white leading-tight">
              Our Technical Capabilities
            </h1>
            
            <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
              We design and construct digital workspaces, web dashboards, and corporate presentation systems that establish industry benchmarks for visuals and conversion.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md aspect-[4/3] rounded-2xl border border-luxury-orange/25 overflow-hidden shadow-2xl relative">
              <img 
                src="/images/services-tech.jpg" 
                alt="NetworkFZ Services Tech Layout Graphic" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30 opacity-80" />
            </div>
          </div>

        </div>
      </section>

      {/* Benefits Overview */}
      <section className="py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block">
            Benefits
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white">
            Why Our Engineering Method Matters
          </h2>
          <p className="text-sm text-zinc-400 font-light leading-relaxed">
            Investing in high-end development means having a secure platform that remains stable as your client base scales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {benefits.map((ben, idx) => {
            const Icon = ben.icon;
            return (
              <ShutterReveal key={idx} delay={idx * 0.05}>
                <div className="group h-full rounded-2xl border border-luxury-orange/10 bg-zinc-950/40 p-6 flex flex-col justify-between hover:border-luxury-orange/30 transition-all">
                  <div>
                    <div className="h-10 w-10 rounded-lg bg-zinc-900 border border-luxury-orange/20 flex items-center justify-center text-luxury-orange group-hover:text-white group-hover:border-luxury-orange/50 mb-6 transition-all">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-xs tracking-wider text-white mb-3">
                      {ben.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed">
                      {ben.desc}
                    </p>
                  </div>
                </div>
              </ShutterReveal>
            );
          })}
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-28 px-4 md:px-8 bg-zinc-950/40 border-y border-zinc-900/50 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block">
              Investment
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
              Transparent Development Matrix
            </h2>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              We align our prices with client expectations. No hidden fees or bloated retainers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
            {serviceTiers.map((tier, idx) => (
              <ShutterReveal key={idx} delay={idx * 0.1}>
                <div className={`h-full rounded-3xl border p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                  tier.popular 
                    ? "border-luxury-orange/45 bg-zinc-900/30 shadow-[0_8px_30px_rgba(255,123,44,0.15)]" 
                    : "border-luxury-orange/10 bg-zinc-950/50 hover:border-luxury-orange/30"
                }`}>
                  {tier.popular && (
                    <div className="absolute top-4 right-4 bg-luxury-orange text-[9px] font-mono tracking-widest text-zinc-950 px-2.5 py-1 rounded-full uppercase font-bold">
                      Recommended
                    </div>
                  )}

                  <div>
                    <h3 className="font-display font-extrabold text-xs tracking-wider text-white mb-2">
                      {tier.title}
                    </h3>
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="font-display font-extrabold text-3xl md:text-4xl text-white">
                        {tier.price}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed mb-8 border-b border-zinc-900/50 pb-6">
                      {tier.desc}
                    </p>

                    <ul className="space-y-4 mb-8">
                      {tier.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="p-0.5 rounded bg-zinc-900 border border-luxury-orange/20 text-luxury-orange shrink-0">
                            <Check className="h-3.5 w-3.5" />
                          </div>
                          <span className="text-xs text-zinc-300 leading-normal font-light">
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab("contact");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`w-full py-4 rounded-xl text-xs font-bold uppercase tracking-widest text-center transition-all duration-300 cursor-pointer font-mono ${
                      tier.popular
                        ? "bg-gradient-to-r from-luxury-orange to-orange-500 text-zinc-950 shadow-lg hover:scale-[1.02]"
                        : "border border-luxury-orange/30 text-zinc-200 hover:bg-zinc-900/40 hover:text-white"
                    }`}
                  >
                    Select Contract System
                  </button>
                </div>
              </ShutterReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-28 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block">
            Metrics Compared
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white">
            How NetworkFZ Shapes Solutions
          </h2>
          <p className="text-sm text-zinc-400 font-light leading-relaxed">
            See the concrete design and speed differences when evaluating our boutique pipeline alongside standard agency templates.
          </p>
        </div>

        <div className="rounded-2xl border border-luxury-orange/15 bg-zinc-950/40 overflow-hidden text-left">
          {/* Header Row */}
          <div className="grid grid-cols-12 gap-4 p-6 border-b border-zinc-900 bg-zinc-900/60 font-display font-bold text-xs uppercase tracking-widest text-white">
            <div className="col-span-6 md:col-span-8">Capability</div>
            <div className="col-span-3 md:col-span-2 text-center text-luxury-orange">NetworkFZ</div>
            <div className="col-span-3 md:col-span-2 text-center text-zinc-600">Standard Dev</div>
          </div>

          {/* Data Rows */}
          {comparisonData.map((row, idx) => (
            <div 
              key={idx}
              className="grid grid-cols-12 gap-4 p-6 border-b border-zinc-900/30 items-center font-mono text-xs text-zinc-200 hover:bg-zinc-900/10 transition-colors"
            >
              <div className="col-span-6 md:col-span-8 font-medium">{row.feature}</div>
              
              <div className="col-span-3 md:col-span-2 flex justify-center text-center">
                {row.fz === true ? (
                  <span className="px-3 py-1 rounded bg-green-950/60 border border-green-500/30 text-green-400 font-bold uppercase text-[9px] tracking-wider">
                    SUPPORTED
                  </span>
                ) : (
                  <span className="text-zinc-400">{row.fz}</span>
                )}
              </div>

              <div className="col-span-3 md:col-span-2 flex justify-center text-center text-zinc-500">
                {row.others === false ? (
                  <span className="px-3 py-1 rounded bg-red-950/60 border border-red-500/30 text-red-400 font-bold uppercase text-[9px] tracking-wider">
                    OMITTED
                  </span>
                ) : (
                  <span className="text-zinc-500">{row.others}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Service FAQs */}
      <section className="py-28 px-4 md:px-8 max-w-7xl mx-auto rounded-3xl my-12 border border-zinc-900 bg-zinc-950/30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block">
              FAQ
            </span>
            <h2 className="text-3xl font-display font-extrabold text-white">
              Technical FAQs
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
              Explore critical structural details covering client code ownership, framework selection, and API database deployment parameters.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {serviceFaqs.map((faq, i) => {
              const isOpen = activeFaq === i;
              return (
                <div
                  key={i}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen 
                      ? "border-luxury-orange/45 bg-zinc-900/20" 
                      : "border-luxury-orange/10 bg-zinc-950/30 hover:border-luxury-orange/20"
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-xs tracking-wider text-white">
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

      {/* CTA Banner */}
      <section className="py-24 px-4 md:px-8 relative overflow-hidden max-w-7xl mx-auto rounded-3xl border border-luxury-orange/20 bg-gradient-to-tr from-zinc-950 to-zinc-900/30 mb-20 text-center shadow-2xl">
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-luxury-orange to-transparent"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block mb-4">
            Commission A System
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6 leading-tight">
            Secure Your Competitive Digital Advantage
          </h2>
          <p className="text-zinc-400 font-light leading-relaxed mb-10 text-xs sm:text-sm md:text-base max-w-xl mx-auto">
            Book a consulting session to audit your web interfaces and design a technical strategy that grows your corporate brand.
          </p>

          <button
            onClick={() => {
              setActiveTab("contact");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-tr from-luxury-orange to-[#ff9d61] px-10 py-5 text-xs font-bold uppercase tracking-widest text-zinc-950 shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer font-mono"
          >
            Initiate Custom Proposal
            <ArrowUpRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </section>

    </div>
  );
}
