"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Minus, Zap, Globe, Cpu } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface ProjectFAQProps {
  faqs: FAQItem[];
}

export const ProjectFAQ: React.FC<ProjectFAQProps> = ({ faqs }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Section Header */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[11px] font-black uppercase tracking-[0.2em] leading-none italic">
                // PROJECT INQUIRIES
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-[#1A1F2C] uppercase tracking-tight mb-8 leading-[1.1] italic">
              Key <span className="text-accent">Project</span> Insights
            </h2>
            <p className="text-[#4A5568] text-lg leading-relaxed mb-10 font-medium">
              We've compiled the most critical questions regarding this engagement's technical execution, architectural approach, and operational outcomes.
            </p>
            <div className="p-8 rounded-2xl bg-light border border-gray-100 flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center shadow-premium shrink-0">
                <Zap size={30} />
              </div>
              <div>
                <h4 className="text-primary font-bold uppercase tracking-tight mb-2 leading-none">Engagement Support</h4>
                <p className="text-secondary text-sm font-medium">Detailed documentation and technical handovers are provided for every project phase.</p>
              </div>
            </div>
          </div>

          {/* Right Side: FAQ Accordion */}
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              return (
                <div
                  key={index}
                  className={`border rounded-2xl transition-all duration-300 ${
                    isOpen 
                      ? "border-accent bg-white shadow-premium" 
                      : "border-gray-100 bg-light hover:border-accent/30"
                  }`}
                >
                  <button
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    className="w-full p-6 md:p-8 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-5">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        isOpen ? "bg-accent text-white" : "bg-white text-accent border border-gray-100"
                      }`}>
                        {index % 3 === 0 ? <Zap size={18} /> : index % 3 === 1 ? <Globe size={18} /> : <Cpu size={18} />}
                      </div>
                      <span className={`text-lg font-bold transition-all duration-300 ${
                        isOpen ? "text-primary" : "text-gray-700 font-bold"
                      }`}>
                        {faq.question}
                      </span>
                    </div>

                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isOpen ? "bg-accent border-accent text-white" : "border-gray-200 text-gray-400"
                    }`}>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-8 pt-2">
                          <div className="h-px w-full bg-gray-100 mb-6" />
                          <p className="text-secondary text-base leading-relaxed font-medium">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
