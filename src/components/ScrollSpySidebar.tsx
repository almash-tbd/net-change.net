"use client";
import React, { useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";

interface TocSection {
  id: string;
  title: string;
}

interface ScrollSpySidebarProps {
  sections: TocSection[];
  slug: string;
}

const springConfig = { type: "spring" as const, stiffness: 300, damping: 30, mass: 0.8 };

export const ScrollSpySidebar = ({ sections, slug }: ScrollSpySidebarProps) => {
  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);
  const activeId = useActiveSection(sectionIds);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY - 120;
    const start = window.scrollY;
    const distance = y - start;
    const duration = 800;
    let startTime: number | null = null;

    const easeOutBack = (t: number) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutBack(progress);

      window.scrollTo(0, start + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, []);

  const activeIndex = sections.findIndex((s) => s.id === activeId);

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="sticky top-24">
        <div
          className="p-8 rounded-[40px] border border-white/60 relative overflow-hidden"
          style={{
            background: "rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(15px)",
            WebkitBackdropFilter: "blur(15px)",
            boxShadow:
              "0 20px 60px -15px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.4) inset",
          }}
        >
          <span className="text-[11px] font-black text-blue-600 uppercase tracking-[0.4em] block mb-8">
            On This Radar
          </span>

          <nav className="relative flex flex-col gap-1">
            {/* Sliding Active Indicator */}
            <AnimatePresence>
              {activeIndex >= 0 && (
                <motion.div
                  layout
                  transition={springConfig}
                  className="absolute left-0 w-[2px] bg-blue-600 rounded-full"
                  style={{
                    top: activeIndex * 44,
                    height: 36,
                    boxShadow: "0 0 12px rgba(37, 99, 235, 0.5)",
                  }}
                />
              )}
            </AnimatePresence>

            {sections.map((s) => {
              const isActive = s.id === activeId;
              return (
                <button
                  key={s.id}
                  onClick={() => scrollToSection(s.id)}
                  className="group relative flex items-center gap-3 h-11 pl-4 pr-2 rounded-xl text-left transition-all duration-300 cursor-pointer bg-transparent border-0 w-full"
                  style={{
                    color: isActive ? "#0F172A" : "#64748B",
                  }}
                >
                  {/* Glowing Dot */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={springConfig}
                        className="absolute left-[-2px] w-[6px] h-[6px] rounded-full bg-blue-600"
                        style={{
                          boxShadow: "0 0 8px rgba(37, 99, 235, 0.6)",
                        }}
                      />
                    )}
                  </AnimatePresence>

                  <motion.span
                    animate={{
                      x: isActive ? 8 : 0,
                      fontWeight: isActive ? 800 : 600,
                    }}
                    transition={springConfig}
                    className="text-[12px] uppercase tracking-widest whitespace-nowrap overflow-hidden text-ellipsis"
                  >
                    {s.title}
                  </motion.span>

                  <motion.div
                    animate={{
                      opacity: isActive ? 1 : 0,
                      x: isActive ? 0 : -8,
                    }}
                    transition={springConfig}
                  >
                    <ChevronRight size={12} className="text-blue-600 flex-shrink-0" />
                  </motion.div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Metadata Badge */}
        <div className="mt-8 p-8 border border-dashed border-gray-200 rounded-[40px] text-center bg-gray-50/30 backdrop-blur-sm group hover:border-blue-400 transition-colors">
          <span className="text-[9px] font-mono text-gray-400 font-black uppercase tracking-widest block mb-2 opacity-50">
            METADATA_NODE
          </span>
          <span className="text-[11px] font-mono text-blue-600 font-black uppercase tracking-[0.2em]">
            {slug.toUpperCase().replace(/-/g, "_")}
          </span>
        </div>
      </div>

      {/* Mobile Quick Nav Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2">
        <div
          className="flex items-center gap-2 overflow-x-auto rounded-2xl px-4 py-3 scrollbar-hide"
          style={{
            background: "rgba(255, 255, 255, 0.75)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: "0 -4px 30px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.5) inset",
          }}
        >
          <span className="text-[8px] font-mono font-black text-blue-600 uppercase tracking-[0.3em] flex-shrink-0 mr-1">
            NAV
          </span>
          {sections.map((s) => {
            const isActive = s.id === activeId;
            return (
              <button
                key={s.id}
                onClick={() => scrollToSection(s.id)}
                className="flex-shrink-0 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 cursor-pointer border-0"
                style={{
                  background: isActive ? "#2563EB" : "transparent",
                  color: isActive ? "#FFFFFF" : "#64748B",
                  boxShadow: isActive ? "0 4px 12px rgba(37, 99, 235, 0.3)" : "none",
                }}
              >
                {s.title}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
