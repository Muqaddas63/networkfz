import { motion } from "framer-motion";
import { 
  Sparkles, 
  Target, 
  Eye, 
  Award, 
  Globe 
} from "lucide-react";
import ShutterReveal from "../components/ShutterReveal";

export default function About() {
  const stats = [
    { label: "Projects Launched", value: "240+" },
    { label: "Experienced Engineers", value: "18+" },
    { label: "Global Enterprises", value: "85+" },
    { label: "System Uptime SLA", value: "99.98%" }
  ];

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      desc: "To empower modern enterprises with high-fidelity, luxury web platforms that combine pixel-perfect design aesthetics with secure, high-performance database engineering."
    },
    {
      icon: Eye,
      title: "Our Vision",
      desc: "To be the leading global boutique agency for custom corporate digital experiences, pushing the boundaries of web animation, frontend optimization, and secure cloud system logic."
    }
  ];

  const milestones = [
    {
      year: "2021",
      title: "Founding & First Clients",
      desc: "NetworkFZ launched as a specialised 3D visual frontend studio, developing high-conversion websites for select design boutiques."
    },
    {
      year: "2023",
      title: "Enterprise Expansion",
      desc: "Expanded scope to headless CMS, secure CRM systems, and hybrid mobile application development for international brands."
    },
    {
      year: "2025",
      title: "Intelligent Cloud Integration",
      desc: "Introduced advanced AWS serverless scaling and AI-driven content pipelines, servicing major digital agencies globally."
    }
  ];

  const team = [
    {
      name: "Daniel Sterling",
      role: "Founder & Chief Architect",
      bio: "12+ years building enterprise web apps. Expert in React internals, Node.js, and cloud orchestration.",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&h=300&q=80"
    },
    {
      name: "Sabrina Alvarez",
      role: "Head of Experience (UI/UX)",
      bio: "Specialises in luxury interface designs and high-fidelity motion graphics. Formerly at top boutique agencies.",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&h=300&q=80"
    },
    {
      name: "Nathaniel Vance",
      role: "Lead Backend Engineer",
      bio: "Master of database security, microservices architecture, and optimized server routing setups.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80"
    }
  ];

  const achievements = [
    "Voted Top Web Engineering Studio In UAE",
    "Recognized For Outstanding Core Web Vitals Optimization",
    "98%+ Client Retention and Satisfaction Score Over 4 Years",
    "Deployed Robust Backend Pipelines Serving 1M+ Monthly Active Operational Data"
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
              Discover NetworkFZ
            </div>
            
            <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white leading-tight">
              Architecting The Future Of The Web
            </h1>
            
            <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
              We design and construct digital workspaces, web dashboards, and corporate presentation systems that establish industry benchmarks for visuals and conversion.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md aspect-[4/3] rounded-2xl border border-luxury-orange/25 overflow-hidden shadow-2xl relative">
              <img 
                src="/images/about-workspace.jpg" 
                alt="NetworkFZ Luxury Workplace Studio Workspace Layout" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30 opacity-80" />
            </div>
          </div>

        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-12 border-b border-zinc-900/50 bg-zinc-950/70">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="text-center"
            >
              <div className="font-display font-extrabold text-3xl md:text-5xl text-white text-glow-orange mb-2">
                {stat.value}
              </div>
              <div className="font-mono text-[9px] md:text-[10px] text-zinc-500 tracking-widest uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Narrative */}
      <section className="py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <ShutterReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
            
            <div className="lg:col-span-7 text-left space-y-6">
              <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block">
                The Narrative
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white">
                How We Started
              </h2>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                Our founders realized standard corporate websites lacked either visual luxury or technical performance. They were either beautiful but bloated, or fast but aesthetically uninspired.
              </p>
              <p className="text-xs sm:text-sm text-zinc-500 font-light leading-relaxed">
                NetworkFZ was launched in Dubai to bridge this exact gap. By assembling a hybrid team of visual developers, veteran software engineers, and user experience specialists, we offer cohesive platforms engineered to impress and convert.
              </p>
              <div className="flex gap-4 items-center pt-2">
                <div className="h-10 w-10 rounded-lg bg-zinc-900 border border-luxury-orange/20 flex items-center justify-center text-luxury-orange shrink-0">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-zinc-500 block">Headquarter Location</span>
                  <span className="font-display font-bold text-xs text-white uppercase">Dubai Silicon Oasis, UAE</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex justify-center">
              <div className="w-full max-w-md rounded-2xl border border-luxury-orange/15 bg-zinc-950 p-6 shadow-2xl text-left">
                <div className="flex justify-between items-center border-b border-zinc-900 pb-4 mb-4">
                  <span className="font-mono text-[10px] text-zinc-500">System.log</span>
                  <span className="h-2 w-2 rounded-full bg-green-500 font-bold"></span>
                </div>
                
                <div className="font-mono text-xs text-zinc-300 space-y-2">
                  <p className="text-luxury-orange">&gt; initialising networkfz.core.srv</p>
                  <p>&gt; load status: SUCCESS (348 modules)</p>
                  <p>&gt; bundle analyzer: 12.4kb total footprint</p>
                  <p>&gt; cloud assets active: Vercel Edge Cache</p>
                </div>

                <div className="h-1.5 w-full bg-zinc-900 rounded overflow-hidden mt-6">
                  <motion.div 
                    animate={{ width: ["0%", "100%"] }} 
                    transition={{ duration: 4, repeat: Infinity }}
                    className="h-full bg-luxury-orange"
                  />
                </div>
              </div>
            </div>

          </div>
        </ShutterReveal>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <ShutterReveal key={idx} delay={idx * 0.1}>
                <div className="group h-full rounded-2xl border border-luxury-orange/10 bg-zinc-950/40 p-8 flex flex-col items-start text-left hover:border-luxury-orange/30 hover:shadow-[0_8px_30px_rgba(255,123,44,0.15)] transition-all">
                  <div className="h-12 w-12 rounded-xl bg-zinc-900 border border-luxury-orange/20 flex items-center justify-center text-luxury-orange group-hover:text-white group-hover:border-luxury-orange/50 mb-6 transition-all">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-extrabold text-sm tracking-wider text-white">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </ShutterReveal>
            );
          })}
        </div>
      </section>

      {/* Milestones / History */}
      <section className="py-28 px-4 md:px-8 bg-zinc-950/40 border-y border-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block">
              Journey
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
              Milestone Timeline
            </h2>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              Explore the critical inflection points that shaped our evolution as a premier engineering agency.
            </p>
          </div>

          <div className="relative border-l border-zinc-900 pl-6 md:pl-10 space-y-12 max-w-4xl mx-auto text-left">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute left-[-31px] md:left-[-45px] top-1.5 h-4.5 w-4.5 rounded-full bg-[#050505] border-2 border-luxury-orange group-hover:bg-luxury-orange transition-colors shadow-lg" />
                
                <div className="space-y-2">
                  <span className="font-mono text-2xl font-extrabold text-luxury-orange block">
                    {milestone.year}
                  </span>
                  <h3 className="font-display font-bold text-sm tracking-widest text-white">
                    {milestone.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                    {milestone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block">
            Leadership
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            Meet The Technical Directors
          </h2>
          <p className="text-sm text-zinc-400 font-light leading-relaxed">
            Our directors unite world-class design systems with high-end cloud security logic to direct elite outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <ShutterReveal key={idx} delay={idx * 0.08}>
              <div className="group rounded-2xl border border-luxury-orange/10 bg-zinc-950/50 overflow-hidden flex flex-col justify-between h-full transition-all duration-300 hover:border-luxury-orange/30 hover:shadow-[0_8px_30px_rgba(255,123,44,0.15)]">
                
                <div className="relative aspect-square overflow-hidden bg-zinc-950">
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-102 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-85" />
                </div>

                <div className="p-6 text-left space-y-2">
                  <span className="font-mono text-[9px] tracking-widest text-luxury-orange uppercase font-bold block">
                    {member.role}
                  </span>
                  <h3 className="font-display font-bold text-sm tracking-wider text-white">
                    {member.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {member.bio}
                  </p>
                </div>

              </div>
            </ShutterReveal>
          ))}
        </div>
      </section>

      {/* Accreditation */}
      <section className="py-28 px-4 md:px-8 bg-zinc-950/40 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 text-left space-y-4">
            <span className="text-xs font-mono tracking-widest text-luxury-orange uppercase font-bold block">
              Accreditation
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white">
              Our Deployed Reputation
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
              NetworkFZ maintains rigorous engineering codes of quality. Our achievements reflect long-standing corporate alignments.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4 text-left">
            {achievements.map((ach, i) => (
              <div 
                key={i}
                className="flex items-center gap-4 p-5 rounded-xl border border-luxury-orange/10 bg-zinc-900/40 hover:border-luxury-orange/30 transition-colors"
              >
                <div className="p-1 rounded bg-zinc-950 text-luxury-orange border border-luxury-orange/20">
                  <Award className="h-4.5 w-4.5" />
                </div>
                <span className="font-mono text-[10px] text-white tracking-wider uppercase font-semibold">
                  {ach}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
