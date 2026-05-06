"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Project } from "@/data/site-data";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-[500px] w-full bg-slate-900 rounded-3xl overflow-hidden cursor-pointer"
    >
      {/* Background Image with Zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-115"
        />
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/50 to-slate-950/20" />
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-slate-950 via-slate-950/80 to-transparent" />
      </div>

      {/* Brand Accent Border Overlay (Reveals on Hover) */}
      <div className="absolute inset-0 border-[3px] border-accent/0 group-hover:border-accent transition-all duration-500 rounded-3xl pointer-events-none z-10" />

      {/* Content Container */}
      <div className="absolute bottom-0 left-0 w-full p-10 z-20">
        <div className="relative overflow-hidden">
          {/* Category Label */}
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-accent font-black text-xs uppercase tracking-[3px] mb-3 drop-shadow-md"
          >
            {project.category}
          </motion.p>
          
          {/* Title */}
          <h3 className="text-3xl font-bold text-white mb-4 leading-tight group-hover:text-accent transition-colors duration-300 drop-shadow-lg">
            {project.title}
          </h3>

          {/* Revealable Description & Button Area */}
          <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
            <div className="overflow-hidden">
              <p className="text-white/80 text-sm leading-relaxed mb-8 max-w-[90%] font-medium drop-shadow-md">
                {project.description}
              </p>
              
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-4 group/btn"
              >
                <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center text-white transition-all duration-300 group-hover/btn:bg-white group-hover/btn:text-accent shadow-lg shadow-accent/30">
                  <Plus size={24} className="group-hover/btn:rotate-90 transition-transform duration-500" />
                </div>
                <span className="text-white font-bold text-sm tracking-widest uppercase opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-100">
                  View Case Study
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hover Icon Reveal (Optional Ruizarch touch) */}
      <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-[-20px] group-hover:translate-y-0 z-20">
        <div className="p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white">
          <ArrowRight size={20} />
        </div>
      </div>
    </motion.div>
  );
};
