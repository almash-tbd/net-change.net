"use client";
import React from "react";
import { blogPosts } from "@/data/site-data";
import { BlogListItem } from "@/components/BlogListItem";
import { StandardHero } from "@/components/StandardHero";
import { motion } from "framer-motion";

import { BlogCard } from "@/components/BlogCard";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">

      <StandardHero
        title={<>Technical Insights for <span className="accent italic">Modern Engineering</span></>}
        description="Deep-dives into cloud-native patterns, industry shifts, and the technical strategies driving digital velocity."
        image="/images/hero/blog-hero.png"
        label="The Dev Stream"
        category="Knowledge Assets"
      />

      <section className="section-padding bg-white relative overflow-hidden">
        <div className="container-custom">
          {/* Section Header */}
          <div className="mb-20 flex flex-col md:flex-row items-end justify-between border-b border-gray-100 pb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-[2px] bg-accent" />
                <span className="text-accent text-[11px] font-bold uppercase tracking-widest">
                  Intelligence Stream
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary uppercase leading-tight">
                Latest <span className="text-accent">Perspectives</span>
              </h2>
            </div>
            <div className="hidden md:block text-right">
              <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-light border border-gray-100 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-[11px] text-secondary font-bold uppercase tracking-widest">
                  Active Archive: {blogPosts.length} Sectors
                </span>
              </div>
            </div>
          </div>

          {/* Dynamic Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {blogPosts.map((post, index) => (
              <BlogCard 
                key={post.id} 
                post={post} 
                index={index} 
                variant="editorial"
              />
            ))}
          </div>

          {/* Pagination/Load More (UI only) */}
          {/* <div className="mt-20 flex justify-center">
            <button className="btn btn-primary">
              Load More Insights
            </button>
          </div> */}
        </div>
      </section>

    </main>
  );
}
