"use client";
import React, { useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

interface MagneticElementProps {
  children: React.ReactNode;
  className?: string;
  radius?: number;
  strength?: number;
}

export const MagneticElement = ({ 
  children, 
  className = "", 
  radius = 30, 
  strength = 1 
}: MagneticElementProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < radius) {
      x.set(dx * strength);
      y.set(dy * strength);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-block ${className}`}
    >
      <motion.div
        style={{ x: springX, y: springY, willChange: "transform" }}
        className="relative z-10"
      >
        {children}
      </motion.div>
      
      {/* Subtle Background Expansion on Hover */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileHover={{ scale: 1.2, opacity: 1 }}
        className="absolute inset-x-0 -inset-y-2 bg-blue-50/50 rounded-2xl -z-10"
        transition={{ duration: 0.3 }}
      />
    </div>
  );
};
