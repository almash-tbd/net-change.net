"use client";
import React from "react";
import { Share2, Bookmark } from "lucide-react";

export const ClientControls = () => {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => {
          if (navigator.share) {
            navigator.share({
              title: document.title,
              url: window.location.href,
            }).catch(() => { });
          }
        }}
        className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-blue-600 hover:border-blue-600 transition-all cursor-pointer"
        aria-label="Share article"
      >
        <Share2 size={16} />
      </button>
      <button
        className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-blue-600 hover:border-blue-600 transition-all cursor-pointer"
        aria-label="Bookmark article"
      >
        <Bookmark size={16} />
      </button>
    </div>
  );
};
