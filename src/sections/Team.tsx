"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { teamMembers } from "@/data/site-data";
import { Code, Share2, ExternalLink } from "lucide-react";

const TeamMemberInner = ({ member, i, isAboutPage = false }: { member: any; i: number; isAboutPage?: boolean }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse transformation logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for magnetic feel
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // 3D Rotations
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  // Parallax shifts
  const contentTranslateZ = "30px";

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
      transition={{ duration: 0.6, delay: i * 0.1 }}
      {...(isAboutPage ? {
        whileHover: { 
          y: -15, 
          transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] } 
        }
      } : {
        whileHover: { y: -10 }
      })}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={isAboutPage 
        ? "relative group bg-white rounded-2xl p-4 shadow-solutek hover:shadow-solutek-hover border border-gray-100 transition-shadow duration-500" 
        : "group perspective-1000 cursor-pointer"}
    >
      <div className={isAboutPage
        ? "overflow-visible text-center flex flex-col items-center"
        : "bg-white rounded-2xl shadow-premium hover:shadow-premium-lg transition-all duration-500 overflow-visible text-center flex flex-col items-center border-2 border-slate-100 group-hover:border-primary/30"}>
        {/* Image Container with social overlay */}
        <div className="w-full aspect-square relative overflow-hidden rounded-t-2xl">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          />

          {/* Social Buttons Overlay on Hover */}
          <div className="absolute inset-0 bg-heading/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            {member.socials.linkedin && (
              <motion.a
                whileHover={{ scale: 1.2, backgroundColor: "var(--color-primary)" }}
                href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white text-heading flex items-center justify-center transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                <ExternalLink size={18} />
              </motion.a>
            )}
            {member.socials.twitter && (
              <motion.a
                whileHover={{ scale: 1.2, backgroundColor: "var(--color-primary)" }}
                href={member.socials.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white text-heading flex items-center justify-center transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75">
                <Share2 size={18} />
              </motion.a>
            )}
            {member.socials.github && (
              <motion.a
                whileHover={{ scale: 1.2, backgroundColor: "var(--color-primary)" }}
                href={member.socials.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white text-heading flex items-center justify-center transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-150">
                <Code size={18} />
              </motion.a>
            )}
          </div>
        </div>

        {/* Information */}
        <motion.div
          style={{ translateZ: contentTranslateZ }}
          className="p-8 w-full"
        >
          <h3 className="text-lg text-heading font-black uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">{member.name}</h3>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-4">{member.role}</p>
          <p className="text-text text-xs italic leading-relaxed">
            "{member.bio}"
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export const Team = ({ isAboutPage = false }: { isAboutPage?: boolean }) => {
  return (
    <section id="team" className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 text-left">
          <div className="max-w-2xl">
            <span className="sub-title">Expert Team</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-heading leading-tighter uppercase tracking-tighter">
              Meet Our Digital <br />
              <span className="text-primary italic">Architects</span>
            </h2>
          </div>
          <p className="text-text text-sm md:text-base max-w-sm leading-relaxed">
            Leading with vision, engineering with precision, and delivering with unwavering technical excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, i) => (
            <TeamMemberInner key={member.name} member={member} i={i} isAboutPage={isAboutPage} />
          ))}
        </div>
      </div>
    </section>
  );
};
