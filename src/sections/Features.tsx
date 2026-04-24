"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, TrendingUp, Zap, Clock } from "lucide-react";

const features = [
  {
    title: "Expert Team Members",
    description: "Certified professionals with decades of collective experience in solving complex IT challenges.",
    icon: Users,
  },
  {
    title: "Global Recognition",
    description: "Multi-award winning IT service provider recognized for excellence in security globally.",
    icon: Award,
  },
  {
    title: "Proactive Monitoring",
    description: "Resolving potential issues before they impact your operations through our 24/7 SOC.",
    icon: Zap,
  },
  {
    title: "Rapid Response Time",
    description: "Ensuring industry-leading response times, minimizing downtime and maximizing productivity.",
    icon: Clock,
  },
  {
    title: "Scalable Infrastructure",
    description: "Foundations that grow with your business, ensuring you're always ready for success.",
    icon: TrendingUp,
  },
  {
    title: "Security First",
    description: "Every solution is built on a zero-trust framework to ensure your data remains protected.",
    icon: CheckCircle2,
  },
];

export const Features = ({ isAboutPage = false }: { isAboutPage?: boolean }) => {
  if (isAboutPage) {
    return (
      <section className="section-padding bg-gray-50/50 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[11px] font-bold uppercase tracking-widest">
                Our Excellence Features
              </span>
              <span className="w-8 h-[2px] bg-accent" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-primary uppercase leading-tight mb-6">
              Empowering Enterprises With <span className="text-accent">Premium IT</span> Solutions
            </h2>
            
            <p className="text-secondary text-base md:text-lg leading-relaxed">
              Choosing the right IT partner is critical to your long-term success. Net-Change delivers enterprise-grade infrastructure with rapid response times and zero-trust security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-3 min-h-[400px] h-full rounded-4xl overflow-hidden relative group shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:-translate-y-2 border border-gray-100/50 bg-white"
            >
              
              <img 
                src="/images/blog/sub_security.webp" 
                alt="Premium IT Services" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent z-20 pointer-events-none" />
              
              <div className="absolute bottom-8 left-8 right-8 z-30 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg mb-4">
                  <CheckCircle2 size={32} className="text-white" />
                </div>
                <h3 className="text-white text-xl font-bold uppercase tracking-tight">Enterprise Standard</h3>
              </div>
            </motion.div>

            {features.map((feature, i) => {
              const positioning = [
                "lg:col-start-1 lg:row-start-1",
                "lg:col-start-1 lg:row-start-2",
                "lg:col-start-1 lg:row-start-3",
                "lg:col-start-3 lg:row-start-1",
                "lg:col-start-3 lg:row-start-2",
                "lg:col-start-3 lg:row-start-3",
              ][i];

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                  className={`group relative bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 hover:border-accent/30 overflow-hidden flex flex-col h-full ${positioning}`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-primary mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-500 shadow-sm">
                    <feature.icon size={24} className="group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  
                  <h4 className="text-lg font-bold uppercase tracking-tight mb-3 text-primary group-hover:text-accent transition-colors duration-500">
                    {feature.title}
                  </h4>
                  
                  <p className="text-sm text-secondary leading-relaxed grow">
                    {feature.description}
                  </p>
                  
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-accent to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <div className="lg:pr-12">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-8 h-[2px] bg-accent" />
              <span className="text-accent text-[11px] font-bold uppercase tracking-widest">
                Our Excellence Features
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-primary uppercase leading-tight mb-8">
              The Trusted <span className="text-accent">IT Partner</span> For Global Enterprise
            </h2>

            <p className="text-secondary text-base md:text-lg mb-12 leading-relaxed">
              Choosing the right IT partner is critical to your long-term success. Net-Change
              offers a unique combination of technical depth and industry experience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
                  className={isAboutPage
                    ? "flex flex-col gap-6 group p-8 rounded-2xl border border-gray-100 bg-white shadow-solutek hover-solutek"
                    : "flex flex-col gap-6 group p-8 rounded-2xl border border-gray-100 bg-white hover:border-accent shadow-premium hover:shadow-premium-lg transition-all duration-500 hover:-translate-y-2"}
                >
                  <div className={`w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-110 ${isAboutPage ? 'transition-all duration-500' : 'transition-transform'}`}>
                    <feature.icon size={22} />
                  </div>
                  <div className={isAboutPage ? 'group-hover:translate-y-[-2px] transition-all duration-500' : ''}>
                    <h4 className="text-lg font-bold uppercase tracking-tight mb-3 text-primary group-hover:text-accent transition-colors">{feature.title}</h4>
                    <p className="text-sm text-secondary leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Feature Image Side */}
          <div className="relative mt-16 lg:mt-0">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-premium-lg relative z-10 border border-gray-100 group">
                <img
                  src="/images/blog/hero_security.webp"
                  alt="Modern Data Center"
                  className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 transition-opacity group-hover:opacity-10" />
              </div>

              {/* Experience Card Overlay */}
              <div className="absolute -bottom-10 -right-5 sm:-right-10 bg-white p-8 sm:p-10 rounded-2xl shadow-premium-lg z-20 border border-gray-100">
                <div className="text-4xl sm:text-5xl font-bold text-accent mb-2">99.9%</div>
                <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-primary leading-tight">System Uptime <br />Guaranteed</div>
              </div>
            </div>

            {/* Background Decorative Frame */}
            <div className="absolute -top-10 -right-10 w-full h-full border-2 border-accent/20 rounded-2xl -z-1" />
          </div>
        </div>
      </div>
    </section>
  );
};
