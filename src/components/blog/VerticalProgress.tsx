"use client";
import React, { useEffect, useState } from "react";

export const VerticalProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col items-center gap-4">
      {/* Progress Track */}
      <div className="w-px h-40 bg-gray-100 rounded-full relative overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full bg-blue-600 rounded-full transition-all duration-100"
          style={{ height: `${progress}%` }}
        />
      </div>
      {/* Vertical Label */}
      <span
        className="text-[9px] font-black text-gray-300 uppercase tracking-[0.4em] select-none"
        style={{ writingMode: "vertical-rl", whiteSpace: "nowrap", transform: "rotate(180deg)" }}
      >
        SCROLL_INTEGRITY
      </span>
    </div>
  );
};
