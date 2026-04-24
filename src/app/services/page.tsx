"use client";

import React from "react";
import {
  Shield,
  BarChart,
  Palette,
  Code,
  Radio,
  Signal,
  GitMerge,
  Cloud,
  Brain,
  Zap,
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
import { ServicePageCard } from "@/components/ServicePageCard";
import { StandardHero } from "@/components/StandardHero";
import { Stats } from "@/sections/Stats";
import { CTA } from "@/sections/CTA";
import { services as siteServices } from "@/data/site-data";

// Icon mapping
const iconMap: Record<string, any> = {
  Shield, BarChart, Palette, Code, Radio, Signal, GitMerge, Cloud, Brain,
  Activity, Layers, PieChart, Database, Headset, ShieldCheck, Server,
  Globe, Zap, Eye, Watch, Settings, Infinity, Terminal, Compass, Move,
  ShieldAlert, Link2, Key, RefreshCw, ClipboardList, Briefcase, BarChart2: BarChart
};

export default function ServicesPage() {
  // Take exactly 6 services to ensure consistency across the platform
  const displayServices = siteServices.slice(0, 6).map(s => ({
    ...s,
    icon: iconMap[s.detailContent?.keyFeatures?.[0]?.icon || "Zap"] || Zap
  }));

  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <StandardHero
        title={<>High-Performance Systems Built for <span className="accent italic">Enterprise Scale</span></>}
        description="Expert solutions in cloud-native engineering, cybersecurity, and bespoke software development designed for agility and security."
        image="/images/hero/hero_realistic.png"
        label="Strategic Capabilities"
        category="IT Architecture"
      />

      <section className="section-padding bg-slate-50/50">
        <div className="container-custom">
          <div className="flex flex-col mb-16 max-w-2xl">
            <span className="sub-title">Service Index</span>
            <h2 className="text-4xl md:text-5xl font-black text-heading leading-tight uppercase tracking-tighter mt-2">
              Our Comprehensive <br /><span className="text-primary italic">Expertise</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {displayServices.map((service, index) => (
              <ServicePageCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Stats />

      <CTA />
    </main>
  );
}
