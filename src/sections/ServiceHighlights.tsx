"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Globe2 } from "lucide-react";
import { cn } from "@/lib/utils";

const highlights = [
  {
    title: "Cyber Security Solutions",
    description: "Protect your business from sophisticated digital threats with our multi-layered defense strategies.",
    icon: Shield,
    color: "bg-primary",
  },
  {
    title: "Cloud Infrastructure",
    description: "Scale your operations effortlessly with our high-performance cloud environments, optimized for speed.",
    icon: Zap,
    color: "bg-primary",
  },
  {
    title: "Global Connectivity",
    description: "Connect your global workforce with seamless network solutions that ensure low latency and maximum uptime.",
    icon: Globe2,
    color: "bg-primary",
  },
];

export const ServiceHighlights = () => {
  return (
    <section className="relative mt-0 z-20 pb-32 pt-24 overflow-visible bg-[#0A0E27]">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-white p-10 rounded-4xl shadow-premium border border-white/10 hover:border-primary/50 transition-all duration-500 group overflow-hidden"
            >
              {/* Dark Sheet Hover Effect */}
              <div className="absolute inset-0 bg-heading/0 group-hover:bg-heading/95 transition-all duration-500 z-0" />
              
              <div className="relative z-10">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-10 transition-transform duration-700 group-hover:rotate-180 shadow-lg group-hover:scale-110", item.color)}>
                  <item.icon size={28} />
                </div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4 text-heading group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-text leading-relaxed font-medium group-hover:text-white/70 transition-colors">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
