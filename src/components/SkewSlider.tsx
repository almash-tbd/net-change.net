"use client";
import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useVelocity, useSpring, useMotionValue } from "framer-motion";

interface SliderItemProps {
  image: string;
  title: string;
  category: string;
}

const SliderItem = ({ image, title, category }: SliderItemProps) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="shrink-0 w-[480px] aspect-4/5 relative rounded-[40px] overflow-hidden group bg-white border border-gray-100 shadow-[0_20px_50px_-12px_rgba(0,102,255,0.08)]"
    >
      <img 
        src={image} 
        alt={title}
        className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
      />
      
      {/* Conic Border Stroke Animation on Hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none z-10">
        <div className="absolute inset-[-2px] rounded-[42px] bg-conic-from-blue-600 via-cyan-400 to-blue-600 animate-spin-slow blur-[1px]" />
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-gray-900 via-gray-900/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity z-20" />
      
      <div className="absolute bottom-0 left-0 p-12 w-full z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <span className="text-blue-400 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block italic">// {category}</span>
        <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none mb-4">
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

export const SkewSlider = () => {
  const containerRef = useRef(null);
  const { scrollXProgress } = useScroll({ container: containerRef });
  
  // Skew-on-Scroll Logic ($5° tilt during fast scroll)
  const xVelocity = useVelocity(scrollXProgress);
  const skewXRaw = useTransform(xVelocity, [-1, 1], [-15, 15]); // Slightly more than 5 for visual impact
  const skewX = useSpring(skewXRaw, { stiffness: 100, damping: 30 });

  const items = [
    { title: "Neural Cloud Grid", category: "AI Architecture", image: "/images/blog/hero_cloud.webp" },
    { title: "Strategic Security Hub", category: "Cyber Ops", image: "/images/blog/sub_security.webp" },
    { title: "Enterprise Logic Fabric", category: "Big Data", image: "/images/common/data_fabric.webp" },
    { title: "Autonomous Routing", category: "Network", image: "/images/projects/hero_custom_crm.webp" }
  ];

  return (
    <div className="w-full py-10 overflow-hidden">
      <div className="container mx-auto px-6 mb-16 flex flex-col md:flex-row items-end justify-between gap-10">
        <div>
          <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[11px] mb-6 block font-mono">// Velocity Tracked</span>
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter italic uppercase leading-none">
            SKEW-MOTION <br />SUCCESS STORIES
          </h2>
        </div>
        <p className="text-gray-400 font-bold uppercase text-[11px] tracking-widest text-right italic max-w-xs">
          High-performance case studies that react to your scroll velocity.
        </p>
      </div>

      <motion.div 
        ref={containerRef}
        style={{ skewX }}
        className="flex gap-12 px-[10vw] pb-20 cursor-grab active:cursor-grabbing will-change-transform no-scrollbar overflow-x-auto"
      >
        {items.map((item, i) => (
          <SliderItem key={i} {...item} />
        ))}
      </motion.div>
    </div>
  );
};
