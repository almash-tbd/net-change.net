"use client";

import React from "react";
import {
  ArrowRight,
  Zap,
  Shield,
  BarChart,
  Palette,
  Code,
  Radio,
  Signal,
  GitMerge,
  Cloud,
  Brain,
  Activity,
  Layers,
  PieChart,
  Database,
  Headset,
  ShieldCheck,
  Server,
  Globe,
  Eye,
  Watch,
  Settings,
  Infinity,
  Terminal,
  Compass,
  Move,
  ShieldAlert,
  Link2,
  Key,
  RefreshCw,
  ClipboardList,
  Briefcase
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { services as siteServices } from "@/data/site-data";

// Icon mapping to handle string-based icons from site-data
const iconMap: Record<string, any> = {
  Shield, BarChart, Palette, Code, Radio, Signal, GitMerge, Cloud, Brain,
  Activity, Layers, PieChart, Database, Headset, ShieldCheck, Server,
  Globe, Zap, Eye, Watch, Settings, Infinity, Terminal, Compass, Move,
  ShieldAlert, Link2, Key, RefreshCw, ClipboardList, Briefcase, BarChart2: BarChart
};

// ─── Service Card ─────────────────────────────────────────────────────────────
const ServiceCardInner = ({
  service,
  index,
}: {
  service: any;
  index: number;
}) => {
  // Use the icon from the first key feature as the card icon, or fallback
  const iconName = service.detailContent?.keyFeatures?.[0]?.icon || "Zap";
  const ServiceIcon = iconMap[iconName] || Zap;

  return (
    <Link href={`/services/${service.slug}`} className="block h-full no-underline">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          delay: index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{
          y: -14,
          scale: 1.02,
          boxShadow:
            "0 32px 80px rgba(253, 74, 24, 0.14), 0 12px 32px rgba(15, 23, 42, 0.1)",
          transition: { duration: 0.35, ease: [0.33, 1, 0.68, 1] },
        }}
        className="group relative bg-white p-10 rounded-2xl border-2 border-slate-100 flex flex-col h-full overflow-hidden cursor-pointer"
        style={{
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.06)",
          transition: "box-shadow 0.35s ease, border-color 0.35s ease",
        }}
      >
        {/* ── Solutek-style full-card color reveal on hover ── */}
        <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-all duration-500 scale-0 group-hover:scale-110 rounded-full origin-bottom-right pointer-events-none z-0" />

        {/* ── Orange glow border pulse on hover ── */}
        <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-colors duration-400 pointer-events-none z-0" />

        {/* ── Icon ── */}
        <div className="relative w-16 h-16 bg-bg-light rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-white/20 group-hover:text-white transition-all duration-300 shadow-sm z-10 group-hover:scale-110">
          <ServiceIcon size={32} strokeWidth={1.75} />
        </div>

        {/* ── Content ── */}
        <div className="relative z-10 flex flex-col grow">
          <h3 className="text-xl font-black text-heading mb-4 transition-colors duration-300 group-hover:text-white uppercase tracking-tighter italic">
            {service.title}
          </h3>

          <p className="text-text text-sm leading-relaxed mb-6 grow font-medium transition-colors duration-300 group-hover:text-white/90">
            {service.description}
          </p>

          {/* ── Features List ── */}
          <ul className="space-y-3 mb-8 relative z-10">
            {service.features?.map((feature: string, i: number) => (
              <li key={i} className="flex items-center gap-3 text-[13px] font-bold text-heading group-hover:text-white/90 transition-colors duration-300">
                <div className="shrink-0 w-1.5 h-1.5 rounded-full bg-primary group-hover:bg-white transition-colors duration-300" />
                {feature}
              </li>
            ))}
          </ul>

          {/* ── CTA ── */}
          <div className="mt-auto">
            <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-heading group-hover:text-white transition-colors duration-300 no-underline group/link italic">
              <span className="relative">
                View Service
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary group-hover:bg-white transition-all duration-300 group-hover/link:w-full" />
              </span>
              <ArrowRight
                size={15}
                className="group-hover/link:translate-x-1 transition-transform duration-300 text-primary group-hover:text-white"
              />
            </div>
          </div>
        </div>

        {/* ── Watermark number ── */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] font-black pointer-events-none select-none text-primary/4 group-hover:text-white/8 transition-colors duration-500 whitespace-nowrap">
          {String(index + 1).padStart(2, "0")}
        </div>
      </motion.div>
    </Link>
  );
};

// ─── Section ──────────────────────────────────────────────────────────────────
export const Services = () => {
  // Take exactly 6 for homepage to match core expertise strategy
  const displayServices = siteServices.slice(0, 6);

  return (
    <section id="services" className="section-padding bg-bg-light relative overflow-hidden">
      {/* Decorative blur backgrounds */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/2 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8 text-left">
          <div className="max-w-2xl">
            <span className="sub-title">Our Core Expertise</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-heading leading-tight uppercase tracking-tighter">
              Professional IT <br />Solutions &{" "}
              <span className="text-primary italic">Services</span>
            </h2>
          </div>
          <p className="max-w-md text-text text-sm md:text-base leading-relaxed mb-2 font-medium">
            Delivering high-performance digital ecosystems with precision engineering and global
            reliability for your business success.
          </p>
        </div>

        {/* 9-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {displayServices.map((service, index) => (
            <ServiceCardInner key={service.slug} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
