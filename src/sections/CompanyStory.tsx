"use client";

import React from "react";
import { motion } from "framer-motion";
import { companyStory } from "@/data/site-data";
import { Target, Eye, ShieldCheck } from "lucide-react";

export const CompanyStory = () => {
  const icons = [Target, Eye, ShieldCheck];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[11px] font-bold uppercase tracking-widest">
                Our Heritage & Story
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-8 leading-tight uppercase">
              {companyStory.title.split(' ').slice(0, -1).join(' ')} <span className="text-accent">{companyStory.title.split(' ').pop()}</span>
            </h2>

            <p className="text-slate-900 text-base leading-relaxed mb-10 font-medium">
              {companyStory.content}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: "Our Mission", content: companyStory.mission, icon: Target },
                { label: "Our Vision", content: companyStory.vision, icon: Eye }
              ].map((item, idx) => (
                <div key={item.label} className="p-8 rounded-2xl bg-white border border-gray-100 shadow-premium hover:shadow-premium-lg transition-all group">
                  <div className="flex flex-col gap-6">
                    <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-primary mb-3 uppercase tracking-tight">{item.label}</h4>
                      <p className="text-slate-900 text-sm leading-relaxed font-medium">{item.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Values / Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-premium-lg group">
              <img
                src="/images/common/hero_about.webp"
                alt="Net-Change Technology Dashboard"
                className="w-full h-[600px] object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              {/* Net-Change dark gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/20 to-transparent opacity-80" />

              <div className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 lg:right-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-3 xl:gap-6">
                  {companyStory.values.map((v, i) => (
                    <div key={v.title} className="text-white border-l-2 border-accent pl-3 xl:pl-4">
                      <h5 className="text-sm lg:text-xs xl:text-sm font-bold uppercase tracking-tight mb-2 break-words">{v.title}</h5>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/70 leading-tight">{v.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
