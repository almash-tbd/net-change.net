"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { faqs } from "@/data/site-data";

interface FAQDataItem {
  question: string;
  answer: string;
}

const FAQItem = ({ faq, isOpen, toggle }: { faq: FAQDataItem; isOpen: boolean; toggle: () => void }) => {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={toggle}
        className="w-full text-left py-8 flex items-center justify-between group"
      >
        <span className={`text-lg md:text-xl font-bold uppercase tracking-tight transition-colors duration-300 ${isOpen ? 'text-primary' : 'text-heading group-hover:text-primary'}`}>
          {faq.question}
        </span>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-slate-100 text-heading'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-10 text-secondary text-base leading-relaxed max-w-3xl">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-4">
            <span className="sub-title">Knowledge Base</span>
            <h2 className="text-3xl md:text-5xl font-black text-heading uppercase tracking-tighter mb-8 leading-tight">
              Technical <br /> <span className="text-primary italic">Intelligence</span>
            </h2>
            <p className="text-secondary text-sm md:text-base leading-relaxed mb-12">
              Common inquiries regarding our architectural standards, security protocols, and engineering delivery models.
            </p>
            
            <div className="p-8 bg-slate-50 rounded-2xl border border-gray-100 relative group overflow-hidden">
              <HelpCircle className="absolute -right-4 -bottom-4 w-24 h-24 text-primary opacity-[0.03] group-hover:scale-110 transition-transform duration-700" />
              <h4 className="text-heading font-black uppercase text-xs tracking-widest mb-4">Still have questions?</h4>
              <p className="text-secondary text-xs leading-relaxed mb-6">Our senior architects are available for a deeper technical dive into your infrastructure needs.</p>
              <a href="/contact" className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:translate-x-2 transition-transform">
                Go to Consultation <Plus size={12} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl p-2 md:p-8">
              {faqs.map((faq, idx) => (
                <FAQItem 
                  key={idx} 
                  faq={faq} 
                  isOpen={openIndex === idx} 
                  toggle={() => setOpenIndex(idx === openIndex ? -1 : idx)} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
