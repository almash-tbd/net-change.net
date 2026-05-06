"use client";

import React, { useRef } from "react";
import { Check, ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const Counter = ({ to }: { to: number }) => {
  return <span data-counter={to.toString()}>{to}</span>;
};

export const About = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Strict minimal parallax as requested
  const y = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="section-padding bg-white overflow-hidden relative"
    >
      {/* Subtle background gradient for premium feel */}
      <div className="absolute inset-0 bg-linear-to-br from-bg-light/40 to-white pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 xl:gap-24 items-center"
        >
          {/* Left Column: Realistic Professional Image */}
          <div className="relative flex flex-col min-h-[500px] lg:min-h-[600px] group overflow-visible">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-premium h-full aspect-4/5 lg:aspect-auto">
              <motion.div 
                style={{ y }}
                className="w-full h-full"
              >
                <motion.img
                  src="/images/redesign/vision_blocks.png"
                  alt="Modern Professional Workspace"
                  className="w-full h-full object-cover transition-all duration-700" 
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </motion.div>
            </div>

            {/* Experience Badge (Preserved from original) */}
            <div
              className="absolute -bottom-8 right-4 md:right-8 lg:right-0 xl:-right-8 bg-heading p-6 md:p-8 rounded-2xl text-white shadow-premium-lg z-20 hidden md:block border-8 border-white group"
            >
              <div className="text-4xl font-black mb-1 text-primary italic tracking-tighter">
                <Counter to={15} />+
              </div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] leading-tight text-white/70">
                Years Of Digital<br />Innovation
              </div>
            </div>
          </div>

          {/* Right Column: Existing Content (STRICTLY UNCHANGED) */}
          <div className="flex flex-col justify-center">
            <span className="sub-title">About Our Vision</span>

            <h2 className="text-4xl md:text-5xl font-black text-heading leading-tight mb-8 uppercase tracking-tighter">
              Global Leaders In <br />
              <span className="text-primary italic">Managed IT</span> Services
            </h2>

            <p className="text-sm md:text-base mb-10 text-text leading-relaxed font-medium">
              Since 2012, Net-Change has been the silent engine behind some of the world's most robust digital transformations.
              We don't just solve problems; we architect futures with precision and reliability.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {[
                "Certified Cloud Architects",
                "24/7 Security Operations",
                "Advanced Data Analytics",
                "Agile Software Delivery"
              ].map((item) => (
                <div key={item} className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                    <Check size={16} strokeWidth={4} />
                  </div>
                  <span className="font-black text-heading text-[10px] uppercase tracking-[0.2em] group-hover:text-primary transition-colors italic">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-10 items-center">
              <Link href="/about">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative flex items-center gap-4 bg-heading text-white px-10 py-6 rounded-full text-[11px] font-black uppercase tracking-[0.3em] overflow-hidden transition-all duration-500 hover:bg-primary hover:text-heading outline-none italic shadow-premium"
                >
                  <span className="relative z-10">Discover Our Process</span>
                  <div className="relative z-10 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-heading/20 transition-colors">
                    <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                  {/* Magnetic-like reveal effect */}
                  <div className="absolute inset-0 bg-linear-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.button>
              </Link>

              <div className="flex items-center gap-4 group">
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="w-16 h-16 rounded-full border-2 border-primary/30 flex items-center justify-center transition-all group-hover:border-primary group-hover:bg-primary"
                >
                  <span className="text-primary font-black text-xl group-hover:text-white transition-colors tracking-tighter">15+</span>
                </motion.div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-heading leading-tight italic">
                  Years of<br />Success
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
