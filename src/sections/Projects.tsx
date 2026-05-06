"use client";

import React, { useRef, useState, useEffect } from "react";
import { Plus, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { projects } from "@/data/site-data";

const CARD_WIDTH = 360;
const CARD_HEIGHT = 440;
const CARD_GAP = 30;

const ProjectSliderCard = ({ 
  project, 
  index, 
  activeIndex, 
  totalCards 
}: { 
  project: any; 
  index: number; 
  activeIndex: number;
  totalCards: number;
}) => {
  const isActive = index === activeIndex;
  const isNeighbor = Math.abs(index - activeIndex) === 1;

  return (
    <motion.div
      initial={false}
      animate={{
        scale: isActive ? 1.1 : isNeighbor ? 0.95 : 0.85,
        opacity: isActive ? 1 : isNeighbor ? 0.6 : 0.3,
        z: isActive ? 50 : 0,
        filter: isActive ? "blur(0px)" : "blur(2px)",
      }}
      transition={{
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className="relative shrink-0 origin-center select-none"
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        borderRadius: 24,
        overflow: "hidden",
      }}
    >
      {/* Full-Bleed Background Image */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src={project.image}
          alt={project.title}
          animate={{ scale: isActive ? 1.05 : 1.15 }}
          transition={{ duration: 1.2 }}
          className="w-full h-full object-cover"
        />
        {/* Cinematic Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/70 to-slate-950/40" />
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-slate-950 via-slate-950/90 to-transparent" />
      </div>

      {/* Glassy Content Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end p-8">
        <motion.div
          initial={false}
          animate={{ 
            y: isActive ? 0 : 20,
            opacity: isActive ? 1 : 0 
          }}
          transition={{ duration: 0.5, delay: isActive ? 0.2 : 0 }}
        >
          <span className="text-accent font-black text-[10px] tracking-widest uppercase block mb-4 drop-shadow-md">
            {project.category}
          </span>
          <h3 className="text-2xl md:text-3xl text-white font-black uppercase tracking-tighter mb-4 leading-tight italic drop-shadow-lg">
            {project.title}
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-8 max-w-[320px] font-medium drop-shadow-md">
            {project.description}
          </p>

          {/* Results Metadata */}
          <div className="flex flex-col gap-6 mb-10">
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-black text-white/50 uppercase tracking-widest">
                <span>Performance Impact</span>
                <span className="text-accent">98% Progress</span>
              </div>
              <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: isActive ? "98%" : "0%" }}
                  transition={{ duration: 1.5, delay: 0.6 }}
                  className="h-full bg-accent"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link 
              href={`/projects/${project.slug}`} 
              className="w-16 h-16 bg-white text-slate-950 rounded-full flex items-center justify-center shadow-premium transition-all duration-300 hover:bg-accent hover:text-white group no-underline"
            >
              <Plus size={28} className="group-hover:rotate-90 transition-transform duration-300" />
            </Link>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 italic">
              View Case Study
            </span>
          </div>
        </motion.div>
      </div>

      {/* Inactive Overlay - Subtle Blur/Darken */}
      {!isActive && (
        <div className="absolute inset-0 bg-slate-950/10 pointer-events-none transition-opacity duration-500" />
      )}
    </motion.div>
  );
};

export const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollX = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const displayProjects = projects.slice(0, 6);
  const totalCards = displayProjects.length;

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % totalCards);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);

  // Autoplay functionality
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, [totalCards]);

  // Center the active card
  useEffect(() => {
    const handleResize = () => {
      const windowWidth = window.innerWidth;
      const centerOffset = (activeIndex * (CARD_WIDTH + CARD_GAP)) + (CARD_WIDTH / 2) - (windowWidth / 2);
      scrollX.set(-centerOffset);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeIndex, scrollX]);

  return (
    <section id="projects" className="py-8 md:py-10 bg-slate-950 relative overflow-hidden">
      {/* Background Animated Gradient Mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-full h-full bg-accent/5 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] bg-blue-500/5 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Subtle World Map Dot Texture */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ 
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', 
          backgroundSize: '30px 30px' 
        }} />
      </div>

      <div className="container-custom relative z-10 mb-6 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="sub-title text-accent/80">Case Studies</span>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight uppercase tracking-tighter">
            Incredible <span className="text-accent italic">Global</span> Impact
          </h2>
          <p className="text-slate-400 text-lg font-medium max-w-xl mx-auto italic">
            Transforming complex ideas into digital landmarks.
          </p>
        </div>
      </div>

      {/* Slider Container */}
      <div 
        ref={containerRef}
        className="relative w-full overflow-hidden min-h-[480px] flex items-center"
      >
        <motion.div
          style={{ x: scrollX }}
          className="flex gap-[30px] items-center cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={containerRef}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = offset.x + velocity.x * 0.2;
            const swipeThreshold = 50;

            if (swipe < -swipeThreshold) {
              setActiveIndex((p) => Math.min(p + 1, totalCards - 1));
            } else if (swipe > swipeThreshold) {
              setActiveIndex((p) => Math.max(p - 1, 0));
            }
          }}
        >
          {displayProjects.map((project, i) => (
            <ProjectSliderCard
              key={project.id}
              project={project}
              index={i}
              activeIndex={activeIndex}
              totalCards={totalCards}
            />
          ))}
        </motion.div>

        {/* Peeking Overlays */}
        <div className="absolute inset-y-0 left-0 w-[15%] z-20 bg-linear-to-r from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-[15%] z-20 bg-linear-to-l from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />
      </div>

      {/* Controls UI */}
      <div className="container-custom mt-6 relative z-30 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex items-center gap-8">
          <button 
            onClick={prevSlide}
            className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all duration-500 group"
          >
            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          
          {/* Progress Indicator */}
          <div className="flex gap-3">
            {displayProjects.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === activeIndex ? "w-12 bg-accent" : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <button 
            onClick={nextSlide}
            className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all duration-500 group"
          >
            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div>
          <Link 
            href="/projects" 
            className="group flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.4em] text-white no-underline"
          >
            <span className="opacity-40 group-hover:opacity-100 transition-opacity">Explore All Work</span>
            <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-slate-950 group-hover:scale-110 transition-transform">
              <ArrowRight size={20} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
