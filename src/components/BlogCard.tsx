"use client";
import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BlogPost } from "@/data/site-data";

interface BlogCardProps {
  post: BlogPost;
  index: number;
  isHomePreview?: boolean;
  variant?: "standard" | "editorial";
}

export const BlogCard = ({ post, index, isHomePreview, variant = "standard" }: BlogCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Mouse mobility for parallax effect (only for standard variant)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (variant !== "standard" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    if (variant !== "standard") return;
    x.set(0);
    y.set(0);
  };

  const accentColor = post.theme?.accentColor || "#DE3B40";
  const gradientFrom = post.theme?.gradientFrom || "rgba(0, 0, 0, 0.7)";
  const gradientTo = post.theme?.gradientTo || "rgba(0, 0, 0, 0)";

  if (variant === "editorial") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ 
          duration: 0.6, 
          delay: index * 0.1,
          ease: [0.21, 0.45, 0.15, 1.0]
        }}
        className="group relative h-[450px] md:h-[500px] rounded-[16px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] cursor-pointer bg-slate-900 lg:col-span-1 data-[featured=true]:lg:col-span-2"
        data-featured={index === 0}
      >
        <Link href={`/blog/${post.slug}`} className="block h-full relative z-30">
          {/* Entire Card Clickable Area Overlay */}
          <div className="absolute inset-0 z-40" />

          {/* Background Image Layer - Always Visible */}
          <div className="absolute inset-0 z-0">
            <motion.div 
              className="w-full h-full relative"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            >
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority={index < 3}
                className="object-cover opacity-100 visible"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </motion.div>
            
            {/* Very Light Overlay to help with potential white-on-white but mostly clean image */}
            <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/40 z-10" />
          </div>

          {/* Content Overlay - Hidden by Default as per Task */}
          <div className="relative z-20 h-full flex flex-col justify-end p-8 md:p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div className="flex flex-col gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <span 
                className="inline-block self-start text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full text-white shadow-lg backdrop-blur-md"
                style={{ backgroundColor: accentColor }}
              >
                {post.category}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight tracking-tight">
                {post.title}
              </h3>
              <div className="flex items-center gap-3 mt-2 text-white/50 text-[9px] font-black uppercase tracking-[0.3em]">
                <span className="w-8 h-px bg-primary" />
                <span>Read Insight</span>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  // Standard Variant (Home / Stacked View)
  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.21, 1.11, 0.81, 0.99] }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative flex flex-col h-full cursor-pointer perspective-1000"
    >
      {/* Main Card Body */}
      <Link 
        href={`/blog/${post.slug}`}
        className={`relative flex flex-col h-full rounded-[24px] overflow-hidden border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] transition-all duration-500 group-hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.12)] ${
          isHomePreview ? "bg-white/40 backdrop-blur-lg border-white/20" : "bg-white"
        }`}
        style={{ transform: "translateZ(20px)" }}
      >
        {/* Hero Image Section */}
        <div className="relative aspect-16/10 overflow-hidden">
          <motion.div 
            className="w-full h-full"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
          </motion.div>
          
          {/* Dynamic Gradient Overlay */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"
            style={{ 
              background: `linear-gradient(to top, ${gradientFrom}, ${gradientTo})` 
            }}
          />

          {/* Category Tag */}
          <div 
            className="absolute top-5 left-5 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg z-20 backdrop-blur-md border border-white/20 text-white"
            style={{ backgroundColor: accentColor }}
          >
            {post.category}
          </div>
        </div>

        {/* Content Area */}
        <div className={`relative p-8 flex flex-col grow bg-linear-to-b ${
          isHomePreview ? "from-white/10 to-transparent" : "from-white to-slate-50/30"
        }`}>
          {/* Author info */}
          <div className="flex items-center gap-3 mb-6">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
              <Image src={post.authorImage} alt={post.author} fill sizes="32px" className="object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-heading/90 leading-none mb-0.5">{post.author}</span>
              <span className="text-[9px] font-medium text-text/50 uppercase tracking-wider">{post.date}</span>
            </div>
          </div>

          <h3 className="text-2xl font-black text-heading mb-4 leading-[1.2] tracking-tight group-hover:text-primary transition-colors duration-300 transform-gpu" style={{ color: accentColor }}>
            {post.title}
          </h3>

          <p className="text-text/70 text-sm leading-relaxed mb-8 line-clamp-3 font-medium">
            {post.description}
          </p>

          <div className="mt-auto pt-6 border-t border-slate-100 font-black text-[11px] uppercase tracking-widest group/btn transition-all duration-300" style={{ color: accentColor }}>
            <div className="inline-flex items-center gap-3">
              <span className="relative overflow-hidden">
                <span className="inline-block transition-transform duration-500 group-hover/btn:-translate-y-full">Read Article</span>
                <span className="absolute top-0 left-0 inline-block transition-transform duration-500 translate-y-full group-hover/btn:translate-y-0">Keep Reading</span>
              </span>
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 overflow-hidden relative"
                style={{ backgroundColor: `${accentColor}15` }}
              >
                <ArrowRight 
                  size={16} 
                  className="transition-transform duration-500 -translate-x-full group-hover/btn:translate-x-0 absolute" 
                  style={{ color: accentColor }}
                />
                <ArrowRight 
                  size={16} 
                  className="transition-transform duration-500 translate-x-0 group-hover/btn:translate-x-full" 
                  style={{ color: accentColor }}
                />
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Background Glow Effect */}
      <div 
        className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 blur-[80px] transition-all duration-1000 scale-75 group-hover:scale-100"
        style={{ backgroundColor: `${accentColor}20` }}
      />
    </motion.div>
  );
};
