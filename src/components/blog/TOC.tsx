"use client";
import React, { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";

interface TOCSection {
  id: string;
  title: string;
}

interface TOCProps {
  sections: TOCSection[];
}

export const TOC = ({ sections }: TOCProps) => {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  return (
    <div>
      <div className="flex items-center gap-2 mb-8">
        <span className="w-6 h-[2px] bg-accent" />
        <span className="text-[11px] font-bold text-primary uppercase tracking-widest">
          Table of Contents
        </span>
      </div>
      <nav className="flex flex-col gap-5">
        {sections.map((s) => {
          const isActive = activeId === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`group flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest transition-all no-underline ${
                isActive ? "text-accent" : "text-slate-900 hover:text-primary"
              }`}
            >
              <ChevronRight
                size={14}
                className={`transition-all shrink-0 ${isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0"}`}
              />
              <span className="leading-tight">{s.title}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
};
