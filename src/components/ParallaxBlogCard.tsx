"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxBlogCardProps {
  title: string;
  image: string;
  category: string;
  date: string;
}

export const ParallaxBlogCard = ({ title, image, category, date }: ParallaxBlogCardProps) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-[32px] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,102,255,0.06)] h-full transition-all duration-500"
    >
      {/* Editorial Thumbnail with Parallax */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          style={{ y, willChange: "transform" }}
          className="absolute inset-0 w-full h-[120%] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
        <div className="absolute top-6 left-6">
          <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-blue-600 font-black text-[10px] uppercase tracking-widest">
            {category}
          </span>
        </div>
      </div>

      <div className="p-8">
        <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest block mb-4">{date}</span>
        <h3 className="text-2xl font-black text-gray-900 tracking-tighter italic uppercase leading-tight mb-8 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>

        <div className="flex items-center justify-between border-t border-gray-50 pt-6">
          <button className="text-[11px] font-black uppercase tracking-widest text-gray-400 group-hover:text-blue-600 transition-colors flex items-center gap-2">
            Read Insights
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
