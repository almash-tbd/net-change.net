"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { DecipherReveal } from "./DecipherReveal";

export const Hero3DTilt = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // 3D-Tilt Logic ($±3^\circ$ on mouse move)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-300, 300], [3, -3]));
  const rotateY = useSpring(useTransform(x, [-300, 300], [-3, 3]));

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section 
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[90vh] flex items-center pt-40 pb-32 overflow-hidden bg-white"
    >
      {/* SVG Mesh Gradient Background (Stage 2) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
          <defs>
            <linearGradient id="meshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F8FAFC" />
            </linearGradient>
            <pattern id="meshPattern" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#0066FF" strokeWidth="0.1" strokeOpacity="0.1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#meshGrad)" />
          <rect width="100%" height="100%" fill="url(#meshPattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="flex-1 text-center lg:text-left">
            <span className="text-blue-600 font-black uppercase tracking-[0.5em] text-[11px] mb-8 block font-mono animate-pulse">
              // Professional Node v4.1
            </span>
            
            <div className="mb-10">
              <DecipherReveal 
                text="NEXT-GENERATION" 
                className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter italic uppercase leading-[0.85]"
              />
              <DecipherReveal 
                text="DIGITAL RESILIENCE" 
                className="text-6xl md:text-8xl font-black text-blue-600 tracking-tighter italic uppercase leading-[0.85] mt-2"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-xl text-gray-500 font-bold italic mb-12 max-w-2xl leading-relaxed uppercase tracking-wide opacity-80"
            >
              Architecting the unshakeable digital foundations required for sovereign market leadership in the AI era.
            </motion.p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-8">
               <button className="h-16 px-12 bg-blue-600 text-white font-black uppercase tracking-[0.3em] text-[11px] rounded-2xl shadow-2xl shadow-blue-500/30 italic hover:scale-105 transition-transform">
                  Deploy Protocol
               </button>
               <button className="h-16 px-12 border-2 border-gray-100 text-gray-900 font-black uppercase tracking-[0.3em] text-[11px] rounded-2xl italic hover:bg-gray-50 transition-colors">
                  Operational Audit
               </button>
            </div>
          </div>

          {/* 3D-Tilt Asset Container */}
          <motion.div 
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="flex-1 relative w-full max-w-[550px] aspect-square group will-change-transform"
          >
            <div className="absolute inset-0 bg-blue-600/5 rounded-[60px] blur-3xl -z-10 group-hover:bg-blue-600/10 transition-colors" />
            <img 
              src="/images/blog/sub_security.webp"
              alt="Resilience"
              className="w-full h-full object-cover rounded-[60px] shadow-2xl border border-white/50"
            />
            
            {/* Status Overlay */}
            <div className="absolute -bottom-10 -right-10 bg-white/90 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border border-white z-20">
               <div className="flex items-center gap-4 mb-2">
                 <div className="w-3 h-3 rounded-full bg-blue-600 animate-pulse" />
                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active System</span>
               </div>
               <div className="text-4xl font-black text-gray-900 italic">99.99<span className="text-blue-600">%</span></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
import { useMotionValue as useMotionValueOriginal } from "framer-motion";
const useMotionValue = useMotionValueOriginal;
