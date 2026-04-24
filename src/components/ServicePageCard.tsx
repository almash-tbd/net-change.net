"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

interface ServicePageCardProps {
  service: {
    title: string;
    slug: string;
    description: string;
    category: string;
    icon: any;
    features?: string[];
  };
  index: number;
}

export const ServicePageCard = ({ service, index }: ServicePageCardProps) => {
  const ServiceIcon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full"
    >
      <Link href={`/services/${service.slug}`} className="block h-full no-underline">
        <motion.div
          whileHover={{
            y: -12,
            transition: { duration: 0.35, ease: "easeOut" }
          }}
          className="relative bg-white rounded-3xl border border-slate-100 flex flex-col h-full overflow-hidden transition-all duration-300 p-10"
          style={{
            boxShadow: "0 4px 30px rgba(0, 0, 0, 0.03)",
          }}
        >
          {/* Main Shadow Layer (Dynamic on Hover) */}
          <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-[0_40px_100px_rgba(253,74,24,0.12)] pointer-events-none" />

          {/* Border Glow Accent */}
          <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-primary/10 transition-colors duration-500 pointer-events-none z-0" />

          {/* Content Section */}
          <div className="flex flex-col grow relative z-10">
            {/* Title & Icon */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm shrink-0">
                <ServiceIcon size={24} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-black text-heading uppercase tracking-tighter leading-tight transition-colors group-hover:text-primary italic">
                {service.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-text text-sm leading-relaxed mb-6 font-medium">
              {service.description}
            </p>

            {/* Features List */}
            <ul className="space-y-3 mb-10">
              {service.features?.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-[13px] font-bold text-heading">
                  <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="mt-auto">
              <div className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.25em] text-heading group-hover:text-primary transition-all duration-300 italic">
                <span className="relative">
                  Read Details
                  <span className="absolute bottom-0 left-0 w-0 h-[2.5px] bg-primary transition-all duration-300 group-hover:w-full" />
                </span>
                <div className="w-9 h-9 rounded-full border-2 border-slate-100 flex items-center justify-center group-hover:border-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <ArrowRight size={16} strokeWidth={3} />
                </div>
              </div>
            </div>
          </div>

          {/* Watermark Index */}
          <div className="absolute top-6 right-8 text-6xl font-black text-slate-50 pointer-events-none group-hover:text-slate-100/50 transition-colors duration-500 italic select-none leading-none">
            {String(index + 1).padStart(2, '0')}
          </div>
        </motion.div>
      </Link>
    </motion.div>

  );
};
