"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  secondaryImage?: string; 
  currentPage?: string;
  parentPage?: { name: string; href: string };
  className?: string;
}

export const PageHero = ({
  title,
  subtitle,
  backgroundImage,
  currentPage,
  parentPage,
  className
}: PageHeroProps) => {
  return (
    <section className={cn("relative min-h-[500px] lg:min-h-[600px] flex items-center overflow-hidden pt-32 pb-24", className)}>
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />

        {/* Framing Overlays */}
        {/* Deep vignette for text contrast */}
        <div className="absolute inset-0 bg-linear-to-r from-[#000814]/90 via-[#000814]/40 to-transparent z-10" />
        
        {/* Subtle top grain/gradient for header transition */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-[#000814]/80 to-transparent z-11" />

        {/* Bottom mesh fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-linear-to-t from-white via-white/5 to-transparent z-12 opacity-10" />
      </div>

      <div className="container-custom relative z-20">
        <div className="max-w-4xl">
          {/* Framer-style Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center gap-2 mb-10"
          >
            <Link
              href="/"
              className="text-[10px] font-black uppercase tracking-[0.25em] text-white/40 hover:text-primary transition-all no-underline"
            >
              Home
            </Link>
            
            {parentPage && (
              <>
                <div className="w-1 h-1 rounded-full bg-primary/40 mx-1" />
                <Link
                  href={parentPage.href}
                  className="text-[10px] font-black uppercase tracking-[0.25em] text-white/40 hover:text-primary transition-all no-underline"
                >
                  {parentPage.name}
                </Link>
              </>
            )}

            <div className="w-1 h-1 rounded-full bg-primary/40 mx-1" />
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
              {currentPage || title}
            </span>
          </motion.div>

          {/* Master Typography Selection */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-12 top-10 w-8 h-[2px] bg-primary hidden lg:block origin-left"
            />
            
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-8xl font-black mb-10 leading-[0.95] text-white tracking-tighter"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-2xl text-white/80 max-w-2xl leading-relaxed font-medium"
            >
              {subtitle}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Modern Interaction Trigger (Scroll Down indicator) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 hidden md:block"
      >
        <div className="w-px h-16 bg-linear-to-b from-primary/60 to-transparent" />
      </motion.div>
    </section>
  );
};
