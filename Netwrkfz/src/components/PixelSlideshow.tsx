import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Code, ShieldCheck, Cpu } from "lucide-react";

interface Slide {
  image: string;
  tag: string;
  headline: string;
  subheading: string;
}

const slides: Slide[] = [
  {
    image: "/images/hero-1.jpg",
    tag: "Cognitive Engineering",
    headline: "Building Next-Generation Digital Experiences",
    subheading: "NetworkFZ engineers custom web platforms, cloud-scalable applications, and immersive digital systems that redefine standards for modern brands."
  },
  {
    image: "/images/hero-2.jpg",
    tag: "High-End Design Lab",
    headline: "Crafting Premium Digital Architectures",
    subheading: "Structured around premium performance, high-fidelity visual design, and clean database integrations that convert audiences."
  },
  {
    image: "/images/hero-3.jpg",
    tag: "Cloud Systems & Core Integrations",
    headline: "Integrating Powerful Enterprise SaaS",
    subheading: "Leverage advanced headless APIs, microservices, and server-side rendering optimized for maximum security."
  }
];

interface PixelSlideshowProps {
  onStartProject: () => void;
  onExploreServices: () => void;
}

export default function PixelSlideshow({ onStartProject, onExploreServices }: PixelSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Preload slides images
  useEffect(() => {
    slides.forEach((slide, index) => {
      const img = new Image();
      img.src = slide.image;
      img.onload = () => {
        imagesRef.current[index] = img;
        if (index === 0) {
          drawPixelFrame(img, 1);
        }
      };
    });
  }, []);

  // Auto transition every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      triggerTransition((currentIndex + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const drawPixelFrame = (img: HTMLImageElement, progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width = canvas.clientWidth;
    const h = canvas.height = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    // Cover scale calculation
    const imgRatio = img.width / img.height;
    const canvasRatio = w / h;
    let dx = 0, dy = 0, dw = w, dh = h;

    if (imgRatio > canvasRatio) {
      dw = h * imgRatio;
      dx = (w - dw) / 2;
    } else {
      dh = w / imgRatio;
      dy = (h - dh) / 2;
    }

    if (progress >= 1) {
      ctx.drawImage(img, dx, dy, dw, dh);
      return;
    }

    // Pixelate transition: from 60px down to 1px
    const maxPixelSize = 64;
    const pixelSize = Math.max(1, Math.round(maxPixelSize * (1 - progress)));

    if (pixelSize <= 1) {
      ctx.drawImage(img, dx, dy, dw, dh);
    } else {
      const offscreen = document.createElement("canvas");
      const offw = Math.max(1, Math.floor(w / pixelSize));
      const offh = Math.max(1, Math.floor(h / pixelSize));
      offscreen.width = offw;
      offscreen.height = offh;
      const offctx = offscreen.getContext("2d");
      if (offctx) {
        offctx.imageSmoothingEnabled = false;
        const scaleX = offw / w;
        const scaleY = offh / h;
        offctx.drawImage(img, dx * scaleX, dy * scaleY, dw * scaleX, dh * scaleY);

        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(offscreen, 0, 0, offw, offh, 0, 0, w, h);
        ctx.imageSmoothingEnabled = true;
      } else {
        ctx.drawImage(img, dx, dy, dw, dh);
      }
    }
  };

  const triggerTransition = (nextIndex: number) => {
    if (animating) return;
    setAnimating(true);

    const startTime = performance.now();
    const duration = 1400; // ms
    const prevImg = imagesRef.current[currentIndex];
    const nextImg = imagesRef.current[nextIndex];

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(1, elapsed / duration);

      // Pixelated morphing slideshow
      if (progress < 0.5) {
        const subProgress = progress * 2;
        if (prevImg) {
          drawPixelFrame(prevImg, 1 - subProgress);
        }
      } else {
        const subProgress = (progress - 0.5) * 2;
        if (nextImg) {
          drawPixelFrame(nextImg, subProgress);
        }
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCurrentIndex(nextIndex);
        setAnimating(false);
        if (nextImg) {
          drawPixelFrame(nextImg, 1);
        }
      }
    };

    requestAnimationFrame(animate);
  };

  useEffect(() => {
    const handleResize = () => {
      const activeImg = imagesRef.current[currentIndex];
      if (activeImg) {
        drawPixelFrame(activeImg, 1);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentIndex]);

  const slide = slides[currentIndex];

  return (
    <div className="relative min-h-[90vh] md:min-h-screen w-full flex items-center justify-center py-20 px-4 md:px-8 overflow-hidden bg-[#050505]">
      {/* Matte black overlays and cinematic ambient glow lighting */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full object-cover opacity-35 mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/95 via-transparent to-[#050505] z-1" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505] z-1" />
        
        {/* Soft orange ambient glow lighting overlays */}
        <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] rounded-full bg-luxury-glow blur-[100px] pointer-events-none z-1" />
        <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] rounded-full bg-luxury-glow/80 blur-[130px] pointer-events-none z-1" />
      </div>

      {/* Floating Glass UI Cards */}
      <div className="absolute inset-0 pointer-events-none z-10 hidden lg:block">
        {/* Floating Card 1 */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-12 rounded-xl glass-panel p-4 flex items-center gap-3 w-64 shadow-2xl border border-luxury-orange/20"
        >
          <div className="p-2 rounded-lg bg-zinc-950/80 text-luxury-orange border border-luxury-orange/30">
            <Code className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">React 19 System</div>
            <div className="text-xs font-semibold text-white font-mono">Next.js App Router</div>
          </div>
        </motion.div>

        {/* Floating Card 2 */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-16 rounded-xl glass-panel p-4 flex items-center gap-3 w-64 shadow-2xl border border-luxury-orange/20"
        >
          <div className="p-2 rounded-lg bg-zinc-950/80 text-luxury-orange border border-luxury-orange/30">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Engine Speed</div>
            <div className="text-xs font-semibold text-white font-mono">99% Core Web Vitals</div>
          </div>
        </motion.div>

        {/* Floating Card 3 */}
        <motion.div
          animate={{ x: [0, 8, 0], y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/3 right-24 rounded-xl glass-panel p-4 flex items-center gap-3 w-64 shadow-2xl border border-luxury-orange/20"
        >
          <div className="p-2 rounded-lg bg-zinc-950/80 text-luxury-orange border border-luxury-orange/30">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Cloud Backend</div>
            <div className="text-xs font-semibold text-white font-mono">AWS Secure API Gateway</div>
          </div>
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
        <div className="lg:col-span-8 flex flex-col items-start">
          {/* Animated Category Tag */}
          <motion.div
            key={`tag-${currentIndex}`}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-luxury-orange/25 text-luxury-orange text-[10px] font-semibold tracking-widest"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-luxury-orange animate-pulse" />
            {slide.tag}
          </motion.div>

          {/* Large Bold Headline in Title Case */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold tracking-tight text-white mb-6 leading-[1.05]">
            <AnimatePresence mode="wait">
              <motion.span
                key={`headline-${currentIndex}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -25 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="block bg-gradient-to-r from-white via-zinc-100 to-luxury-orange bg-clip-text text-transparent"
              >
                {slide.headline}
              </motion.span>
            </AnimatePresence>
          </h1>

          {/* Elegant Animated Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-light max-w-2xl mb-10 leading-relaxed">
            <AnimatePresence mode="wait">
              <motion.span
                key={`sub-${currentIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {slide.subheading}
              </motion.span>
            </AnimatePresence>
          </p>

          {/* Premium Glass CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={onStartProject}
              className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-tr from-luxury-orange to-[#ff9d61] px-8 py-4 text-xs font-semibold uppercase tracking-widest text-zinc-950 shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer font-mono"
            >
              Start Project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            
            <button
              onClick={onExploreServices}
              className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-luxury-orange/20 bg-zinc-950/45 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-zinc-200 shadow-xl transition-all duration-300 hover:bg-zinc-900/50 hover:text-white hover:border-luxury-orange/50 active:scale-95 cursor-pointer font-mono"
            >
              Explore Services
            </button>
          </div>
        </div>

        {/* Slideshow Phase Indicators */}
        <div className="lg:col-span-4 flex lg:flex-col justify-center gap-3 lg:items-end mt-8 lg:mt-0">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => triggerTransition(index)}
              className="group flex items-center gap-3 focus:outline-none cursor-pointer"
            >
              <span className={`text-[10px] font-mono tracking-widest transition-colors duration-300 hidden lg:inline-block ${
                currentIndex === index ? "text-luxury-orange font-bold" : "text-zinc-600 group-hover:text-zinc-400"
              }`}>
                Phase 0{index + 1}
              </span>
              <div className={`h-2 rounded-full transition-all duration-500 ${
                currentIndex === index 
                  ? "w-8 bg-luxury-orange shadow-[0_0_10px_#ff7b2c]" 
                  : "w-2 bg-zinc-800 border border-zinc-700/50 group-hover:bg-zinc-700"
              }`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
