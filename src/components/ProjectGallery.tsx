"use client";

import React from "react";
import { motion } from "framer-motion";

interface ProjectGalleryProps {
  images: string[];
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ images }) => {
  return (
    <section className="py-24 bg-[#F8F9FB]">
      <div className="container-custom">
        <div className="mb-16">
          <span className="text-accent font-black uppercase tracking-[0.2em] text-[11px] mb-4 block italic">
            // VISUAL DOCUMENTATION
          </span>
          <h2 className="text-4xl font-black text-[#1A1F2C] tracking-tight uppercase italic leading-tight">
            Project <span className="text-accent underline decoration-accent/20 decoration-4 underline-offset-8">Gallery</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {images.slice(0, 2).map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
              className="relative overflow-hidden rounded-[32px] aspect-16/10 group shadow-2xl shadow-[#1A1F2C]/5"
            >
              <motion.img
                src={image}
                alt={`Project detail ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700"
                whileHover={{ scale: 1.08 }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#1A1F2C]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
