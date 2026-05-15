"use client";

import React from "react";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";
import { StandardHero } from "@/components/StandardHero";
import Link from 'next/link';
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <div id="hero">
      <StandardHero
        title={<>Building <span className="accent italic">High Speed</span> Digital Systems</>}
        description="Empowering global enterprises with bespoke software engineering and cloud-native solutions designed for scale, security, and velocity."
        image="/images/hero/solutek_hero.webp"
        label="IT Transformation & Innovation"
        ctaText="Explore Services"
        ctaHref="/services"
        secondaryCtaText="Consultation"
        secondaryCtaHref="/contact"
      />
    </div>
  );
};
