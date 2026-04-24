"use client";
import React, { useEffect, useState } from "react";
import { motion, useSpring, useTransform, useInView } from "framer-motion";

interface CountUpProps {
  to: number;
  duration?: number;
  suffix?: string;
  decimals?: number;
}

export const CountUp = ({ to, duration = 2, suffix = "", decimals = 0 }: CountUpProps) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const update = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Cubic-bezier(0, 0.5, 0.5, 1) equivalent easing
      const ease = 1 - Math.pow(1 - progress, 3);
      
      setCount(ease * to);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(update);
      }
    };

    animationFrame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, to, duration]);

  return (
    <span ref={ref} className="tabular-btns">
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};
