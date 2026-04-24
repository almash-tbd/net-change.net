"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { blogPosts } from "@/data/site-data";
import { BlogCard } from "@/components/BlogCard";
import { motion } from "framer-motion";

export const Blog = () => {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-linear-to-bl from-primary/5 to-transparent -z-10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-linear-to-tr from-slate-50 to-transparent -z-10 blur-3xl" />
      
      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6"
            >
              Knowledge & Insights
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-7xl font-black text-heading leading-[0.9] uppercase tracking-tighter"
            >
              Curated <span className="text-slate-300">Editorial</span> <br />
              <span className="italic">Digital Journal</span>
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link 
              href="/blog" 
              className="group relative flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full border border-slate-200 hover:border-primary transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <div className="relative z-10 flex flex-col items-center gap-1 group-hover:text-white transition-colors duration-500">
                <span className="text-[10px] font-black uppercase tracking-widest text-center leading-tight">All<br/>Posts</span>
                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
              </div>
            </Link>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-10 lg:gap-0 mt-8 group/blog-cards perspective-2000">
          {featuredPosts.map((post, i) => {
            const rotation = i === 0 ? -4 : i === 1 ? 0 : 4;
            return (
              <div 
                key={post.id}
                style={{ 
                  "--r": rotation,
                  zIndex: 10 - i 
                } as React.CSSProperties}
                className={`relative w-full md:max-w-[400px] lg:max-w-[360px] xl:max-w-[400px] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
                  lg:-mx-16 xl:-mx-20
                  hover:!z-50 hover:!scale-105
                  lg:group-hover/blog-cards:mx-6
                  transform lg:rotate-[calc(var(--r)*1deg)] lg:group-hover/blog-cards:rotate-0
                `}
              >
                <BlogCard post={post} index={i} isHomePreview />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
