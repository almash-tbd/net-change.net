"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { RelatedArticles } from "@/components/RelatedArticles";
import { ProgressiveImage } from "./ProgressiveImage";
import { VerticalProgress } from "./VerticalProgress";
import { SocialShare } from "./SocialShare";
import { TableOfContents } from "@/components/TOC/TableOfContents";
import { DevInsight } from "./DevInsight";
import { ArrowLeft, ArrowRight, Clock, MessageSquare, Globe, Calendar, User } from "lucide-react";
import Link from "next/link";
import { blogPosts } from "@/data/site-data";
import { StandardHero } from "@/components/StandardHero";

interface Section {
  sectionTitle: string;
  paragraph: string;
  subImage?: string;
}

interface BlogPost {
  title: string;
  category: string;
  author: string;
  authorRole: string;
  authorImage: string;
  image: string;
  slug: string;
  date: string;
  relatedSlugs: string[];
  content: Section[];
}

export const BlogClient = ({ post }: { post: BlogPost }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Global scroll is handled by RootLayout's SmoothScroll
  }, []);



  return (
    <div ref={scrollRef} className="bg-white">
      <VerticalProgress />

      <main className="relative">
      <StandardHero 
        title={
          post.title.includes(":") ? (
            <>
              <span className="text-[#fd4a18]">{post.title.split(":")[0]}</span>
              <span className="text-[#001d3d]">:{post.title.split(":").slice(1).join(":")}</span>
            </>
          ) : (
            post.title
          )
        }
        description={`${post.author} • ${post.date} • 8 Min Read`}
        image={post.image}
        category={post.category}
        label="Blog Article"
        backHref="/blog"
        backText="Back to Insights"
      />

        {/* Article Content Layout */}
        <div className="section-padding">
          <div className="container-custom">
            <div className="flex flex-col lg:flex-row gap-16">

              {/* Left Column: Article Body */}
              <div className="lg:w-[65%]">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-3 text-accent font-bold text-[11px] uppercase tracking-widest mb-12 hover:gap-5 transition-all group"
                >
                  <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                  Back to Insights
                </Link>

                <div id="blog-content" className="space-y-16">
                  {post.content.map((section, idx) => (
                    <article key={idx} className="group">
                      <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-[2px] bg-accent" />
                        <h2 className="text-2xl md:text-4xl font-bold text-[#1A1F2C] uppercase tracking-tight">
                          {section.sectionTitle}
                        </h2>
                      </div>

                      <div className="mb-10">
                        <p className="text-[#4A5568] text-base md:text-lg leading-relaxed mb-10">
                          {section.paragraph}
                        </p>
                      </div>

                      {idx === 0 && (
                        <div className="my-12">
                          <DevInsight
                            title="Enterprise Strategy"
                            content="Architectural precision combined with adaptive scaling paradigms allows modern enterprises to maintain operational excellence in volatile digital markets. We prioritize decoupling core systems to ensure modular resilience."
                          />
                        </div>
                      )}

                      {section.subImage && (
                        <div className="my-12 overflow-hidden rounded-2xl shadow-premium group">
                          <ProgressiveImage
                            src={section.subImage}
                            alt={section.sectionTitle}
                            className="w-full max-h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                      )}
                    </article>
                  ))}
                </div>

                {/* Internal Blog CTA */}
                <div className="mt-20 p-10 md:p-16 rounded-2xl bg-primary text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mr-32 -mt-32" />
                  <div className="relative z-10">
                    <span className="text-accent text-[11px] font-bold uppercase tracking-widest mb-4 block">
                      Transformation Partner
                    </span>
                    <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-tight mb-6 max-w-xl">
                      Ready to Evolve Your Digital Infrastructure?
                    </h3>
                    <p className="text-white/70 text-sm md:text-base mb-10 max-w-lg leading-relaxed">
                      Our architects deploy bespoke digital solutions tailored to your enterprise's unique scaling and security requirements.
                    </p>
                    <button className="btn btn-accent">
                      Schedule Consultation
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Sidebar */}
              <aside className="lg:w-[35%]">
                <div className="sticky top-32 space-y-12">

                  {/* TOC Module */}
                  <div className="p-10 rounded-2xl bg-light border border-gray-100 shadow-premium hidden lg:block">
                    <TableOfContents containerId="blog-content" />
                  </div>

                  {/* Author Highlight */}
                  <div className="p-10 rounded-2xl bg-white border border-gray-100 shadow-premium">
                    <div className="flex items-center gap-5 mb-6">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md">
                        <img src={post.authorImage} alt={post.author} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-primary leading-tight">{post.author}</h4>
                        <p className="text-accent text-[10px] font-bold uppercase tracking-widest mt-1">{post.authorRole}</p>
                      </div>
                    </div>
                    <p className="text-slate-900 text-sm leading-relaxed mb-6">
                      Specializing in high-performance digital architectures and enterprise-scale innovation paradigms for global industry leaders.
                    </p>
                    <div className="flex gap-4 border-t border-gray-100 pt-6">
                      <SocialShare />
                    </div>
                  </div>

                  {/* Recent Insights Widget */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-[2px] bg-accent" />
                      <span className="text-[11px] font-bold text-primary uppercase tracking-widest">
                        Recent Intel
                      </span>
                    </div>
                    <div className="space-y-6">
                      {blogPosts
                        .filter(p => p.slug !== post.slug)
                        .slice(0, 3)
                        .map((p) => (
                          <Link
                            key={p.slug}
                            href={`/blog/${p.slug}`}
                            className="group flex gap-4 p-4 rounded-xl hover:bg-light transition-all duration-300"
                          >
                            <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 shadow-sm">
                              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="flex flex-col justify-center">
                              <span className="text-[9px] font-bold text-accent uppercase tracking-widest mb-1">
                                {p.category}
                              </span>
                              <h5 className="text-[13px] font-bold text-primary leading-tight group-hover:text-accent transition-colors line-clamp-2 uppercase">
                                {p.title}
                              </h5>
                            </div>
                          </Link>
                        ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>

        {/* Related Content Section */}
        <section className="bg-light py-20 border-t border-gray-100">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-8 h-[2px] bg-accent" />
                  <span className="text-accent text-[11px] font-bold uppercase tracking-widest">
                    Peripheral Intel
                  </span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-primary uppercase tracking-tight leading-none">
                  Related <span className="text-accent">Intelligence</span>
                </h2>
              </div>
              <Link
                href="/blog"
                className="px-8 py-3 rounded-full border-2 border-primary text-[11px] font-bold text-primary uppercase tracking-widest hover:bg-primary hover:text-white transition-all group flex items-center gap-3 shadow-premium"
              >
                All Archives <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <RelatedArticles currentSlug={post.slug} relatedSlugs={post.relatedSlugs} />
          </div>
        </section>
      </main>
    </div>
  );
};
