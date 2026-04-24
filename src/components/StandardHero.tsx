"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

interface StandardHeroProps {
  title: React.ReactNode;
  description: string;
  image: string;
  category?: string;
  label?: string;
  features?: string[];
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  backHref?: string;
  backText?: string;
}

export const StandardHero = ({
  title,
  description,
  image,
  category,
  label = "Project Overview",
  features = [],
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  backHref,
  backText
}: StandardHeroProps) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-white border-b border-gray-100">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Primary Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {backHref && (
              <Link
                href={backHref}
                className="inline-flex items-center gap-2 text-gray-400 hover:text-accent transition-colors mb-12 group"
              >
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                <span className="text-xs font-bold uppercase tracking-widest font-inter">{backText || "Back"}</span>
              </Link>
            )}

            <div className="flex items-center gap-2 mb-6">
              <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] font-inter">{label}</span>
              {category && (
                <>
                  <div className="h-px w-8 bg-accent/30" />
                  <span className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] font-inter">{category}</span>
                </>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-[#001D3D] leading-[1.1] mb-8 tracking-tight font-inter">
              {title}
            </h1>

            <p className="text-lg text-[#4A5568] leading-[1.6] mb-10 max-w-xl font-inter">
              {description}
            </p>

            {features.length > 0 && (
              <ul className="space-y-4 mb-10">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#4A5568]">
                    <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                      <CheckCircle2 size={14} />
                    </div>
                    <span className="text-base font-medium font-inter">{feature}</span>
                  </li>
                ))}
              </ul>
            )}

            {(ctaText || secondaryCtaText) && (
              <div className="flex flex-wrap gap-4 mt-10">
                {ctaText && ctaHref && (
                  <Link href={ctaHref} className="btn btn-primary">
                    {ctaText}
                  </Link>
                )}
                {secondaryCtaText && secondaryCtaHref && (
                  <Link href={secondaryCtaHref} className="btn btn-outline">
                    {secondaryCtaText}
                  </Link>
                )}
              </div>
            )}
          </motion.div>

          {/* Right Column: Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-4/3 rounded-[10px] overflow-hidden border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] bg-gray-50">
              <Image
                src={image}
                alt={typeof title === 'string' ? title : (label || "Hero Image")}
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
