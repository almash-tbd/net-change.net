"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

interface FAQ {
  question: string;
  answer: string;
}

interface ServiceFAQProps {
  faqs: FAQ[];
}

export const ServiceFAQ = ({ faqs }: ServiceFAQProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = activeIndex === index;
        
        return (
          <div
            key={index}
            className="border-b border-gray-100 last:border-0 overflow-hidden"
          >
            <button
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              className="w-full py-5 flex items-center justify-between text-left group transition-all duration-300"
            >
              <span className={`text-xl md:text-2xl font-bold transition-all duration-500 tracking-tight ${
                isOpen ? "text-blue-600" : "text-gray-900 group-hover:text-blue-500"
              }`}>
                {faq.question}
              </span>
              
              {/* Morphing "+" to "x" Icon */}
              <div className="relative w-6 h-6 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full"
                >
                  {/* Horizontal Line */}
                  <div className={`absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 rounded-full transition-colors duration-300 ${
                    isOpen ? "bg-blue-600" : "bg-gray-400 group-hover:bg-blue-400"
                  }`} />
                  {/* Vertical Line */}
                  <div className={`absolute top-0 left-1/2 w-[2px] h-full -translate-x-1/2 rounded-full transition-colors duration-300 ${
                    isOpen ? "bg-blue-600" : "bg-gray-400 group-hover:bg-blue-400"
                  }`} />
                </motion.div>
              </div>
            </button>
            
            {/* CSS Grid Content Expansion */}
            <div 
              className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-template-rows-[1fr] pb-8 opacity-100" : "grid-template-rows-[0fr] pb-0 opacity-0"
              }`}
              style={{ display: 'grid' }}
            >
              <div className="overflow-hidden">
                <p className="text-gray-500 text-lg leading-relaxed font-medium max-w-3xl">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
