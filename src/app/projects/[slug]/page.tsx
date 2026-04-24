"use client";

import React, { use, useState } from "react";
import { projects } from "@/data/site-data";
import { notFound } from "next/navigation";
import { CTA } from "@/sections/CTA";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Cpu,
  Target,
  Zap,
  CheckCircle2,
  Layers,
  Clock,
  BarChart3,
  XCircle,
  HelpCircle,
  Calendar,
  User,
  MapPin,
  ShieldCheck,
  ChevronDown
} from "lucide-react";
import { StandardHero } from "@/components/StandardHero";
import Link from "next/link";
import Image from "next/image";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProjectDetail({ params }: PageProps) {
  const { slug } = use(params);
  const project = projects.find((p) => p.slug === slug);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  if (!project) {
    notFound();
  }

  return (
    <main className="bg-white selection:bg-accent selection:text-white">
      <StandardHero 
        title={project.title}
        description={project.tagline}
        image={project.heroImage || project.image}
        category={project.category}
        label="Project Overview"
        features={project.features.slice(0, 3)}
        backHref="/projects"
        backText="Back to Projects"
      />

      {/* 2. PROJECT OVERVIEW */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="p-10 rounded-[32px] bg-gray-50 border border-gray-100 group hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform">
                <Target size={28} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1A1F2C] mb-6">The Challenge</h3>
              <p className="text-[#4A5568] leading-[1.6] text-base md:text-lg">
                {project.fullDescription.problem}
              </p>
            </div>

            <div className="p-10 rounded-[32px] bg-[#1A1F2C] border border-white/5 group hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-accent/10 lg:-translate-y-8">
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform">
                <Layers size={28} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-6">Our Process</h3>
              <p className="text-white/70 leading-[1.6] text-base md:text-lg">
                Strategic execution focused on scalability, data integrity, and high-performance user experiences tailored specifically to the project needs.
              </p>
            </div>

            <div className="p-10 rounded-[32px] bg-gray-50 border border-gray-100 group hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform">
                <Zap size={28} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1A1F2C] mb-6">The Impact</h3>
              <p className="text-[#4A5568] leading-[1.6] text-base md:text-lg">
                {project.fullDescription.outcome}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL STACK */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -mr-64 -mt-64" />
        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">Tech Mastery</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1A1F2C] leading-none tracking-tight">
              Technical <span className="text-accent">Stack</span>
            </h3>
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-center"
          >
            {project.fullDescription.technologies.map((tech, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                }}
                className="bg-white border border-gray-100 p-8 rounded-[32px] text-center group hover:bg-accent transition-all duration-500 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-[#1A1F2C] mx-auto mb-6 group-hover:bg-white group-hover:text-accent transition-colors">
                  <Cpu size={24} />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#1A1F2C]/40 group-hover:text-white/60 mb-2">
                  {tech.category}
                </p>
                <h4 className="text-lg font-bold text-[#1A1F2C] group-hover:text-white">
                  {tech.name}
                </h4>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. PROCESS TIMELINE */}
      <section className="py-32 bg-[#1A1F2C] relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[60px_60px] opacity-20" />
        <div className="container-custom relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24">
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">Phase By Phase</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white leading-none tracking-tight">
                Development <span className="text-accent">Lifecycle</span>
              </h3>
            </div>
            <div className="hidden lg:block">
              <p className="text-white/40 font-bold uppercase tracking-widest text-sm underline decoration-accent underline-offset-8">
                Execution Excellence
              </p>
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {project.process.map((step, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "backOut" } }
                }}
                className="relative group p-8 rounded-[32px] bg-white/5 border border-white/10 hover:border-accent hover:bg-white/10 transition-all duration-500"
              >
                <div className="text-6xl font-black text-white/5 absolute -top-8 -left-2 group-hover:text-accent/10 transition-colors pointer-events-none">
                  0{i + 1}
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-white mb-8 shadow-[0_0_20px_rgba(253,74,24,0.3)]">
                    <Clock size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4">{step.step}</h4>
                  <p className="text-white/50 leading-[1.6] text-base group-hover:text-white/70 transition-colors">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. PROBLEM VS SOLUTION */}
      <section className="py-32 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              <div className="p-12 rounded-[40px] bg-red-50/50 border border-red-100 relative group overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-100 rounded-full blur-3xl -mr-16 -mt-16 opacity-50" />
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
                    <XCircle size={24} />
                  </div>
                  <h4 className="text-2xl font-black text-[#1A1F2C] uppercase italic">Critical Challenges</h4>
                </div>
                <ul className="space-y-8">
                  {project.challenges.map((item, i) => (
                    <li key={i} className="group/item">
                      <p className="text-sm font-black uppercase text-red-600/60 mb-2 italic">Issue 0{i + 1}</p>
                      <p className="text-lg font-bold text-[#1A1F2C] leading-snug">
                        {item.problem}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-12 rounded-[40px] bg-green-50/50 border border-green-100 relative group overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl -mr-16 -mt-16 opacity-50" />
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <h4 className="text-2xl font-black text-[#1A1F2C] uppercase italic">Applied Solutions</h4>
                </div>
                <ul className="space-y-8">
                  {project.challenges.map((item, i) => (
                    <li key={i} className="group/item">
                      <p className="text-sm font-black uppercase text-green-600/60 mb-2 italic">Resolution 0{i + 1}</p>
                      <p className="text-lg font-bold text-[#1A1F2C] leading-snug">
                        {item.solution}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:pl-16">
              <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6 text-center lg:text-left">Strategic Solace</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-[#1A1F2C] leading-[1.1] mb-12 text-center lg:text-left tracking-tight">
                Engineered for <span className="text-accent">Resolution</span>
              </h3>
              <p className="text-base md:text-lg text-[#4A5568] leading-[1.7] mb-12 text-center lg:text-left">
                Our approach wasn't just about writing code; it was about solving fundamental business friction points through architectural integrity and innovative digital engineering.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center lg:text-left">
                  <p className="text-4xl font-black text-[#1A1F2C] italic mb-2">100%</p>
                  <p className="text-xs font-black uppercase tracking-widest text-accent">Deployment Accuracy</p>
                </div>
                <div className="text-center lg:text-left">
                  <p className="text-4xl font-black text-[#1A1F2C] italic mb-2">0</p>
                  <p className="text-xs font-black uppercase tracking-widest text-accent">Critical Vulnerabilities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MEASURABLE IMPACT */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 md:p-16 rounded-[48px] bg-gray-50 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -mr-48 -mt-48" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              {project.impact.map((text, i) => (
                <div key={i} className="text-center group">
                  <div className="w-16 h-16 rounded-3xl bg-white border border-gray-100 flex items-center justify-center text-accent mx-auto mb-8 shadow-sm group-hover:shadow-lg transition-all duration-500">
                    <BarChart3 size={32} />
                  </div>
                  <p className="text-lg md:text-xl font-bold text-[#1A1F2C] leading-tight">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. KEY FEATURES */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6">Core Capabilities</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1A1F2C] leading-none tracking-tight">
              Platform <span className="text-accent">Powerhouse</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {project.features.map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                }}
                className="p-10 rounded-[32px] bg-white border border-gray-100 hover:border-accent transition-all duration-500 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-[#1A1F2C] mb-8 group-hover:bg-accent group-hover:text-white transition-all">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="text-xl font-bold text-[#1A1F2C] mb-4 leading-tight">
                  {feature}
                </h4>
                <div className="w-8 h-1 bg-gray-100 group-hover:w-full group-hover:bg-accent transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Removed Gallery Section as per Phase 2 Cleanup */}

      {/* 9. PROJECT FAQ & CTA */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 bg-accent/10 border border-accent/20 px-4 py-2 rounded-full mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent italic">
                Client Support
              </span>
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-[#1A1F2C] leading-none mb-12 tracking-tight"
            >
              Common Questions <span className="text-accent">About This Project</span>
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-[#4A5568] leading-relaxed font-medium mb-12"
            >
              We believe in complete transparency. Here are the most common questions our clients ask about this specific project and our delivery methodology.
            </motion.p>
          </div>

          <div className="max-w-4xl mx-auto px-4 md:px-0">
            <div className="grid grid-cols-1 gap-4">
              {project.faqs.map((faq, i) => {
                const isExpanded = activeFaq === i;
                return (
                  <motion.div
                    key={i}
                    initial={false}
                    className={`rounded-[32px] border transition-all duration-300 overflow-hidden selection:bg-accent selection:text-white
                      ${isExpanded ? "bg-[#1A1F2C] border-accent shadow-xl shadow-accent/10" : "bg-white border-gray-100 hover:border-accent/30"}
                    `}
                  >
                    <button
                      onClick={() => setActiveFaq(isExpanded ? null : i)}
                      className="w-full flex items-center justify-between p-6 md:p-8 text-left group"
                    >
                      <div className="flex items-center gap-6">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300
                          ${isExpanded ? "bg-accent text-white" : "bg-accent/5 text-accent"}
                        `}>
                          <HelpCircle size={24} />
                        </div>
                        <span className={`text-lg md:text-xl font-bold transition-colors duration-300
                          ${isExpanded ? "text-white" : "text-[#1A1F2C]"}
                        `}>
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`transition-transform duration-500 ${isExpanded ? "rotate-180 text-accent" : "text-gray-300 group-hover:text-accent"}`}
                        size={24}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="px-6 md:px-8 pb-8 pt-0">
                            <div className="h-px w-full bg-white/10 mb-6" />
                            <p className="text-lg text-white/70 font-medium leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
