"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { BlogPost } from "@/data/site-data";
import { cn } from "@/lib/utils";

interface BlogListItemProps {
  post: BlogPost;
  index: number;
  isFeatured?: boolean;
  isWide?: boolean;
}

const DEFAULT_BLOG_IMAGE = "/images/blog/listing_secondary.webp";

export const BlogListItem = ({ post, index, isFeatured = false, isWide = false }: BlogListItemProps) => {
  const [imgError, setImgError] = useState(false);

  const displayImage = imgError || !post.image ? DEFAULT_BLOG_IMAGE : post.image;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={cn(
        "group w-full h-full rounded-2xl border border-gray-100 overflow-hidden",
        "bg-white shadow-premium hover:shadow-premium-lg",
        "hover:-translate-y-2 transition-all duration-500 flex flex-col",
        isWide && "md:flex-row"
      )}
    >
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full overflow-hidden no-underline w-full" style={isWide ? { flexDirection: 'row' } : {}}>

        {/* Media Area */}
        <div
          className={cn(
            "relative overflow-hidden shrink-0 bg-slate-50",
            isWide ? "w-full md:w-[45%] h-full" : "aspect-video"
          )}
        >
          <img
            src={displayImage}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
            onError={() => setImgError(true)}
          />

          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
              {post.category}
            </span>
          </div>
        </div>

        {/* Content Area */}
        <div className={cn(
          "flex flex-col flex-1 relative bg-white",
          isFeatured ? "p-8 md:p-10" : isWide ? "p-8 md:p-12 justify-center" : "p-6 md:p-8"
        )}>
          {/* Meta Information */}
          <div className="flex items-center gap-3 mb-4 text-[10px] text-accent font-bold uppercase tracking-widest">
            <Clock size={12} />
            <span>8 MIN READ | {post.date}</span>
          </div>

          <h3 className={cn(
            "font-bold text-primary group-hover:text-accent transition-colors duration-500 leading-tight tracking-tight uppercase mb-4 line-clamp-2",
            isFeatured ? "text-2xl md:text-3xl" : isWide ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"
          )}>
            {post.title}
          </h3>

          <p className="text-heading text-sm md:text-base leading-relaxed line-clamp-3 mb-8">
            {post.description}
          </p>

          {/* CTA */}
          <div className="flex items-center gap-3 text-primary font-bold text-[11px] uppercase tracking-widest group/btn mt-auto pt-6 border-t border-gray-50">
            <span className="relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-accent group-hover/btn:after:w-full after:transition-all after:duration-500">
              Read More
            </span>
            <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover/btn:bg-accent group-hover/btn:border-accent group-hover/btn:text-white transition-all duration-300">
              <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
