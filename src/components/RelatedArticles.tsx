"use client";
import { blogPosts } from "@/data/site-data";
import { BlogCard } from "./BlogCard";

interface RelatedArticlesProps {
  currentSlug: string;
  relatedSlugs: string[];
}

export const RelatedArticles = ({ currentSlug, relatedSlugs }: RelatedArticlesProps) => {
  const relatedPosts = blogPosts.filter((post) =>
    relatedSlugs.includes(post.slug) && post.slug !== currentSlug
  ).slice(0, 3);

  if (relatedPosts.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {relatedPosts.map((post, index) => (
        <BlogCard key={post.id} post={post} index={index} />
      ))}
    </div>
  );
};
