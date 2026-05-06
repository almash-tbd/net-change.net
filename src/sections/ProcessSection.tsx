"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Code2, Rocket, Headset, CheckCircle2 } from "lucide-react";
import { processSteps } from "@/data/site-data";

const icons = [Search, Code2, Rocket, Headset];

export const ProcessSection = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="process" className="py-20 bg-white relative overflow-hidden">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16 px-4">
          <span className="sub-title">Our Working Process</span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight uppercase">
            How We <span className="text-accent italic">Deliver</span> Excellence
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 relative items-stretch">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[52px] left-0 w-full h-[2px] bg-gray-100 z-0" />

          {processSteps.map((step, idx) => {
            const Icon = icons[idx];
            const isHovered = hoveredId === idx;

            return (
              <div
                key={idx}
                className="relative h-full"
                onMouseEnter={() => setHoveredId(idx)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`
                    w-full h-full p-10 rounded-2xl bg-white border border-transparent transition-all duration-300 flex flex-col items-center text-center
                    ${isHovered ? "border-accent shadow-premium-lg z-10" : "shadow-premium"}
                  `}
                >
                  {/* Icon & Number Wrapper */}
                  <div className="relative mb-8">
                    <div className={`
                      w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 border-2
                      ${isHovered ? "bg-accent text-white border-accent shadow-lg shadow-accent/20" : "bg-white text-primary border-accent/20"}
                    `}>
                      <Icon size={32} />
                    </div>
                    <div className="absolute top-0 right-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs shadow-md border-4 border-white transition-colors group-hover:bg-accent">
                      0{idx + 1}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-primary mb-4 transition-colors group-hover:text-accent">
                    {step.title}
                  </h3>
                  
                  <p className="text-slate-900 text-sm leading-relaxed mb-0">
                    {step.desc}
                  </p>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="overflow-hidden w-full"
                      >
                        <div className="pt-8 mt-8 border-t border-gray-100 text-left space-y-4">
                          {step.details.map((detail, dIdx) => (
                            <motion.div
                              key={dIdx}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 + dIdx * 0.05 }}
                              className="flex items-start gap-3 group/detail"
                            >
                              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                                <CheckCircle2 size={12} />
                              </div>
                              <span className="text-xs font-bold text-primary leading-tight">
                                {detail}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
