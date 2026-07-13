"use client";

import { useCallback, useState } from "react";

import { BlogArticlesSection } from "@/components/blog/blog-articles-section";
import { BlogSearchFilter } from "@/components/blog/blog-search-filter";
import { BLOG_POSTS, type BlogPost } from "@/constants/blog";

export function BlogMainContent() {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);

  const handleFilter = useCallback((filtered: BlogPost[]) => {
    setPosts(filtered);
  }, []);

  return (
    <>
      <BlogSearchFilter onFilter={handleFilter} />
      <BlogArticlesSection posts={posts} />
    </>
  );
}
