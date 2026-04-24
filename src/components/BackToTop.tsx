"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Smooth out the progress value for the circle
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    // Custom "Lazy Scroll" implementation for slower, smoother feeling
    const startPosition = window.scrollY;
    const duration = 1500; // Increased duration for "lazy" feel
    let startTimestamp: number | null = null;

    const easeInOutCubic = (t: number) => 
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easedProgress = easeInOutCubic(progress);
      
      window.scrollTo(0, startPosition * (1 - easedProgress));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-9999 cursor-pointer group"
        >
          {/* Progress Circle SVG */}
          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="28"
                cy="28"
                r="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-gray-100"
              />
              <motion.circle
                cx="28"
                cy="28"
                r="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="163.36" // 2 * PI * r
                style={{
                  pathLength: scrollYProgress,
                  color: "var(--color-primary, #FD4A18)"
                }}
                className="text-primary"
              />
            </svg>
            
            {/* Inner Button */}
            <div className="absolute inset-2 bg-white rounded-full shadow-premium flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
              <ArrowUp 
                className="text-primary group-hover:text-white transition-colors duration-300" 
                size={20} 
                strokeWidth={3}
              />
            </div>
            
            {/* Background Glow */}
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl scale-0 group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
