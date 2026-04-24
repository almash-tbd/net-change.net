"use client";
import React from "react";
import { motion } from "framer-motion";

interface LiquidCTAProps {
  title: string;
  subtitle: string;
}

export const LiquidCTA = ({ title, subtitle }: LiquidCTAProps) => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="relative rounded-[40px] p-20 text-center overflow-hidden bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-800 bg-[length:400%_400%] shadow-2xl shadow-blue-500/20"
        >
          {/* Liquid Mask Overlay */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-7xl font-black text-white mb-10 italic uppercase tracking-tighter leading-none group">
              <span className="relative">
                {title}
                {/* Sheen Effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full -skew-x-12 animate-[sheen_5s_infinite] pointer-events-none" />
              </span>
            </h2>
            <p className="text-white/80 text-xl font-bold italic mb-12 max-w-2xl mx-auto uppercase tracking-widest">// {subtitle}</p>

            <button className="h-16 px-12 bg-white text-blue-600 font-black uppercase tracking-[0.2em] text-[11px] rounded-2xl hover:bg-gray-50 transition-all shadow-xl hover:scale-105 active:scale-95">
              Launch Intelligence Audit
            </button>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes sheen {
          0% { transform: translateX(-200%); }
          20% { transform: translateX(200%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </section>
  );
};
