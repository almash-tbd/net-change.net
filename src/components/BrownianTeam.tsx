"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, MessageSquare, Mail } from "lucide-react";

interface ExpertCardProps {
  name: string;
  role: string;
  image: string;
  index: number;
}

const ExpertCard = ({ name, role, image, index }: ExpertCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Brownian Motion (Random 5px drift)
  const driftX = [0, 5, -5, 3, -3, 0];
  const driftY = [0, -5, 5, -3, 3, 0];

  return (
    <div className="relative p-10 flex flex-col items-center">
      <motion.div
        animate={isHovered ? { x: 0, y: 0, scale: 1.1 } : {
          x: driftX,
          y: driftY
        }}
        transition={isHovered ? { type: "spring", stiffness: 300, damping: 20 } : {
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.5
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative z-10 cursor-pointer"
      >
        {/* Soft Blue Drop-Shadow Aura */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.25, scale: 1.6 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 bg-blue-600 rounded-full blur-[80px] -z-10"
            />
          )}
        </AnimatePresence>

        <div className="relative w-56 h-56 rounded-full border-8 border-white shadow-[0_25px_50px_-12px_rgba(0,102,255,0.1)] overflow-hidden bg-gray-100 ring-1 ring-gray-100">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
          />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            className="absolute inset-0 bg-blue-600/95 flex flex-col items-center justify-center p-8 text-center"
          >
            <h4 className="text-white font-black uppercase italic tracking-tighter text-xl mb-1">{name}</h4>
            <p className="text-blue-200 font-bold uppercase text-[9px] tracking-[0.2em]">{role}</p>
            
            <div className="flex gap-5 mt-8">
              <Globe size={16} className="text-white hover:text-cyan-300 transition-colors" />
              <MessageSquare size={16} className="text-white hover:text-cyan-300 transition-colors" />
              <Mail size={16} className="text-white hover:text-cyan-300 transition-colors" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Static Label for Professional Alignment */}
      <div className="mt-8 text-center">
        <h4 className="text-lg font-black text-gray-900 uppercase italic tracking-tighter">{name}</h4>
        <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mt-1 opacity-60">System Architect</p>
      </div>
    </div>
  );
};

export const BrownianTeam = () => {
  const members = [
    { name: "Alex Rivera", role: "CTO / AI Hub", image: "/images/blog/author_james.webp" },
    { name: "Elena Chen", role: "Head of Cloud", image: "/images/blog/author_elena.webp" },
    { name: "Marcus Thorne", role: "Security logic", image: "/images/common/team_3.webp" },
    { name: "Lila Smith", role: "UX Resilience", image: "/images/common/team_4.webp" }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 w-full max-w-7xl mx-auto px-6">
      {members.map((member, i) => (
        <ExpertCard key={i} {...member} index={i} />
      ))}
    </div>
  );
};
