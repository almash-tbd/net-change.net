"use client";
import React from "react";
import { motion } from "framer-motion";

interface SuccessCardProps {
  title: string;
  category: string;
  image: string;
  index: number;
}

export const SuccessCard = ({ title, category, image, index }: SuccessCardProps) => {
  return (
    <motion.div
      initial={{ rotateX: 10, opacity: 0, scale: 0.95 }}
      whileInView={{ rotateX: 0, opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        type: "spring",
        damping: 15,
        stiffness: 100
      }}
      className="group relative h-[450px] w-full rounded-[40px] overflow-hidden bg-white shadow-xl shadow-blue-500/5 preserve-3d"
      style={{ willChange: "transform, opacity" }}
    >
      {/* Conic Gradient Border Active on Hover */}
      <div className="absolute inset-0 p-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 overflow-hidden rounded-[40px]">
        <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#0066FF,#00EDFF,#0066FF)] animate-[spin_3s_linear_infinite]" />
      </div>

      <div className="relative h-full w-full bg-white rounded-[38px] overflow-hidden z-10">
        <div className="absolute inset-0">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-10 transform transition-transform duration-500 group-hover:-translate-y-5">
          <span className="text-blue-400 font-black uppercase tracking-[0.2em] text-[10px] mb-3 block italic tracking-tight">
            // {category}
          </span>
          <h3 className="text-2xl font-black text-white tracking-tighter italic uppercase leading-tight">
            {title}
          </h3>

          <div className="h-0 group-hover:h-12 overflow-hidden transition-all duration-500 mt-4 opacity-0 group-hover:opacity-100">
            <button className="text-white text-[11px] font-black uppercase tracking-widest flex items-center gap-3">
              Explore Protocol
              <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
