"use client";
import React, { useEffect, useState } from "react";
import { slugify } from "@/utils/slugify";
import { ChevronRight } from "lucide-react";

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  containerId: string;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ containerId }) => {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const extractHeadings = () => {
      const elements = Array.from(container.querySelectorAll("h2, h3"));
      
      const extractedHeadings: Heading[] = elements.map((el, index) => {
        // If element doesn't have an ID, generate one
        if (!el.id) {
          const text = el.textContent || "";
          el.id = slugify(text) || `heading-${index}`;
        }
        
        return {
          id: el.id,
          text: el.textContent || "",
          level: parseInt(el.tagName.replace("H", ""))
        };
      });

      setHeadings(extractedHeadings);
      return elements;
    };

    const elements = extractHeadings();

    // Scroll spy with IntersectionObserver
    const observerOptions = {
      rootMargin: "-100px 0px -70% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    }, observerOptions);

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [containerId]);

  if (headings.length === 0) return null;

  const scrollToHeading = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Account for fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      // Update URL hash without jumping
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <nav className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <span className="w-8 h-[2px] bg-accent" />
        <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-primary italic">
          On This Page
        </h4>
      </div>
      
      <div className="flex flex-col gap-1 relative border-l border-gray-100 ml-1">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              onClick={(e) => scrollToHeading(e, heading.id)}
              className={`group relative flex items-center gap-3 py-2 px-4 transition-all duration-300 no-underline ${
                heading.level === 3 ? "ml-6 border-l border-gray-100" : ""
              }`}
            >
              {/* Active Indicator Line */}
              {isActive && (
                <div className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-accent z-10" />
              )}
              
              <div className={`transition-all duration-300 shrink-0 ${
                isActive ? "text-accent translate-x-1" : "text-gray-300 group-hover:text-accent group-hover:translate-x-1"
              }`}>
                <ChevronRight size={12} className={isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"} />
              </div>
              
              <span className={`text-[10px] font-bold uppercase tracking-widest leading-tight transition-colors ${
                isActive ? "text-accent" : "text-slate-900 group-hover:text-primary"
              }`}>
                {heading.text}
              </span>
            </a>
          );
        })}
      </div>

      {/* Progress Bar Visual */}
      <div className="pt-8 mt-4 border-t border-gray-50 opacity-50">
        <div className="flex justify-between items-center mb-2">
            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-900">Quest Progress</span>
            <span className="text-[10px] font-black text-accent italic">
                {Math.round(((headings.findIndex(h => h.id === activeId) + 1) / headings.length) * 100) || 0}%
            </span>
        </div>
        <div className="h-[2px] w-full bg-gray-100 rounded-full overflow-hidden">
            <div 
                className="h-full bg-accent transition-all duration-500 ease-out"
                style={{ width: `${((headings.findIndex(h => h.id === activeId) + 1) / headings.length) * 100 || 0}%` }}
            />
        </div>
      </div>
    </nav>
  );
};
