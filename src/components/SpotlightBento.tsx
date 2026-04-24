"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MagneticElement } from "./MagneticElement";
import { CountUp } from "./CountUp";
import { Shield, Cloud, Zap, Cpu } from "lucide-react";

interface BentoCardProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
  className?: string;
  index: number;
}

const BentoCard = ({ title, desc, icon, className, index }: BentoCardProps) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const onMouseMove = (e: React.MouseEvent) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      viewport={{ once: true }}
      onMouseMove={onMouseMove}
      whileHover={{ y: -8 }}
      className={`relative group bg-white rounded-[40px] shadow-[0_20px_50px_-12px_rgba(0,102,255,0.08)] border border-gray-100 overflow-hidden cursor-none flex flex-col p-12 ${className}`}
    >
      {/* Spotlight Effect Overlay */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, rgba(0, 102, 255, 0.05), transparent 80%)`
          )
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <MagneticElement radius={40} className="w-16 h-16 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
            {icon}
          </div>
        </MagneticElement>

        <h3 className="text-2xl font-black text-gray-900 tracking-tighter italic uppercase leading-none mb-6">
          {title}
        </h3>
        <p className="text-gray-400 font-bold uppercase text-[11px] tracking-widest leading-relaxed">
          {desc}
        </p>
        
        {/* Dynamic Status Indication (Stage 3 Logic) */}
        <div className="mt-auto pt-10 flex items-center gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
          <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 font-mono">Status: Optimal // Node_{index + 1}</span>
        </div>
      </div>
    </motion.div>
  );
};

export const SpotlightBento = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-10 h-auto md:h-[750px] w-full">
      <BentoCard 
        index={0}
        title="Zero-Trust Infrastructure" 
        desc="Architecting unshakeable resilience through specialized node ecosystems and autonomous logic."
        icon={<Shield size={32} />}
        className="md:col-span-2 md:row-span-1"
      />
      <BentoCard 
        index={1}
        title="AI-Driven Cloud" 
        desc="Elastic ecosystems that scale on-demand with sub-10ms global routing fabrics."
        icon={<Cloud size={32} />}
        className="md:col-span-2 md:row-span-1"
      />
      <BentoCard 
        index={2}
        title="Low-Latency Ops" 
        desc="Strategic operational clusters distributed globally for pixel-perfect delivery."
        icon={<Zap size={32} />}
        className="md:col-span-2 md:row-span-1"
      />
      <BentoCard 
        index={3}
        title="Predictive Logic" 
        desc="Machine learning layers that anticipate system bottlenecks before they occur."
        icon={<Cpu size={32} />}
        className="md:col-span-2 md:row-span-1"
      />
    </div>
  );
};
