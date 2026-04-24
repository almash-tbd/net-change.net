"use client";

import React from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "3.5k+", label: "Success Projects", desc: "Digital transformations." },
  { value: "1.2k+", label: "Global Clients", desc: "Trusted by enterprise." },
  { value: "15+", label: "Years Experience", desc: "Industry-leading IT." },
  { value: "150+", label: "Expert Engineers", desc: "Technical excellence." },
];

export const Stats = ({ isAboutPage = false }: { isAboutPage?: boolean }) => {
  return (
    <section className="relative z-10 px-4">
      <div className="container-custom">
        <div className="bg-white rounded-2xl shadow-premium-lg border-2 border-slate-50 p-10 md:p-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 divide-y md:divide-y-0 md:divide-x divide-slate-50">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                {...(isAboutPage ? {
                  whileHover: { 
                    y: -10,
                    transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] }
                  }
                } : {})}
                className={`pt-10 first:pt-0 md:pt-0 md:px-10 first:pl-0 last:pr-0 text-center md:text-left group cursor-default transition-all duration-300`}
              >
                <div className={`text-4xl md:text-5xl font-black text-primary mb-3 tracking-tighter italic origin-left ${isAboutPage ? 'group-hover:scale-110 transition-transform duration-500' : ''}`}>
                  {stat.value}
                </div>
                <div className={`text-heading text-[10px] font-black tracking-[0.2em] uppercase mb-2 ${isAboutPage ? 'group-hover:text-accent transition-colors' : ''}`}>
                  {stat.label}
                </div>
                <p className={`text-text text-xs leading-relaxed max-w-[200px] mx-auto md:mx-0 font-medium ${isAboutPage ? 'group-hover:translate-x-1 transition-transform' : ''}`}>
                  {stat.desc}
                </p>
              </motion.div>

            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
