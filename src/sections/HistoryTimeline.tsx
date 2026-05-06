"use client";

import React from "react";
import { motion } from "framer-motion";
import { milestones } from "@/data/site-data";

interface MilestoneItem {
  year: string;
  title: string;
  desc: string;
}

export const HistoryTimeline = () => {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="sub-title">Decade Of Velocity</span>
          <h2 className="text-3xl md:text-5xl font-black text-heading uppercase tracking-tighter leading-tight mb-8">
            Architecting <span className="text-primary italic">Milestones</span> <br /> Since 2012
          </h2>
          <p className="text-slate-900 text-sm md:text-base leading-relaxed">
            Our journey from a boutique consultancy to a global leader in high-performance infrastructure and enterprise-grade intelligence.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[50%] top-0 bottom-0 w-px bg-slate-100 hidden md:block" />
          
          <div className="space-y-20 md:space-y-32">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-20 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Year Bubble */}
                <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                   <div className={`md:w-full flex ${idx % 2 !== 0 ? 'md:justify-start' : 'md:justify-end'} justify-center`}>
                      <div className="relative">
                        <span className="text-6xl md:text-8xl font-black text-slate-50 relative z-0 italic select-none">
                          {milestone.year}
                        </span>
                        <div className="absolute inset-0 flex items-center justify-center md:justify-end">
                           <div className="w-4 h-4 bg-primary rounded-full border-4 border-white shadow-xl relative z-10 hidden md:block" style={{ [idx % 2 !== 0 ? 'left' : 'right']: '-10px' }} />
                        </div>
                      </div>
                   </div>
                </div>

                {/* Content */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                  <div className={`p-8 md:p-12 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200 relative group hover:bg-white hover:border-solid hover:shadow-premium transition-all duration-500`}>
                     <h3 className="text-2xl font-black text-heading uppercase tracking-tighter mb-4 group-hover:text-primary transition-colors">
                        {milestone.title}
                     </h3>
                     <p className="text-slate-900 text-sm leading-relaxed font-medium">
                        {milestone.desc}
                     </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
