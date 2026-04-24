"use client";
import React, { useState } from "react";
import Image from "next/image";

interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const ProgressiveImage = ({ src, alt, className = "", priority = false }: ProgressiveImageProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Shimmer placeholder */}
      <div
        className={`absolute inset-0 bg-linear-to-r from-gray-100 via-gray-50 to-gray-100 bg-size-[200%_100%] animate-pulse transition-opacity duration-700 ${loaded ? "opacity-0" : "opacity-100"}`}
      />
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className={`object-cover transition-all duration-1000 ease-out ${loaded ? "scale-100 blur-0" : "scale-105 blur-md"}`}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
};
