"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { motion } from "framer-motion";

interface SubHeroProps {
  title: string;
  image?: string;
  parent?: { name: string; href: string };
}

export const SubHero = ({ title, image, parent }: SubHeroProps) => {
  const bgImage = image || "/images/blog/hero_cloud.webp";

  return (
    <section className="relative h-[60vh] lg:h-[70vh] w-full bg-heading overflow-hidden flex items-center justify-center text-center pt-[150px]">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center anim-zoom-out"
        style={{ backgroundImage: `url('${bgImage}')` }}
      >
        <div className="absolute inset-0 bg-[#0a0e27]/75" />
      </div>

      <div className="container-custom relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 uppercase tracking-tighter italic leading-none">
            {title}
          </h1>
          <nav className="flex items-center justify-center gap-3 text-white/70 font-bold uppercase tracking-widest text-xs">
            <Link href="/" className="hover:text-primary transition-colors no-underline">Home</Link>
            <ChevronRight size={14} className="text-primary" />
            {parent && (
              <>
                <Link href={parent.href} className="hover:text-primary transition-colors no-underline">{parent.name}</Link>
                <ChevronRight size={14} className="text-primary" />
              </>
            )}
            <span className="text-primary">{title}</span>
          </nav>
        </motion.div>
      </div>

      {/* Decorative Accents */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-linear-to-l from-primary/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary/30 to-transparent" />
    </section>
  );
};
