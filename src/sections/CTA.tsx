"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall, MessageCircle } from "lucide-react";
import Link from "next/link";

export const CTA = () => {
  return (
    <section id="cta" className="py-20 bg-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-heading rounded-3xl p-10 md:p-14 lg:p-16 relative overflow-hidden shadow-premium group text-center"
        >
          {/* Subtle Background Glows */}
          <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[80px] translate-y-1/2 pointer-events-none" />
          
          <div className="max-w-4xl mx-auto relative z-10">
            <span className="inline-flex items-center gap-3 text-primary text-[11px] font-bold uppercase tracking-[0.3em] mb-8">
               <span className="w-6 h-[1.5px] bg-primary/50" />
               Join the Future
               <span className="w-6 h-[1.5px] bg-primary/50" />
            </span>
            
            <h2 className="text-3xl md:text-5xl lg:text-5.5xl font-black text-white leading-[1.1] mb-8 uppercase tracking-tight">
              Ready To Scale Your <br className="hidden md:block" />
              Business <span className="text-primary italic">Success</span>?
            </h2>
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-12 font-medium">
              Join 500+ global enterprises that trust Net-Change for technical depth, 24/7 security, and cloud innovation.
            </p>

            <div className="flex justify-center">
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center gap-3 bg-white text-heading px-10 py-5 rounded-full font-black uppercase tracking-wider text-sm shadow-xl hover:bg-primary hover:text-heading transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl group"
              >
                Contact Now
                <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>
          </div>
          
          {/* Decorative Corner Accents */}
          <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-primary/10 rounded-br-3xl pointer-events-none" />
          <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-primary/10 rounded-tl-3xl pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};
