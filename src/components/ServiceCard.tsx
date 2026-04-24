"use client";
import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Service } from "@/data/site-data";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export const ServiceCard = ({ service, index }: ServiceCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse transformation logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for magnetic feel
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // 3D Rotations
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  // Parallax shifts for layers
  const contentTranslateY = useTransform(mouseYSpring, [-0.5, 0.5], [10, -10]);
  const contentTranslateX = useTransform(mouseXSpring, [-0.5, 0.5], [-10, 10]);
  
  const imageTranslateY = useTransform(mouseYSpring, [-0.5, 0.5], [5, -5]);
  const imageTranslateX = useTransform(mouseXSpring, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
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
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        y: -18, 
        scale: 1.04,
        boxShadow: "0 40px 100px rgba(10, 11, 30, 0.18)"
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative bg-white rounded-2xl border border-gray-100 overflow-visible flex flex-col h-full perspective-1000 transition-shadow duration-300 cursor-pointer"
    >
      {/* Background Glow Overlay */}
      <div className="absolute inset-0 bg-linear-to-br from-accent/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />

      {/* Edge Blur Glow */}
      <div className="absolute -inset-1 bg-accent/0 group-hover:bg-accent/2 blur-2xl transition-colors duration-500 rounded-[30px] -z-10" />

      {/* Image Container (Base Layer) */}
      <div className="relative h-64 overflow-hidden rounded-t-2xl">
        <motion.div
          style={{
            y: imageTranslateY,
            x: imageTranslateX,
            scale: 1.1 // Static scale for image parallax base
          }}
          className="relative h-full w-full"
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </motion.div>
        
        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Category Tag (Floating) */}
        <motion.div 
          style={{ translateZ: "40px" }}
          className="absolute top-4 left-4 px-4 py-1.5 bg-accent text-white rounded-full shadow-lg z-30"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest">
            {service.category}
          </span>
        </motion.div>
      </div>

      {/* Content (Middle Layer) */}
      <motion.div 
        style={{
          y: contentTranslateY,
          x: contentTranslateX,
          translateZ: "50px",
        }}
        className="p-8 flex flex-col grow relative z-20 text-left"
      >
        <h3 className="text-xl font-bold text-primary mb-4 tracking-tight group-hover:text-accent transition-colors uppercase text-left">
          {service.title}
        </h3>
        <p className="text-secondary text-sm leading-relaxed mb-8 grow text-left italic">
          "{service.description}"
        </p>

        {/* Features List (Subtle Parallax) */}
        {service.features && (
          <div className="space-y-3 mb-8 text-left">
            {service.features.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-secondary transition-colors text-left uppercase text-[10px] font-bold tracking-tight">
                <CheckCircle2 size={14} className="text-accent" />
                <span className="text-left">{feature}</span>
              </div>
            ))}
          </div>
        )}

        {/* CTA (Magnetic feel) */}
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-3 text-primary font-bold text-[11px] uppercase tracking-widest group/btn no-underline mt-auto text-left"
        >
          <span className="relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-accent after:transition-all group-hover/btn:after:w-full">
            Read More
          </span>
          <motion.div 
            whileHover={{ x: 5 }}
            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover/btn:bg-accent group-hover/btn:border-accent group-hover/btn:text-white transition-all duration-300"
          >
            <ArrowRight size={14} />
          </motion.div>
        </Link>
      </motion.div>
    </motion.div>
  );
};
