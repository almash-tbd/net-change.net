"use client";
import React from "react";
import { motion } from "framer-motion";

interface TeamCardProps {
  name: string;
  role: string;
  image: string;
  socials: { icon: React.ReactNode; link: string }[];
}

export const TeamCard = ({ name, role, image, socials }: TeamCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative text-center"
    >
      {/* Headshot with Expert Aura */}
      <div className="relative mx-auto w-48 h-48 mb-8">
        <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" />
        <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl">
          <img src={image} alt={name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
        </div>
      </div>

      <div className="overflow-hidden">
        <h4 className="text-xl font-black text-gray-900 uppercase italic tracking-tighter">{name}</h4>
        <p className="text-blue-600 font-bold text-[11px] uppercase tracking-widest mt-1 mb-6">{role}</p>
        
        {/* Social Container using Variants for high-tension spring feel */}
        <div className="flex justify-center gap-4">
          {socials.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.link}
              initial={{ opacity: 0, y: 20, scale: 0.5 }}
              whileHover={{ scale: 1.1, y: -2 }}
              variants={{
                hover: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: { 
                    type: "spring", 
                    stiffness: 400, 
                    damping: 10,
                    delay: idx * 0.05 
                  }
                }
              }}
              className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors shadow-sm"
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
