"use client";

import React, { useState } from "react";
import { Quote, Star, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Rahul Pawar",
    role: "CEO at TechFlow",
    image: "/images/home/Rahul.webp",
    feedback: "Net-Change has been a game-changer for our cloud infrastructure. Their proactive approach to security and constant monitoring gives us the peace of mind to focus on our core business scaling.",
  },
  {
    name: "Riya Patel",
    role: "CTO at InnovateX",
    image: "/images/home/Riya.jpg",
    feedback: "The level of expertise and dedication shown by the Net-Change team is unparalleled. They didn't just migrate our data; they re-architected our entire backend for superior performance.",
  },
  {
    name: "Amit Trivedi",
    role: "Product Manager at Vertex Hub",
    image: "/images/home/Amit.webp",
    feedback: "The data analytics solutions provided by Net-Change helped us identify $500k in annual savings. Their predictive modeling is incredibly accurate and intuitive, allowing for rapid decision making.",
  },
  {
    name: "Anjali Rao",
    role: "Solutions Architect at Global Peak",
    image: "/images/home/anjali.webp",
    feedback: "Security was our top concern when moving to a hybrid cloud model. Net-Change implemented a zero-trust framework that significantly improved our resilience without compromising developer speed.",
  },
  {
    name: "Ishaan Kapoor",
    role: "Director of IT at FutureScale",
    image: "/images/home/ishaan.webp",
    feedback: "Typically, custom dev creates technical debt. However, Net-Change builds with such cinematic precision and clean architecture that our internal team reached peak efficiency within weeks of launch.",
  },
];


export const Testimonials = () => {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding bg-bg-light overflow-hidden relative">
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-center">

          {/* Left Column: Image with Box Background */}
          <div className="lg:col-span-12 xl:col-span-5">
            <div className="relative">
              <div className="bg-accent aspect-4/5 rounded-2xl absolute top-6 -left-6 w-full -z-10" />
              <div className="rounded-2xl overflow-hidden shadow-premium relative z-10 border-8 border-white">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={testimonials[active].image}
                    alt={testimonials[active].name}
                    className="w-full h-full object-cover aspect-4/5"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Column: Quote & Content */}
          <div className="lg:col-span-12 xl:col-span-7">
            <span className="sub-title uppercase">Clients Feedback</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-12 uppercase">
              Voices Of <span className="text-accent italic">Global</span> Excellence
            </h2>

            <div className="relative">
              <Quote className="text-accent/10 absolute -top-16 -left-12" size={140} />

              <div className="flex gap-1 mb-8 text-accent">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={18} fill="currentColor" stroke="none" />
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="text-lg md:text-xl font-bold text-primary leading-relaxed mb-12 relative z-10">
                    "{testimonials[active].feedback}"
                  </p>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div>
                      <h4 className="text-lg text-primary font-bold uppercase tracking-tight">{testimonials[active].name}</h4>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent mt-2">{testimonials[active].role}</p>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={prev}
                        className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center text-primary hover:bg-accent hover:border-accent hover:text-white transition-all duration-300"
                      >
                        <ArrowLeft size={20} />
                      </button>
                      <button
                        onClick={next}
                        className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center text-primary hover:bg-accent hover:border-accent hover:text-white transition-all duration-300"
                      >
                        <ArrowRight size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
