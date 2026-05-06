"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe, Cpu, Zap, Lock, BarChart3 } from "lucide-react";

const expertise = [
  { title: "Advanced Engineering", icon: Code2, desc: "Building high-performance backend architectures with Go and Rust." },
  { title: "Cloud Strategy", icon: Globe, desc: "Seamless multi-cloud management and serverless scale." },
  { title: "AI & Machine Learning", icon: Cpu, desc: "Deploying custom predictive models for enterprise intelligence." },
  { title: "Real-time Systems", icon: Zap, desc: "Optimizing for low-latency and high-concurrency environments." },
  { title: "Zero-Trust Security", icon: Lock, desc: "Implementing absolute cryptographic security at every node." },
  { title: "Predictive Analytics", icon: BarChart3, desc: "Transforming raw data into market-leading strategic insights." },
];

export const AboutExpertise = () => {
  return (
    <section className="section-padding bg-light relative overflow-hidden">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-8 h-[2px] bg-accent" />
            <span className="text-accent text-[11px] font-bold uppercase tracking-widest text-center">
              Core Strengths
            </span>
            <span className="w-8 h-[2px] bg-accent" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-primary uppercase leading-tight">
            Engineering <span className="text-accent">Architects</span> Of The Future
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertise.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-10 bg-white rounded-2xl border border-gray-100 shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white shadow-lg group-hover:scale-110 mb-8 transition-transform">
                <item.icon size={26} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4 uppercase tracking-tight group-hover:text-accent transition-colors">{item.title}</h3>
              <p className="text-slate-900 text-sm leading-relaxed font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
