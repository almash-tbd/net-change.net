"use client";
import React from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";

interface DevInsightProps {
  title: string;
  content: string;
}

export const DevInsight = ({ title, content }: DevInsightProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="my-10 p-8 rounded-2xl bg-light border-l-4 border-accent shadow-premium relative overflow-hidden group"
    >
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-500">
            <Info size={18} />
          </div>
          <span className="text-[11px] font-bold text-primary uppercase tracking-widest">
            {title}
          </span>
        </div>

        <p className="text-slate-900 text-base leading-relaxed">
          {content}
        </p>
      </div>
    </motion.div>
  );
};
