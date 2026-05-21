import { ReactNode } from "react";
import { motion } from "framer-motion";

interface ShutterRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function ShutterReveal({ children, className = "", delay = 0 }: ShutterRevealProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Content wrapper with scale and blur animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
        transition={{
          duration: 0.8,
          delay: delay + 0.2,
          ease: [0.16, 1, 0.3, 1] // Custom premium cubic-bezier ease
        }}
      >
        {children}
      </motion.div>

      {/* Futuristic Cinematic Shutter Overlay Panels */}
      {/* Top Shutter (Slides up) */}
      <motion.div
        initial={{ y: 0 }}
        whileInView={{ y: "-100%" }}
        viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
        transition={{
          duration: 0.75,
          delay: delay,
          ease: [0.76, 0, 0.24, 1]
        }}
        className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#080808] to-[#050505] border-b border-luxury-orange/20 z-30 pointer-events-none"
      />

      {/* Bottom Shutter (Slides down) */}
      <motion.div
        initial={{ y: 0 }}
        whileInView={{ y: "100%" }}
        viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
        transition={{
          duration: 0.75,
          delay: delay,
          ease: [0.76, 0, 0.24, 1]
        }}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#080808] to-[#050505] border-t border-luxury-orange/20 z-30 pointer-events-none"
      />

      {/* Shutter Laser/Line Overlay (Glows at split line) */}
      <motion.div
        initial={{ scaleX: 1, opacity: 1 }}
        whileInView={{ scaleX: 0, opacity: 0 }}
        viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
        transition={{
          duration: 0.6,
          delay: delay + 0.1,
          ease: "easeOut"
        }}
        className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-luxury-orange to-transparent shadow-[0_0_10px_#ff7b2c] z-40 pointer-events-none"
      />
    </div>
  );
}
