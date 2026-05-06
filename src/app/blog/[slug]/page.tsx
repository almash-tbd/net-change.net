import React from "react";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/site-data";
import { BlogClient } from "@/components/blog/BlogClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogClient post={post} />;
}
